# -*- coding: utf-8 -*-
"""Bronnen per les, alleen sterke bronnen.
Elke les krijgt: st (status), lead (leidende bron), ok (wat is bevestigd), open (wat niet is bevestigd).
Per artikel kan er een extra bevestigd stuk staan (ax) en een stuk dat niet bevestigd is (ao).
Alleen wat ik zelf in de tekst of in een erkend commentaar heb nagelezen staat bij 'ok'.
Alles wat ik niet heb kunnen bevestigen staat bij 'open' en wordt aan de docent overgelaten.

Statussen:
  s = bevestigd met een klassieke tekst
  d = gedeeltelijk bevestigd
  o = nog niet bevestigd met een sterke bron
  z = schriftkunde: geen leerstellige regel, na te kijken in je mushaf
"""
WAAROM = "Het stuk 'Waarom' is een didactische uitleg van mij en geen bronregel."
DOC = "Je docent bepaalt wat voor jullie geldt. De video's zijn kijkhulp en geen bron."
KQ = "Koranteksten: Uthmani-tekst, met links naar Quran.com."

# --- de sterke bronnen, zoals ze in de lessen worden genoemd ---
TUH = "Tuḥfat al-Aṭfāl van Sulaymān al-Jamzūrī (klassieke tekst, zelf nagelezen)"
JAZ = "al-Muqaddima al-Jazariyya van Ibn al-Jazarī (klassieke tekst), nagelezen in het commentaar at-Taʿlīqāt az-Zakiyya ʿalā l-Muqaddima al-Jazariyya (erkend commentaar)"
AJU = "de Ājurrūmiyya van Ibn Ājurrūm (klassieke tekst, zelf nagelezen)"
KATH = "de tafsīr van Ibn Kathīr (erkend commentaar)"
WICK = "G. M. Wickens, Arabic Grammar (Cambridge, wetenschappelijk naslagwerk)"
ALF = "de Alfiyya van Ibn Mālik (klassieke tekst, OpenITI-tekst, zelf nagelezen)"
NAH = "Iʿrāb al-Qurʾān van an-Naḥḥās (klassiek werk over de grammatica van de Koran, OpenITI-tekst, zelf nagelezen)"

LEGENDA = ("Soorten bronnen: een klassieke tekst is het oorspronkelijke leerdicht of leerboek zelf. "
           "Een erkend commentaar legt zo'n tekst uit. Een wetenschappelijk naslagwerk is een bekende grammatica. "
           "Een hadith noem ik alleen met verzameling, nummer en gradering. Wat ik niet kon nalezen staat apart als 'niet bevestigd'.")

LES = {
# ---------------- tajweed, fase 1 ----------------
"nun": dict(st="s",
  lead=TUH+", vers 6 tot 16.",
  ok="De vier regels van de nūn sākina en de tanwīn (iẓhār, idghām, iqlāb en ikhfāʾ), de zes keelletters bij iẓhār (ء ه ع ح غ خ), de zes letters bij idghām (ي ر م ل و ن), de letter ب bij iqlāb en de vijftien letters bij ikhfāʾ (de ezelsbrug صِفْ ذَا ثَنَا …) staan in de Tuḥfa. "+KQ,
  open="De uitleg van idghām met en zonder ghunna en de duur van de ghunna heb ik niet in de tekst nagelezen. Tanwīn staat hier met gewone tekens: controleer tegen je mushaf."),
"makhraj": dict(st="d",
  lead=JAZ+", vers 9 tot 19.",
  ok="De indeling in vijf plaatsen (de holte met de lange klinkers, de keel, de tong, de lippen en de neusholte) en de zeventien punten (keel 3, holte 1, tong 10, lippen 2, neusholte 1) volgen Ibn al-Jazarī. De letters per punt volgen hetzelfde commentaar (keel: ء ه, ع ح, غ خ; tong: ق, ك, ج ش ي, ض, ل, ن, ر, ط د ت, ص ز س, ظ ذ ث; lippen: ف, en و ب م; neusholte: de ghunna). "+KQ,
  open="Dat andere geleerden 16 of 14 punten tellen, en wie dat doet, heb ik niet met een sterke bron bevestigd en staat daarom niet als feit in de les. De scan van het commentaar is niet overal goed leesbaar: laat je docent de letters per punt nakijken. De testmethode en de beschrijving van de klank in gewone woorden zijn didactisch."),
"t3": dict(st="s",
  lead=TUH+", vers 18 tot 23.",
  ok="De drie regels van de mīm sākina staan in de Tuḥfa: ikhfāʾ shafawī bij de ب, idghām shafawī (klein) bij de م en iẓhār shafawī bij alle andere letters, met de waarschuwing om bij و en ف niet te verbergen. "+KQ,
  open="De Tuḥfa kiest ikhfāʾ bij de ب. Of er een andere opvatting bestaat heb ik niet met een sterke bron bevestigd. De afstand en de plek van de lippen zijn didactisch.",
  ao={"a-ikhfa":"De Tuḥfa kiest ikhfāʾ bij de ب. Of er een andere opvatting bestaat, heb ik niet met een sterke bron bevestigd. Laat dit door je docent bevestigen."}),
"t4": dict(st="d",
  lead=TUH+", vers 17, en "+JAZ+", vers 19 (khayshūm).",
  ok="Dat de nūn en de mīm met een shadda een ghunna krijgen en dat die ghunna een eigenschap van beide letters is, staat in de Tuḥfa (vers 17). Dat de ghunna uit de neusholte (khayshūm) komt, staat in de Muqaddima van Ibn al-Jazarī. "+KQ,
  open="De niveaus van de ghunna (sterk, kort en geen) en hoe lang ze duurt, heb ik niet met een sterke bron bevestigd en zijn didactisch."),
"t5": dict(st="d",
  lead=JAZ+", vers 25.",
  ok="De vijf letters van de qalqalah (ق ط ب ج د, de ezelsbrug قُطْبُ جَدٍّ) staan in de Muqaddima. "+KQ,
  open="De indeling in een lichte en een sterke echo en de veelgemaakte fouten heb ik niet met een sterke bron bevestigd."),
# ---------------- letters ----------------
"l1": dict(st="z",
  lead="Schriftkunde. Geen leerstellige bron nodig: je ziet de letters in elke mushaf.",
  ok="De namen en vormen van de letters en de zes letters die niet aan de volgende vastzitten (ا د ذ ر ز و) kun je zelf in elke mushaf nakijken.",
  open="Geen klassieke tekst gecontroleerd voor de vormen en namen van de letters. De opmerking over puntjes in oude handschriften heb ik niet met een sterke bron bevestigd; daarom staat er 'vaak niet of niet overal'.",
  ao={"a-puntjes":"De opmerking dat de puntjes in oude handschriften vaak ontbraken heb ik niet met een sterke bron bevestigd. Laat dit door je docent bevestigen."}),
"l1b": dict(st="d",
  lead=JAZ+", vers 9 tot 19.",
  ok="De plaatsing van ج (midden van de tong), ح (midden van de keel) en خ (bovenste deel van de keel) volgt de makhārij van Ibn al-Jazarī.",
  open="Vorm en puntjes van de letters zijn schriftkunde en na te kijken in je mushaf."),
"l1c": dict(st="z",
  lead="Schriftkunde. Geen leerstellige bron nodig: je ziet dit in elke mushaf.",
  ok="Dat de zes letters ا د ذ ر ز و niet aan de volgende letter vastzitten kun je zelf in elke mushaf nakijken.",
  open="Geen klassieke tekst gecontroleerd. Het is een schrijfregel."),
"l1d": dict(st="d",
  lead=JAZ+", vers 20 tot 26.",
  ok="Dat ص ض ط ظ de letters met iṭbāq zijn (de zware letters) staat in de Muqaddima.",
  open="Vorm en puntjes zijn schriftkunde en na te kijken in je mushaf. Wat 'zwaar' precies inhoudt komt in de les over dikke en dunne letters."),
"l1e": dict(st="d",
  lead=JAZ+", vers 9 tot 26.",
  ok="De plaatsing van ع (midden van de keel), غ en خ (bovenste deel van de keel) volgt de makhārij van Ibn al-Jazarī. De zeven zware letters (isti'lā') خ ص ض غ ط ق ظ staan in de Muqaddima (خُصَّ ضَغْطٍ قِظْ).",
  open="Vorm en puntjes zijn schriftkunde. De uitleg van de klank van de ع is een eerste benadering; hiervoor is een docent onmisbaar."),
"l1f": dict(st="d",
  lead=JAZ+", vers 9 tot 26.",
  ok="De ق als zware letter (isti'lā') en de plek van ق (achterste deel van de tong) en ك (daaronder) volgen de Muqaddima van Ibn al-Jazarī.",
  open="Vorm en puntjes zijn schriftkunde en na te kijken in je mushaf."),
"l2": dict(st="z",
  lead="Schriftkunde. Geen leerstellige bron nodig: je ziet dit in elke mushaf.",
  ok="Families van letters, het aantal letters met puntjes en de lām-alif kun je zelf in elke mushaf nakijken.",
  open="Geen klassieke tekst gecontroleerd. Wat ik over de puntjes in het oudste schrift zeg, is niet met een sterke bron bevestigd."),
"l3": dict(st="z",
  lead="Schriftkunde. Geen leerstellige bron nodig: je ziet dit in elke mushaf.",
  ok="Vorm en klank van fatḥa, kasra, ḍamma en sukūn kun je zelf in elke mushaf nakijken.",
  open="Hoe en door wie deze tekens zijn ontstaan heb ik niet met een sterke bron bevestigd. Daarom staat het niet meer in de les."),
"l4": dict(st="d",
  lead=JAZ+", vers 10 (de letters van het jawf).",
  ok="Dat ا, و en ي de letters van de holte (jawf) en de rekletters zijn, staat in de Muqaddima.",
  open="De vormen en de vergelijking دِين tegenover دَين zijn schriftkunde. Dat een lange klinker ongeveer twee keer zo lang duurt, is een eerste benadering. De regels volgen in de tajweedlessen."),
"l5": dict(st="z",
  lead="Schriftkunde. Geen leerstellige bron nodig: je ziet dit in elke mushaf.",
  ok="De drie vormen van tanwīn en de alif bij -an kun je zelf in elke mushaf nakijken.",
  open="Geen klassieke tekst gecontroleerd."),
"l6": dict(st="z",
  lead="Schriftkunde. Geen leerstellige bron nodig: je ziet dit in elke mushaf.",
  ok="De vorm en klank van de shadda en het verschil tussen عَلِمَ en عَلَّمَ kun je zelf in elke mushaf nakijken.",
  open="Hoe en door wie de shadda is ontstaan heb ik niet met een sterke bron bevestigd. Daarom staat het niet meer in de les."),
"l7": dict(st="z",
  lead="Schriftkunde. Geen leerstellige bron nodig: je ziet dit in elke mushaf.",
  ok="De vier vormen van de hamza, de alif met een golfje, de tāʾ marbūṭa en de alif maqṣūra kun je zelf in elke mushaf nakijken. Dat ء en ع allebei uit de keel komen volgt de makhārij van Ibn al-Jazarī.",
  open="De regel van de sterkste klinker bij de drager van de hamza heb ik niet in een klassieke tekst nagelezen. De spelling in de Koran wijkt op enkele punten af van de gewone spelling."),
"l8": dict(st="s",
  lead=TUH+", vers 24 tot 29.",
  ok="De veertien maanletters (ابْغِ حَجَّكَ وَخَفْ عَقِيمَهْ) en de veertien zonneletters (طِبْ ثُمَّ صِلْ رَحِمًا تَفُزْ ضِفْ ذَا نِعَمْ دَعْ سُوءَ ظَنٍّ زُرْ شَرِيفًا لِلْكَرَمْ) staan in de Tuḥfa. Bij de maanletters wordt de lām uitgesproken (iẓhār qamarī), bij de zonneletters valt ze samen met de letter (idghām shamsī).",
  open="Het gedrag van de alif van het lidwoord en de verklaring dat zonneletters uit het voorste deel van de mond komen heb ik niet in een klassieke tekst nagelezen."),
"l9": dict(st="o",
  lead="Nog geen sterke bron nagelezen.",
  ok="Er is voor deze les geen klassieke tekst nagelezen.",
  open="De kleine alif, de verbindingsalif, het cirkeltje, de sukūn als open hoofdje, de losse letters aan het begin van soera's en de tekens voor hizb en knielbuiging heb ik niet met een sterke bron bevestigd. Controleer ze in je mushaf en laat ze door je docent nakijken."),
# ---------------- tajweed, fase 2 ----------------
"t16": dict(st="d",
  lead=JAZ+", vers 20 tot 26.",
  ok="De tien letters van hams (فَحَثَّهُ شَخْصٌ سَكَتْ), de acht van shidda (أَجِدْ قَطٍّ بَكَتْ), de vijf van bayniyya (لِنْ عُمَرْ), de vier letters van iṭbāq (ص ض ط ظ) en de vijf van qalqalah staan in de Muqaddima.",
  open="De indeling in vijf paren en zeven losse eigenschappen en het aantal eigenschappen heb ik niet met een sterke bron bevestigd. Het commentaar noemt meer eigenschappen dan de les. Over het aantal verschillen geleerden."),
"t6": dict(st="d",
  lead=JAZ+", vers 20 tot 26.",
  ok="De zeven dikke letters (isti'lā') خ ص ض غ ط ق ظ met de ezelsbrug خُصَّ ضَغْطٍ قِظْ en de vier letters van iṭbāq (ص ض ط ظ) staan in de Muqaddima. "+KQ,
  open="De vier graden van dikte en het voorbeeld met de sukūn heb ik niet met een sterke bron bevestigd. Er bestaan andere indelingen. De uitleg waarom de klinker meespeelt is didactisch."),
"t7": dict(st="d",
  lead=JAZ+", vers 41 tot 43.",
  ok="De rā' is dun na een kasra, of wanneer ze stil is en een kasra vlak ervoor staat. Ze is dik na een fatḥa of ḍamma, of wanneer ze stil is en een fatḥa of ḍamma vlak ervoor staat. Bij فِرْقٍ verschillen geleerden (de meeste kiezen dik). "+KQ,
  open="De indeling in zes gevallen van een dikke en vijf gevallen van een dunne rā', het vijfde geval (imāla) en de woorden waar beide mogen heb ik niet met een sterke bron bevestigd. Laat je docent die gevallen nakijken."),
"t8": dict(st="d",
  lead=JAZ+", vers 44.",
  ok="De lām in Allāh is dik na een fatḥa of ḍamma en dun na een kasra, zoals in بِسْمِ ٱللَّهِ. "+KQ,
  open="Dat ze dik is bij het begin, het geval met een kasra die bij het verbinden ontstaat (قُلِ ٱللَّهُمَّ) en de ā na de lām heb ik niet met een sterke bron bevestigd.",
  ao={"s8-rest":"In مِنَ ٱللَّهِ telt de klinker vlak voor de lām, de fatḥa van de ن. Volgens vers 44 is de lām dan dik. Laat dit door je docent bevestigen."}),
"t9": dict(st="d",
  lead=TUH+", vers 35 tot 47.",
  ok="Dat de madd uit een oorspronkelijke madd (aṣlī of ṭabīʿī) en een afgeleide madd (farʿī) bestaat, en dat de afgeleide madd drie regels kent (wājib, jāʾiz en lāzim), staat in de Tuḥfa. "+KQ,
  open="Het aantal tellen (twee voor de aṣlī), de madd badal en de madd ʿiwaḍ heb ik niet met een sterke bron bevestigd. Een tel als een vingerbeweging is een didactische maat."),
"t10": dict(st="d",
  lead=TUH+", vers 42, en "+JAZ+", vers 69 tot 72.",
  ok="Dat de madd verplicht is (wājib) als een hamza in hetzelfde woord op de rekletter volgt (muttaṣil) en toegestaan (jāʾiz) als de hamza in het volgende woord staat (munfaṣil), staat in de Muqaddima. De Tuḥfa noemt de drie regels van de madd (wājib, jāʾiz en lāzim). "+KQ,
  open="De lengte in tellen (vier of vijf), de ṣila ṣughrā en kubrā met hun uitzonderingen en de regel om beide in één vers even lang te rekken heb ik niet met een sterke bron bevestigd. Je docent bepaalt de lengte."),
"t11": dict(st="d",
  lead=TUH+", vers 48 tot 57.",
  ok="Dat de madd lāzim vier soorten heeft (kalimī en ḥarfī, elk mukhaffaf of muthaqqal) staat in de Tuḥfa. "+KQ,
  open="De madd ʿāriḍ lil-sukūn, de zachte klinkers (līn) en het aantal tellen (zes voor de lāzim) heb ik niet met een sterke bron bevestigd. Laat je docent dit nakijken."),
"t12": dict(st="d",
  lead=TUH+", vers 30 tot 34.",
  ok="Dat er drie soorten samensmelting van gelijke of verwante letters zijn (mithlayn, mutajānisayn en mutaqāribayn) staat in de Tuḥfa. "+KQ,
  open="De letterparen, de uitzondering voor een rekletter, de onvolledige samensmelting van de ط, de twee plaatsen waar beide mogen en de idghām kabīr heb ik niet met een sterke bron bevestigd. Laat je docent dit nakijken."),
"t13": dict(st="d",
  lead=JAZ+", vers 73 tot 78 (hoofdstuk over waqf en ibtidāʾ).",
  ok="Dat je stopt en weer begint waar de betekenis intact blijft, en niet waar de betekenis breekt, volgt het hoofdstuk over waqf en ibtidāʾ in de Muqaddima. "+KQ,
  open="De indeling in tamm, kāfī, ḥasan en qabīḥ met voorbeelden, de gedwongen en gekozen stops, ibtidāʾ na ḥasan en de uitleg van tartīl (73:4) heb ik niet met een sterke bron bevestigd. Een hadith over stoppen na elk vers van de Fātiḥa gebruik ik niet: Abū Dāwūd 4001 staat als ṣaḥīḥ (al-Albānī), Tirmidhī 2927 als ḍaʿīf (Darussalam) op sunnah.com. De graderingen verschillen, dus laat ik het aan je docent."),
"t14": dict(st="o",
  lead="Nog geen sterke bron nagelezen.",
  ok="Er is voor deze les geen klassieke tekst nagelezen.",
  open="De vijf stoptekens met hun betekenis, het dubbele teken en de waqf lāzim heb ik niet met een sterke bron bevestigd. Welk teken een bepaalde mushaf gebruikt en wat het betekent, bepaalt je docent aan de hand van jullie mushaf."),
"t15": dict(st="o",
  lead="Nog geen sterke bron nagelezen. Koranvers: An-Naḥl 16:98.",
  ok="Alleen de Koranverzen zelf zijn gecontroleerd. "+KQ,
  open="De vorm en de status van de isti'ādha, de basmala tussen soera's, de wijzen van verbinden en waarom At-Tawba geen basmala heeft, heb ik niet met een sterke bron bevestigd. Het meningsverschil laat ik aan je docent."),
"t17": dict(st="o",
  lead="Nog geen sterke bron nagelezen.",
  ok="Er is voor deze les geen klassieke tekst nagelezen.",
  open="De indeling in laḥn jalī en laḥn khafī, de definitie van tajweed en wat als verborgen fout geldt, heb ik niet met een sterke bron bevestigd. Laat je docent dit nakijken."),
"t18": dict(st="d",
  lead=JAZ+", vers 104 en 105.",
  ok="Dat het stoppen op het eind van een woord afhangt van de klinker (fatḥa, kasra, ḍamma) en van tanwīn staat in het hoofdstuk over waqf op woordeinden van de Muqaddima. "+KQ,
  open="De afzonderlijke regels (tanwīn fatḥa wordt alif, ة wordt hāʾ, ṣila valt weg, shadda bij stoppen) heb ik niet in de tekst nagelezen. Rawm en ishmam laat ik aan je docent."),
"t19": dict(st="d",
  lead=JAZ+", vers 101 tot 103.",
  ok="Dat de hamzat al-waṣl wel of niet wordt uitgesproken, afhankelijk van haar plaats in de zin en van de klinker van de derde letter in het werkwoord, staat in de Muqaddima. "+KQ,
  open="De klinker bij het beginnen met de tien vaste naamwoorden en de uitzonderingen heb ik niet in de tekst nagelezen."),
# ---------------- grammatica ----------------
"w1": dict(st="d",
  lead=AJU+".",
  ok="De tekens van het naamwoord (de kasra door khafḍ, tanwīn, het lidwoord en de voorzetsels min, ilā, ʿan, ʿalā, fī, rubba, bi, ka en li) en van het werkwoord (qad, sa-, sawfa en de tāʾ met sukūn) staan in de Ājurrūmiyya. Dat de Koran in het Arabisch is geopenbaard (Yūsuf 12:2) licht "+KATH+" toe. "+KQ,
  open="De definitie van de ḥarf en dat de tāʾ met sukūn alleen bij het verleden hoort heb ik niet in de tekst nagelezen. Dat een paar naamwoorden zoals هُوَ geen van de tekens hebben, volgt uit de grammatica en komt in een latere les terug."),
"w2": dict(st="d",
  lead=AJU+", en "+WICK+".",
  ok="De uitgangen van de dualis en van het regelmatige meervoud en dat de keuze afhangt van de plek in de zin, staan in het hoofdstuk over de tekens van de iʿrāb in de Ājurrūmiyya. Dat het regelmatige vrouwelijke meervoud vooral bij woorden op tāʾ marbūṭa hoort, maar niet bij alle, noemt Wickens (hoofdstuk 14). Dat de tāʾ met sukūn aan het eind van een werkwoord een vrouwelijke doener laat zien, is de naam in de Ājurrūmiyya (tāʾ at-taʾnīth as-sākina). "+KQ,
  open="Dat een tāʾ marbūṭa vóór de uitgang van de dualis een gewone tāʾ wordt heb ik niet met een sterke bron bevestigd."),
"w3": dict(st="d",
  lead=AJU+", en "+WICK+".",
  ok="De Ājurrūmiyya noemt het gebroken meervoud (jamʿ taksīr) naast de regelmatige meervouden. Wickens zegt dat het regelmatige meervoud beperkter gebruikt wordt dan het gebroken meervoud. "+KQ,
  open="Dat het aantal vormen van het gebroken meervoud negenentwintig is, dat de stam bij het regelmatige meervoud heel blijft en dat het gebroken meervoud vooral bij zaken voorkomt, heb ik niet met een sterke bron bevestigd."),
}


# =====================================================================
# Tweede ronde: aanvullingen met sterke bronnen die ik daarna heb nagelezen
#   MUQ  = de matn van de Muqaddima zelf (OpenITI/Shamela-uitgave)
#   IDAH = Īḍāḥ Tuḥfat al-Aṭfāl van al-Jamzūrī zelf
#   FATH = Fatḥ Rabb al-Bariyya van Ibrāhīm Kushaydān, commentaar op de Tuḥfa
#   KFG  = Glossary of Qur'an-Related Terms, King Fahd Complex (Madīna-mushaf), zoals Tanzil die overneemt
#   Ibn Kathīr = tafsīr via Quran.com
# =====================================================================
MUQ = "de tekst van al-Muqaddima al-Jazariyya zelf (klassieke tekst, zelf nagelezen)"
IDAH = "Īḍāḥ Tuḥfat al-Aṭfāl, het commentaar van al-Jamzūrī zelf (erkend commentaar)"
FATH = "Fatḥ Rabb al-Bariyya van Ibrāhīm Kushaydān (erkend commentaar op de Tuḥfa)"
KFG = "de Glossary of Qur'an-Related Terms van het King Fahd Complex voor de Madīna-mushaf, zoals Tanzil die overneemt (erkend naslagwerk)"

LES["nun"].update(dict(st="s",
  lead=TUH+", vers 6 tot 16, en "+IDAH+", p. 9 tot 12.",
  ok="De vier regels van de nūn sākina en de tanwīn (iẓhār, idghām, iqlāb en ikhfāʾ), de zes keelletters bij iẓhār (ء ه ع ح غ خ), de letters van idghām (ي ر م ل و ن) en de vijftien letters bij ikhfāʾ staan in de Tuḥfa en in de Muqaddima van Ibn al-Jazarī. Idghām met ghunna geldt bij ي ن م و en zonder ghunna bij ل en ر, maar alleen als de nūn en de letter in verschillende woorden staan. In één woord (zoals دُنْيَا, صِنْوَان en قِنْوَان) blijft de nūn duidelijk hoorbaar. "+KQ,
  open="De duur van de ghunna: het commentaar Fatḥ Rabb al-Bariyya (p. 22) noemt geen vast aantal tellen en zegt dat de duur van het tempo afhangt. 'Ongeveer twee tellen' in de les is dus een benadering. Tanwīn staat hier met gewone tekens: controleer tegen je mushaf."))
LES["t3"].update(dict(
  lead=TUH+", vers 18 tot 23, en "+MUQ+".",
  ok="De drie regels van de mīm sākina staan in de Tuḥfa: ikhfāʾ shafawī bij de ب, idghām shafawī (klein) bij de م en iẓhār shafawī bij alle andere letters, met de waarschuwing om bij و en ف niet te verbergen. Ook de Muqaddima van Ibn al-Jazarī noemt de ikhfāʾ met ghunna bij de ب. "+KQ,
  open="Of er een andere opvatting over de ب bestaat heb ik niet met een sterke bron bevestigd. De duur van de ghunna heeft geen vast aantal tellen (Fatḥ Rabb al-Bariyya, p. 22); 'ongeveer twee tellen' is een benadering. De afstand en de plek van de lippen zijn didactisch."))
LES["t4"].update(dict(
  lead=TUH+", vers 17, en "+MUQ+" en "+FATH+".",
  ok="Dat de nūn en de mīm met een shadda een ghunna krijgen staat in de Tuḥfa (vers 17) en in de Muqaddima (ze zegt dat je de ghunna bij beide laat horen). Dat de ghunna uit de neusholte (khayshūm) komt, staat in de Muqaddima. "+KQ,
  open="Een vast aantal tellen voor de ghunna staat niet in het commentaar: de duur hangt van het tempo af (taḥqīq, tadwīr, ḥadr) en de vingermaat is een benadering. De niveaus 'sterk, kort en geen' en 'ongeveer twee tellen' zijn didactisch."))
LES["t6"].update(dict(
  ok="De zeven dikke letters (isti'lā') خ ص ض غ ط ق ظ met de ezelsbrug خُصَّ ضَغْطٍ قِظْ en de vier letters van iṭbāq (ص ض ط ظ) staan in de Muqaddima. De Muqaddima zegt ook dat alle isti'lā'-letters dik zijn en dat de iṭbāq-letters het sterkst zijn (voorbeelden قَالَ en ٱلْعَصَا). "+KQ,
  open="De indeling in vier graden van dikte en het voorbeeld met de sukūn heb ik niet met een sterke bron bevestigd: de Muqaddima noemt alleen isti'lā' en het sterkere iṭbāq. Er bestaan andere indelingen. De uitleg waarom de klinker meespeelt is didactisch."))
LES["t7"].update(dict(
  ok="De rā' is dun na een kasra, of wanneer ze stil is en een kasra vlak ervoor staat, tenzij een isti'lā'-letter volgt of de kasra niet oorspronkelijk is. Ze is dik na een fatḥa of ḍamma, of wanneer ze stil is en een fatḥa of ḍamma vlak ervoor staat. Bij فِرْقٍ verschillen geleerden. Dit staat allemaal in de Muqaddima van Ibn al-Jazarī. "+KQ,
  open="De indeling in zes gevallen van een dikke en vijf gevallen van een dunne rā', het vijfde geval (imāla) en de woorden waar beide mogen heb ik niet met een sterke bron bevestigd. Laat je docent die gevallen nakijken."))
LES["t9"].update(dict(
  lead=TUH+", vers 35 tot 47, "+IDAH+" en "+FATH+".",
  ok="Dat de madd uit een oorspronkelijke madd (aṣlī of ṭabīʿī) en een afgeleide madd (farʿī) bestaat, en dat de afgeleide madd drie regels kent (wājib, jāʾiz en lāzim), staat in de Tuḥfa. De oorspronkelijke madd duurt twee tellen volgens beide commentaren (Īḍāḥ p. 26, Fatḥ Rabb al-Bariyya p. 34). De madd badal is een madd met een hamza vóór de rekletter (Īḍāḥ p. 30). "+KQ,
  open="Fatḥ Rabb al-Bariyya (p. 40) noemt voor de badal twee en vier tellen (zes alleen bij Warsh). Dat Ḥafṣ twee tellen kiest, zoals de les zegt, noemt het commentaar niet apart. De madd ʿiwaḍ en de ṣila staan niet in de commentaren die ik las. Een tel als een vingerbeweging is een didactische maat.",
  ao={"s9-iwad":"De madd ʿiwaḍ heb ik niet in een sterke bron gevonden. Laat dit door je docent bevestigen."}))
LES["t10"].update(dict(
  lead=MUQ+" (hoofdstuk over madd en qaṣr), "+TUH+", vers 42, "+IDAH+" en "+FATH+".",
  ok="De Muqaddima zegt dat de madd verplicht is (wājib) als de hamza in hetzelfde woord op de rekletter volgt (muttaṣil), en toegestaan (jāʾiz) als de hamza in het volgende woord staat (munfaṣil). Voor Ḥafṣ noemt Fatḥ Rabb al-Bariyya (p. 38 en 39) vier of vijf tellen voor beide. "+KQ,
  open="De ṣila ṣughrā en kubrā met hun uitzonderingen en de regel om beide in één vers even lang te rekken heb ik niet met een sterke bron bevestigd. Dat een andere route bij de munfaṣil ook twee tellen kent staat niet meer in de les: het commentaar noemt twee alleen voor Qālūn."))
LES["t11"].update(dict(st="s",
  lead=MUQ+" (hoofdstuk over madd en qaṣr), "+TUH+", vers 48 tot 57, "+IDAH+" en "+FATH+".",
  ok="De Muqaddima zegt dat de madd lāzim ontstaat als een sukūn op de rekletter volgt, zowel bij doorlezen als bij stoppen, en dat ze lang wordt aangehouden. Ze noemt de madd ʿāriḍ lil-sukūn jāʾiz: de sukūn ontstaat doordat je stopt. De Tuḥfa onderscheidt vier soorten lāzim (kalimī en ḥarfī, elk mukhaffaf of muthaqqal). Fatḥ Rabb al-Bariyya geeft voor de ʿāriḍ twee, vier of zes tellen (p. 40) en voor de lāzim zes tellen (p. 41 en 42; Īḍāḥ: drie alifs). De zachte klinkers (līn) volgen bij stoppen dezelfde tellen als de ʿāriḍ. "+KQ,
  open="De zeldzame lāzim mukhaffaf (één woord, twee plaatsen in Soera Yūnus) en de namen van de losse letters heb ik niet met een sterke bron bevestigd."))
LES["t12"].update(dict(
  lead=TUH+", vers 30 tot 34, "+IDAH+", p. 23 tot 25, en "+FATH+", p. 29 tot 32.",
  ok="Er zijn drie soorten. Bij twee gelijke letters (mithlayn, eerste stil en tweede met klinker) smelt je samen. Bij letters die dicht bij elkaar liggen (mutaqāribayn) lees je gewoonlijk apart, met uitzonderingen zoals de lām vóór de rā'. Bij letters met dezelfde plek maar andere eigenschappen (mutajānisayn) lees je ook gewoonlijk apart, behalve bij enkele paren. "+KQ,
  open="Hoeveel paren bij mutajānisayn samensmelten verschilt per commentaar: vijf bij al-Jamzūrī zelf (Īḍāḥ), zeven bij Kushaydān. Welke paren, de uitzondering voor een rekletter, de onvolledige samensmelting van de ط, de twee plaatsen waar beide mogen en de idghām kabīr heb ik daarom niet vastgelegd. Laat je docent dit nakijken."))
LES["t13"].update(dict(
  lead=MUQ+" (hoofdstuk over waqf en ibtidāʾ).",
  ok="De Muqaddima verdeelt de stops in drie goede: tamm (geen verband met wat volgt), kāfī (alleen verband in betekenis) en ḥasan (verband in de woorden). Na een ḥasan mag je niet weer beginnen, behalve na het eind van een vers. Alles wat niet voltooid is, is qabīḥ: daar stop je alleen als je moet en je begint weer vóór dat punt. De Muqaddima zegt ook dat er in de Koran geen stop is die verplicht of verboden is zonder reden. "+KQ,
  open="De voorbeelden bij de drie stops, de indeling in gedwongen en gekozen stops en de uitleg van tartīl (73:4) heb ik niet met een sterke bron bevestigd. Een hadith over stoppen na elk vers van de Fātiḥa gebruik ik niet: Abū Dāwūd 4001 staat als ṣaḥīḥ (al-Albānī), Tirmidhī 2927 als ḍaʿīf (Darussalam) op sunnah.com. De graderingen verschillen, dus laat ik het aan je docent."))
LES["t14"].update(dict(st="d",
  lead=KFG+".",
  ok="De Madīna-mushaf gebruikt zes tekens: م (verplicht stoppen), لا (niet stoppen), ج (stoppen of doorlezen is even goed), قلى (stoppen heeft de voorkeur), صلى (doorlezen heeft de voorkeur) en twee keer ∴ (je mag bij één van de twee stoppen, niet bij beide). Het voorbeeld 2:2 voor het dubbele teken staat zo in de glossary. In de Uthmani-tekst staat het teken ۘ van de م bij onder meer 10:65, 54:6 en 36:76. Bij een versslot mag je altijd stoppen (Muqaddima). "+KQ,
  open="Let op: Ibn al-Jazarī zegt in de Muqaddima dat er in de Koran geen stop is die verplicht of verboden is zonder reden, terwijl de glossary de م 'verplicht' noemt. Hoe die twee samengaan laat ik aan je docent. De uitleg waarom je bij 10:65 stopt heb ik niet met een sterke bron bevestigd. Welk teken een andere mushaf gebruikt, bepaalt je docent.",
  ao={}))
LES["t15"].update(dict(st="d",
  lead=KATH+", bij An-Naḥl 16:98 en At-Tawba 9:1.",
  ok="Bij 16:98 legt Ibn Kathīr uit dat je bij Allāh toevlucht zoekt voor het lezen, en dat volgens de meeste geleerden de istiʿādha vóór de recitatie hoort. Bij 9:1 zegt hij dat de Basmala bij At-Tawba ontbreekt omdat ze die in het volledige exemplaar niet hebben geschreven. "+KQ,
  open="Of de istiʿādha aanbevolen of verplicht is, de basmala in Ḥafṣ tussen soera's, de manieren om te beginnen en te verbinden en de drie manieren tussen Al-Anfāl en At-Tawba heb ik niet met een sterke bron bevestigd. Het meningsverschil laat ik aan je docent.",
  ao={}))
LES["t17"].update(dict(st="d",
  lead=MUQ+" (hoofdstuk over tajwīd).",
  ok="De Muqaddima zegt dat het toepassen van tajwīd verplicht is en dat tajwīd bestaat uit elke letter haar recht en haar eigenschappen geven. "+KQ,
  open="De indeling in laḥn jalī en laḥn khafī, wat daaronder valt en hoe zwaar elke fout telt, heb ik niet met een sterke bron bevestigd: de Muqaddima gebruikt die termen niet. Laat je docent dit nakijken."))
LES["t18"].update(dict(
  lead=MUQ+" (hoofdstuk over waqf op woordeinden).",
  ok="De Muqaddima zegt dat je bij stoppen op het eind van een woord de volle klinker niet uitspreekt, behalve bij rawm en ishmam. "+KQ,
  open="De afzonderlijke regels (tanwīn fatḥa wordt alif, ة wordt hāʾ, ṣila valt weg, shadda bij stoppen) en dat volledige stilte de gewone manier in Ḥafṣ is, heb ik niet in de tekst nagelezen. Rawm en ishmam laat ik aan je docent."))
LES["t19"].update(dict(
  lead=MUQ+" (hoofdstuk over hamzat al-waṣl).",
  ok="De Muqaddima zegt dat je bij het beginnen met een hamzat al-waṣl een ḍamma uitspreekt als de derde letter van het werkwoord een ḍamma heeft, en anders een kasra. Bij naamwoorden is het een kasra, behalve bij de lām van het lidwoord. Ze noemt als uitzonderingen ابْن, ابْنَة, ٱمْرُؤ, ٱثْنَيْن, ٱمْرَأَة, ٱسْم en ٱثْنَتَيْن. "+KQ,
  open="Dat het er tien zijn, de voorbeelden en wat er bij doorlezen gebeurt, heb ik niet in de tekst nagelezen."))
LES["t8"].update(dict(
  ok="De lām in Allāh is dik na een fatḥa of ḍamma en dun na een kasra, zoals in بِسْمِ ٱللَّهِ (dun). De Muqaddima van Ibn al-Jazarī geeft عَبْدُ ٱللَّهِ als voorbeeld van een dikke lām. "+KQ))

# =====================================================================
# Derde ronde: alle openstaande punten opgelost. Wat niet met een sterke bron
# bevestigd kon worden is uit de les gehaald; wat in de les staat is bevestigd
# of staat als didactische uitleg gemarkeerd.
#   WAJ  = al-Wajīz fī ʿIlm at-Tajwīd van Maḥmūd Sībawayh al-Badawī
#   BUD  = al-Budūr az-Zāhira fī l-Qirāʾāt al-ʿAshr al-Mutawātira van ʿAbd al-Fattāḥ al-Qāḍī
#   ALF  = de Alfiyya van Ibn Mālik, met de commentaren van Ibn ʿAqīl, Tawḍīḥ al-Maqāṣid en al-Ashmūnī
#   UNI  = het Unicode-overzicht van het Arabische blok
# =====================================================================
WAJ = "al-Wajīz fī ʿIlm at-Tajwīd van Maḥmūd Sībawayh al-Badawī (erkend handboek)"
BUD = "al-Budūr az-Zāhira fī l-Qirāʾāt al-ʿAshr al-Mutawātira van ʿAbd al-Fattāḥ al-Qāḍī (erkend handboek)"
ALF = "de Alfiyya van Ibn Mālik (klassieke tekst), met de commentaren van Ibn ʿAqīl, Tawḍīḥ al-Maqāṣid en al-Ashmūnī (erkende commentaren)"
UNI = "het Unicode-overzicht van het Arabische blok (naslagwerk)"

LES["makhraj"].update(dict(st="s",
  lead=MUQ+", vers 9 tot 19, nagelezen in at-Taʿlīqāt az-Zakiyya.",
  ok="De indeling in vijf plaatsen en de zeventien punten (keel 3, holte 1, tong 10, lippen 2, neusholte 1) en de letters per punt staan in de tekst van de Muqaddima zelf. "+KQ,
  open="De testmethode en de beschrijving van de klank in gewone woorden zijn didactisch. Laat je docent de uitspraak horen."))
LES["t16"].update(dict(st="s",
  lead=MUQ+", vers 20 tot 26, nagelezen in at-Taʿlīqāt az-Zakiyya.",
  ok="De Muqaddima noemt vijf paren eigenschappen en zeven losse eigenschappen, samen zeventien. De tien letters van hams (فَحَثَّهُ شَخْصٌ سَكَتْ), de acht van shidda (أَجِدْ قَطٍّ بَكَتْ), de vijf van bayniyya (لِنْ عُمَرْ), de vier letters van iṭbāq (ص ض ط ظ) en de vijf van qalqalah staan in de tekst.",
  open="Het vijfde paar, idhlāq en iṣmāt, behandelt de les niet. Het profiel per letter en het voorbeeld van س en ز zijn didactisch."))
LES["t4"].update(dict(
  ok="Dat de nūn en de mīm met een shadda een ghunna krijgen staat in de Tuḥfa (vers 17) en in de Muqaddima. Dat de ghunna uit de neusholte (khayshūm) komt, staat in de Muqaddima. Fatḥ Rabb al-Bariyya (p. 22 en 23) rangschikt vijf graden van de ghunna: het volledigst bij de nūn of mīm met shadda, dan bij de samengesmolten, de verborgen en de duidelijke, en het minst bij de nūn of mīm met een klinker. De les gebruikt drie niveaus als vereenvoudiging. "+KQ,
  open="Een vast aantal tellen voor de ghunna staat niet in het commentaar: de duur hangt van het tempo af en de vingermaat is een benadering. 'Ongeveer twee tellen' is didactisch."))
LES["t5"].update(dict(
  lead=MUQ+", vers 25, en at-Taʿlīqāt az-Zakiyya, p. 28.",
  ok="De vijf letters van de qalqalah (ق ط ب ج د, de ezelsbrug قُطْبُ جَدٍّ) staan in de Muqaddima. Het commentaar zegt dat deze letters shidda en jahr hebben, en dat de echo het sterkst is bij een letter met sukūn waarop je stopt (p. 28). "+KQ,
  open="Waarom precies deze vijf, geeft de bron niet: de ء heeft dezelfde eigenschappen maar staat niet in de lijst. Het commentaar onderscheidt meer niveaus dan de les. De les houdt twee niveaus aan als vereenvoudiging.",
  ao={}))
LES["t6"].update(dict(st="s",
  lead=MUQ+", vers 20 tot 26, nagelezen in at-Taʿlīqāt az-Zakiyya, p. 38 tot 48.",
  ok="De zeven dikke letters (isti'lā') خ ص ض غ ط ق ظ met de ezelsbrug خُصَّ ضَغْطٍ قِظْ en de vier letters van iṭbāq (ص ض ط ظ) staan in de Muqaddima. Ibn al-Jazarī onderscheidt vijf graden van dikte (p. 46 tot 48): fatḥa met alif (ٱلضَّالِّينَ), fatḥa (ٱلصَّمَدُ), ḍamma (فَطُبِعَ), sukūn (مَقْرَبَةٍ) en kasra (ٱلصِّرَاطَ). De alif volgt de letter ervoor (p. 39 en 40) en de lām is verder dun (p. 38 en 46). "+KQ,
  open="De uitleg waarom de klinker meespeelt is didactisch."))
LES["t7"].update(dict(st="s",
  lead=MUQ+", vers 41 tot 43, nagelezen in at-Taʿlīqāt az-Zakiyya, p. 43 tot 45.",
  ok="De rā' is dun na een kasra, of wanneer ze stil is en een kasra vlak ervoor staat, tenzij een isti'lā'-letter volgt of de kasra niet oorspronkelijk is. Ze is dik na een fatḥa of ḍamma, of wanneer ze stil is en een fatḥa of ḍamma vlak ervoor staat. Bij فِرْقٍ laat Ibn al-Jazarī beide uitspraken toe. Bij stoppen op مِصْر en قِطْر verschillen geleerden volgens het commentaar. "+KQ,
  open="De les noemt geen vaste indeling in zes of vijf gevallen en de imāla niet. Je docent laat horen welke uitspraak jullie leesstijl kiest."))
LES["t8"].update(dict(st="s",
  lead=MUQ+", vers 44, nagelezen in at-Taʿlīqāt az-Zakiyya, p. 38 tot 46.",
  ok="De lām in Allāh is dik na een fatḥa of ḍamma (عَبْدُ ٱللَّهِ) en dun na een kasra (بِسْمِ ٱللَّهِ). Alle andere lām's zijn dun, en de alif volgt de letter ervoor (p. 38 tot 40, 45 en 46). "+KQ,
  open="Wat er gebeurt als je met het woord begint en het geval قُلِ ٱللَّهُمَّ staan niet meer in de les: ik vond er geen sterke bron voor.",
  ao={}))
LES["t9"].update(dict(st="s",
  lead=TUH+", vers 35 tot 47, "+IDAH+" en "+FATH+".",
  ok="Dat de madd uit een oorspronkelijke madd (aṣlī of ṭabīʿī) en een afgeleide madd (farʿī) bestaat, en dat de afgeleide madd drie regels kent (wājib, jāʾiz en lāzim), staat in de Tuḥfa. De oorspronkelijke madd duurt twee tellen (Īḍāḥ p. 26 en 30, Fatḥ Rabb al-Bariyya p. 34). De madd badal heeft twee tellen voor alle lezers (Fatḥ Rabb al-Bariyya p. 40). "+KQ,
  open="De madd ʿiwaḍ staat niet meer in de les: ik vond er geen sterke bron voor. Een tel als een vingerbeweging is een didactische maat.",
  ao={}))
LES["t10"].update(dict(st="s",
  lead=MUQ+" (hoofdstuk over madd en qaṣr), "+IDAH+" en "+FATH+".",
  ok="De Muqaddima zegt dat de madd verplicht is (wājib) als de hamza in hetzelfde woord op de rekletter volgt (muttaṣil), en toegestaan (jāʾiz) als de hamza in het volgende woord staat (munfaṣil). Voor Ḥafṣ noemt Fatḥ Rabb al-Bariyya (p. 38 tot 40) vier of vijf tellen voor beide. "+KQ,
  open="De ṣila en de regel om beide in één vers even lang te rekken staan niet meer in de les: ik vond er geen sterke bron voor.",
  ao={}))
LES["t11"].update(dict(st="s",
  ok="De Muqaddima zegt dat de madd lāzim ontstaat als een sukūn op de rekletter volgt, zowel bij doorlezen als bij stoppen, en dat ze lang wordt aangehouden. De Tuḥfa onderscheidt vier soorten lāzim (kalimī en ḥarfī, elk mukhaffaf of muthaqqal). De madd ʿāriḍ lil-sukūn duurt twee, vier of zes tellen (Fatḥ Rabb al-Bariyya p. 40), de zachte klinkers (līn) staan op p. 35 en de lāzim duurt zes tellen (p. 41 en 42, Īḍāḥ p. 31). "+KQ,
  open="De les noemt geen vaste lengte voor een letter die je zelf kiest: kies de lengte die je docent aanhoudt."))
LES["t12"].update(dict(st="s",
  lead=TUH+", vers 30 tot 34, "+IDAH+", p. 23 tot 25, en "+FATH+", p. 29 tot 32.",
  ok="Er zijn drie soorten. Bij twee gelijke letters (mithlayn) smelt je samen, behalve na een rekletter en bij de stille hā' in مَالِيَهْ هَلَكَ. Bij letters met dezelfde plek maar andere eigenschappen (mutajānisayn) noemt Fatḥ Rabb al-Bariyya (p. 31 en 32) zeven paren: د→ت, ت→د, ت→ط, ذ→ظ, ث→ذ, ب→م en ط→ت (onvolledig, met de iṭbāq behouden). Bij ث→ذ en ب→م smelt Ḥafṣ altijd samen. Bij letters die dicht bij elkaar liggen (mutaqāribayn) gaat het om ل→ر en ق→ك (p. 30 en 31); بَلْ رَانَ lees je met een korte pauze zonder samensmelting. "+KQ,
  open="Īḍāḥ van al-Jamzūrī noemt minder paren dan Fatḥ Rabb al-Bariyya. De les volgt Fatḥ Rabb al-Bariyya. De scan van het commentaar is bij ق→ك niet goed leesbaar. Waarom precies deze paren, geeft de bron niet. Dat is didactisch.",
  ao={}))
LES["t13"].update(dict(st="s",
  lead=MUQ+", vers 73 tot 78, nagelezen in at-Taʿlīqāt az-Zakiyya, p. 70 tot 74.",
  ok="De Muqaddima verdeelt de stops in tamm, kāfī, ḥasan en qabīḥ. De voorbeelden staan in het commentaar: tamm bij 36:76 en 6:36, kāfī bij 2:10 en 49:4, ḥasan bij 48:9, qabīḥ bij 3:181 en 109:2 (p. 71 tot 74). Na een ḥasan begin je alleen weer aan het eind van een vers (p. 72). Bij nood (iḍṭirār) begin je weer vóór de stop (p. 73). Tartīl (73:4) verklaart het commentaar met de uitspraak van ʿAlī (p. 70). "+KQ,
  open="Bij 48:9 is de scan niet duidelijk over welk van de twee woorden de stop komt. Een hadith over stoppen na elk vers van de Fātiḥa gebruik ik niet: Abū Dāwūd 4001 staat als ṣaḥīḥ (al-Albānī), Tirmidhī 2927 als ḍaʿīf (Darussalam) op dezelfde overlevering.",
  ao={}))
LES["t14"].update(dict(st="s",
  lead=KFG+".",
  ok="De Madīna-mushaf gebruikt zes tekens: م (verplicht stoppen, 36:76), لا (niet toegestaan, 16:57), ج (stoppen of doorlezen is even goed, 2:45), قلى (stoppen heeft de voorkeur, 16:17), صلى (doorlezen heeft de voorkeur, 16:21) en twee keer ∴ (je mag bij één van de twee stoppen, niet bij beide, 2:2). Dat de م ook bij 54:6 staat is in de Uthmani-tekst nagekeken. ",
  open="Ibn al-Jazarī zegt in de Muqaddima dat geen stop verplicht of verboden is zonder reden, terwijl de glossary de م 'verplicht' noemt. Hoe die twee samengaan laat ik aan je docent. De uitleg waarom het zo is, is didactisch. Welk teken een andere mushaf gebruikt, bepaalt je docent.",
  ao={}))
LES["t15"].update(dict(st="d",
  lead=KATH+" (An-Naḥl 16:98, At-Tawba 9:1) en "+BUD+".",
  ok="Bij 16:98 legt Ibn Kathīr uit dat je bij Allāh toevlucht zoekt voor het lezen. Bij 9:1 verklaart hij waarom At-Tawba zonder basmala begint. Al-Budūr az-Zāhira noemt de voorkeursvorm أعوذ بالله من الشيطان الرجيم, het meningsverschil (aanbevolen of verplicht), de vier manieren om isti'ādha, basmala en soera te scheiden of te verbinden, dat alle tien lezers At-Tawba zonder basmala beginnen, de drie manieren tussen twee soera's (de vierde, het eind van de soera aan de basmala verbinden en dan stoppen, is voor allen verboden) en de drie manieren tussen Al-Anfāl en At-Tawba (stoppen, sakt en verbinden). "+KQ,
  open="De bron noemt bij de basmala tussen soera's ʿĀṣim en niet Ḥafṣ met name; dat Ḥafṣ ook zo leest, volgt omdat hij van ʿĀṣim overlevert. De vierde manier van beginnen is in de gescande tekst afgebroken en is dus niet letterlijk nagelezen. Of de basmala een vers is, laat ik aan je docent.",
  ao={}))
LES["t17"].update(dict(st="d",
  lead=WAJ+", met de overlevering van Ibn Mujāhid in an-Nashr van Ibn al-Jazarī (deel 1, p. 212).",
  ok="De indeling van laḥn in jalī en khafī gaat terug op Ibn Mujāhid (overl. 324 AH), zoals ad-Dānī en Ibn al-Jazarī haar doorgeven. De latere definitie (jalī: een fout in letter of klinker die ook wie geen tajweed kent hoort; khafī: een fout in de eigenschappen, zoals de ghunna of de rek) staat in al-Wajīz en op de fatwa-pagina van IslamOnline. De definitie van tajweed als elke letter haar recht geven staat in al-Farīd fī Fann at-Tajwīd. "+KQ,
  open="De voorbeelden van dik en dun en van een te korte rek zijn didactisch. Of een verborgen fout verboden of afkeurenswaardig is, laat ik aan je docent.",
  ao={}))
LES["t18"].update(dict(st="s",
  lead=MUQ+" (vv. 104 en 105) en "+ALF+" (hoofdstuk over het stoppen).",
  ok="De Muqaddima waarschuwt ervoor met de volle klinker te stoppen, behalve bij rawm (een deel van de klinker). De Alfiyya zegt dat de tanwīn na een fatḥa een alif wordt, en dat bij een woord met de tā' van het vrouwelijke de tanwīn wegvalt en je met een hā' stopt. "+KQ,
  open="De les noemt de shadda bij stoppen, de ṣila en de madd ʿiwaḍ niet meer: ik vond er geen sterke bron voor. Rawm en ishmām laat ik aan je docent.",
  ao={}))
LES["t19"].update(dict(st="d",
  lead=MUQ+" (vv. 101 tot 103) en "+WAJ+".",
  ok="De klinker bij het beginnen (ḍamma bij een werkwoord met een ḍamma op de derde letter, anders kasra, kasra bij de vaste naamwoorden ابن، ابنة، امرؤ، اثنين، امرأة، اسم en اثنتين, en de keuze tussen lām en hamza bij ٱلِاسْم) staat in de Muqaddima. De uitzonderingen ٱقْضُوا، ٱبْنُوا، ٱمْشُوا en ٱئْتُونِي, de fatḥa bij ٱلْ en de kasra bij de werkwoordelijke zelfstandige naamwoorden staan in al-Wajīz. Dat de waṣla het teken is, staat in het Unicode-overzicht van het Arabische blok. "+KQ,
  open="De omschrijving dat de hamza bij doorlezen wegvalt is die uit de handboeken, de pagina van al-Wajīz geeft haar niet zelf. Wat er met de letter vóór de hamza gebeurt, laat ik aan je docent.",
  ao={}))
LES["w1"].update(dict(st="s",
  lead=AJU+", met het commentaar Tuḥfa Bahiyya.",
  ok="De tekens van het naamwoord (de kasra door khafḍ, tanwīn, het lidwoord en de voorzetsels) en van het werkwoord (qad, sa-, sawfa en de tāʾ met sukūn) en de omschrijving van de ḥarf (een woord waarbij geen teken van een ism en geen teken van een fiʿl past) staan in de Ājurrūmiyya. Het commentaar zegt dat de tāʾ met sukūn bij het verleden hoort. Dat de Koran in het Arabisch is geopenbaard (Yūsuf 12:2) licht "+KATH+" toe. "+KQ,
  open="De uitleg waarom het zo is, is didactisch.",
  ))
LES["w2"].update(dict(st="d",
  lead=AJU+", "+ALF+" en "+WICK+".",
  ok="De uitgangen van de dualis en van het regelmatige meervoud en dat de keuze afhangt van de plek in de zin, staan in het hoofdstuk over de tekens van de iʿrāb in de Ājurrūmiyya. Dat het regelmatige vrouwelijke meervoud vooral bij woorden op tāʾ marbūṭa hoort, maar niet bij alle, noemt Wickens (hoofdstuk 14). Dat de tāʾ het teken van het vrouwelijke is en bij sommige woorden gedacht is, staat in de Alfiyya. "+KQ,
  open="De vorm جَنَّتَانِ zie je in Ar-Raḥmān 55:46. De uitleg waarom het zo is, is didactisch."))
LES["w3"].update(dict(st="d",
  lead=AJU+", en "+WICK+".",
  ok="De Ājurrūmiyya noemt het gebroken meervoud (jamʿ taksīr) naast het regelmatige mannelijke en vrouwelijke meervoud. Wickens zegt dat het regelmatige meervoud beperkter gebruikt wordt dan het gebroken meervoud. "+KQ,
  open="De les noemt geen aantal vormen en geen regel over welk woord welk meervoud krijgt. De uitleg waarom je het meervoud bij het woord leert is didactisch."))
LES["l1"].update(dict(
  open="Geen klassieke tekst gecontroleerd voor de vormen en namen van de letters. Kijk ze na in een gedrukte Koran.",
  ao={}))
LES["l2"].update(dict(open="Geen klassieke tekst gecontroleerd. Kijk de puntjes en de vormen na in een gedrukte Koran."))
LES["l7"].update(dict(st="d",
  lead="Qawāʿid al-Imlāʾ van ʿAbd as-Salām Hārūn, zoals aangehaald in de Mawsūʿat al-Lugha al-ʿArabiyya van Dorar.net (erkend naslagwerk), en de Muqaddima van Ibn al-Jazarī.",
  ok="De regel dat de hamza midden in een woord de drager krijgt die past bij de sterkste klinker (kasra, dan ḍamma, dan fatḥa, dan sukūn) staat in Qawāʿid al-Imlāʾ. Dat ء en ع allebei uit de keel komen volgt de makhārij van Ibn al-Jazarī. De alif met een golfje, de tāʾ marbūṭa en de alif maqṣūra kun je zelf in elke mushaf nakijken.",
  open="De uitleg waarom het zo is, is didactisch."))
LES["l8"].update(dict(
  lead=TUH+", vers 24 tot 29, en "+WAJ+".",
  open="Waarom precies deze letters zonneletters zijn, geeft de Tuḥfa niet. Dat de lām met de volgende letter samensmelt omdat ze dicht bij elkaar liggen, is didactisch."))
LES["l9"].update(dict(st="d",
  lead=UNI+" en "+KFG+".",
  ok="Het Unicode-overzicht noemt de alef waṣla, de superscript alef (een klinkerteken), het kleine ronde nulletje, het kleine hoofdje van de khā' dat in sommige Korans de sukūn aangeeft, het einde van een vers, het begin van een rubʿ al-ḥizb en de plek van een knielbuiging. Het glossary van het King Fahd Complex noemt de negenentwintig soera's met losse letters, dat een hizb de helft van een juz' is, vijftien verzen met een knielbuiging en het woord sajda in de kantlijn. Dat de losse letters apart worden uitgesproken, noemt Maʿārif al-Qurʾān, en Ibn Kathīr geeft ze weer als Alif Lām Mīm.",
  open="Dat een rond cirkeltje een niet-gelezen letter aanduidt, volgt een universitair overzicht van de ḍabṭ-tekens en niet een klassieke tekst. Laat je docent het in je mushaf nakijken."))
LES["t3"].update(dict(ao={},
  open="De duur van de ghunna heeft geen vast aantal tellen (Fatḥ Rabb al-Bariyya, p. 22); 'ongeveer twee tellen' is een benadering. De afstand en de plek van de lippen zijn didactisch."))
LES["w4"]=dict(st="d",
  lead=AJU+", en de tafsīr van Ibn Kathīr voor het woord ʿalaq.",
  ok="De omschrijving van iʿrāb als verandering van het einde van een woord, de vier soorten (rafʿ, naṣb, khafḍ en jazm), dat een naamwoord rafʿ, naṣb en khafḍ heeft, en de tekens (ḍamma, fatḥa en kasra, en bij de dualis en het regelmatige mannelijke meervoud de alif, de wāw en de yāʾ) staan in de Ājurrūmiyya, die ik zelf heb nagelezen. Dat ʿalaq een bloedklomp is, staat bij Ibn Kathīr bij 96:2. "+KQ,
  open="De Ājurrūmiyya zegt khafḍ waar de les jarr zegt; de Alfiyya van Ibn Mālik (OpenITI-tekst, de regel die begint met fa-rfaʿ bi-ḍammin) gebruikt jarr en koppelt rafʿ aan de ḍamma, naṣb aan de fatḥa en jarr aan de kasra. De rollen staan in de Ājurrūmiyya: de marfūʿāt (onder meer het fāʿil, gedefinieerd als het genoemde naamwoord in rafʿ met het werkwoord ervoor, en het onderwerp van een zin zonder werkwoord), de manṣūbāt (onder meer het mafʿūl bihi, het naamwoord in naṣb waarop het werkwoord werkt) en de makhfūḍāt (door een voorzetsel, door een bezitsrelatie en het tābiʿ). Dat de les het bij 'eerste en belangrijkste plekken' houdt, is een keuze van de route: de uitzonderingen (de vijf naamwoorden, woorden zonder tanwīn, het gebroken meervoud met fatḥa bij jarr) komen later. De uitleg waarom het einde ertoe doet is didactisch.")
LES["w5"]=dict(st="d",
  lead=AJU+", en Sharḥ Ibn ʿAqīl op de Alfiyya van Ibn Mālik.",
  ok="De twaalf losse voornaamwoorden (anā, naḥnu, anta, anti, antumā, antum, antunna, huwa, hiya, humā, hum en hunna) staan in de Ājurrūmiyya, die ik zelf heb nagelezen, in het hoofdstuk over het onderwerp van een zin zonder werkwoord; de tekst noemt ze muḍmar. Het voorbeeld anā qāʾim in die tekst laat zien dat zo'n voornaamwoord onderwerp kan zijn. Dat voornaamwoorden mabnī zijn volgt uit het vers van de Alfiyya over de gelijkenis met een letter, en Ibn ʿAqīl noemt daar bij de voornaamwoorden drie gelijkenissen met een letter (in betekenis, in afhankelijkheid en in vorm). "+KQ,
  open="Ik las Ibn ʿAqīl via de tekst op Usul.ai (uitgave van ʿAbd al-Ḥamīd) met een hulpmiddel dat de pagina samenvat, en niet in een gedrukte uitgave; de passage over de tāʾ en nā in jiʾtanā heb ik niet zelf gezien. De Ājurrūmiyya zegt niet dat voornaamwoorden mabnī zijn. In de lijst van de Ājurrūmiyya staat anta tweemaal zonder klinkertekens; dat het tweede anti is volgt uit de grammatica. Dat humā en antumā voor mannen en vrouwen gelijk zijn volgt uit de lijst. De uitleg waarom het zo is, is didactisch.")
LES["w6"]=dict(st="d",
  lead=AJU+", en de Alfiyya van Ibn Mālik met Sharḥ Ibn ʿAqīl.",
  ok="De twaalf aanhechtende vormen (ḍarabanī, ḍarabanā, ḍarabaka, ḍarabaki, ḍarabakumā, ḍarabakum, ḍarabakunna, ḍarabahu, ḍarabahā, ḍarabahumā, ḍarabahum en ḍarabahunna) staan in de Ājurrūmiyya, die ik zelf heb nagelezen, in het hoofdstuk over het lijdend voorwerp, en de tekst verdeelt het voornaamwoord daar in aanhechtend (muttaṣil) en los (munfaṣil). "+KQ,
  open="De Ājurrūmiyya die ik las geeft de lijst alleen bij het werkwoord en noemt niet dat het stukje ook aan een naamwoord of voorzetsel zit; dat zie je aan de Koranverzen. De lijst in de tekst herhaalt ḍarabaka; dat het tweede ḍarabaki is (jou, een vrouw) volgt uit de grammatica. Dat -nī bij een werkwoord staat (nūn al-wiqāya) heb ik gelezen in de tekst van de Alfiyya (OpenITI, Ibn Mālik), die zegt dat de nūn voor de yāʾ van de spreker bij een werkwoord verplicht is; de uitzondering van min en ʿan en de regel dat de meeste voorzetsels -ī krijgen volgen uit het slot van die Alfiyya-passage en de verzen, en zijn niet in Ibn ʿAqīl zelf nagelezen. Dat het stukje mabnī is, volgt uit dezelfde regel van Ibn ʿAqīl als bij w5 en is niet afzonderlijk gelezen. De uitleg waarom het zo is, is didactisch.")
LES["w7"]=dict(st="d",
  lead="De Alfiyya van Ibn Mālik (OpenITI-tekst), hoofdstuk over ism al-ishāra.",
  ok="De vormen van de wijswoorden (dhā; dhī, dhihi, tī en tā; dhāni en tāni bij rafʿ; dhayni en tayni bij naṣb en jarr; ulāʾ voor meer dan twee; het kāf met of zonder lām voor ver weg, het kāf als letter, en de lām niet na hā-) staan in de verzen van de Alfiyya, die ik zelf in de OpenITI-tekst heb gelezen. "+KQ,
  open="De Alfiyya noemt de vormen met hā- ervoor alleen in de regel over de lām; dat hādhā en hādhihi zo ontstaan en in de Koran voorkomen, zie je aan de verzen. Dhālika en tilka zijn niet als woord in de verzen genoemd; ze volgen uit de regel van het kāf met lām. De Alfiyya zegt niet of de wijswoorden mabnī zijn; de les zegt dat dus niet. Dat het wijswoord past bij geslacht en getal van het woord waar het naar wijst, volgt uit de verzen en niet uit een zelf gelezen regel. De uitleg waarom het zo is, is didactisch.")

LES["w8"]=dict(st="d",
  lead=AJU+", het hoofdstuk over mubtadaʾ en khabar; "+ALF+", het hoofdstuk over het ibtidāʾ; en "+NAH+".",
  ok="De omschrijving van mubtadaʾ en khabar (naamwoorden in rafʿ), de indeling van het khabar in één woord of niet één woord en de vier vormen van dat laatste (voorzetsel met naamwoord, woord van plaats of tijd, werkwoord met onderwerp, mubtadaʾ met khabar) staan in de Ājurrūmiyya, die ik zelf heb nagelezen. De Alfiyya zegt dat het khabar de zin volledig maakt, een woord of een zin kan zijn, ook een voorzetsel met naamwoord, en dat een onbepaald mubtadaʾ iets zinvols moet zeggen (ʿinda Zaydin namira). An-Naḥḥās noemt 1:2, 2:7, 2:255 en 101:1 mubtadaʾ en khabar. "+KQ,
  open="Dat lillāhi in al-ḥamdu lillāhi het khabar is, volgt uit de Ājurrūmiyya en de Alfiyya; an-Naḥḥās bespreekt bij 1:2 vooral de naamval. Het voorbeeld ʿinda Zaydin namira vertaal ik niet. De uitleg waarom het zo is, is didactisch.")
LES["w9"]=dict(st="d",
  lead=AJU+", het hoofdstuk over de makhfūḍāt; "+ALF+", het hoofdstuk over de ḥurūf al-jarr; en "+NAH+".",
  ok="De lijst van voorzetsels en dat het woord erna in khafḍ staat, staan in de Ājurrūmiyya, die ik zelf heb nagelezen. De Alfiyya geeft de hoofdbetekenissen (min begin van een plek, ilā einde, lām bezit, fī insluiting, ʿalā op, ʿan weggaan) en zegt dat de tāʾ alleen bij Allāh en rabb staat. An-Naḥḥās noemt bij 1:1 de jarr door de bāʾ, bij 1:2 door de lām en bij 12:73 dat de tāʾ voor de wāw staat. "+KQ,
  open="De kāf noemen de bronnen als voorzetsel, maar de les gebruikt er geen Koranvers voor (bij 42:11 bespreken grammatici of de kāf een toevoeging is). Per voorzetsel noemt de les alleen de hoofdbetekenis. De uitleg waarom het zo is, is didactisch.")
LES["w10"]=dict(st="d",
  lead=AJU+", het hoofdstuk over de makhfūḍāt; "+ALF+", het hoofdstuk over de iḍāfa; en "+NAH+".",
  ok="Dat een woord door de iḍāfa in khafḍ staat en dat er een lām of min in zit (ghulāmu Zaydin, khātamu ḥadīdin), staat in de Ājurrūmiyya, die ik zelf heb nagelezen. De Alfiyya zegt dat het eerste woord nūn of tanwīn verliest, het tweede woord in jarr staat, er min, fī of anders lām wordt gedacht, en dat het eerste woord zijn bepaaldheid van het tweede krijgt. An-Naḥḥās noemt bij 1:2 dat al-ʿālamīna door de iḍāfa in khafḍ staat en bij 2:46 dat de nūn van mulāqūna is weggevallen. "+KQ,
  open="Dat er meestal geen al- voor het eerste woord staat, volgt uit de voorbeelden; de uitzonderingen van de Alfiyya laat de les weg. Het woord abī in 111:1 hoort bij de vijf bijzondere naamwoorden en wordt niet uitgelegd. De betekenis van de verborgen lām of min bij een bepaald Koranvers is niet nagelezen. De uitleg waarom het zo is, is didactisch.")
LES["w11"]=dict(st="d",
  lead=AJU+", het hoofdstuk over de naʿt; "+ALF+", het hoofdstuk over de naʿt; en "+NAH+".",
  ok="Dat de naʿt zijn woord volgt in rafʿ, naṣb, khafḍ en in bepaald of onbepaald zijn (met qāma Zaydun l-ʿāqilu en de twee andere voorbeelden), en de vijf soorten bepaalde woorden, staan in de Ājurrūmiyya, die ik zelf heb nagelezen. De Alfiyya zegt dat de naʿt naamval en bepaaldheid volgt en voor getal en geslacht gaat zoals het werkwoord. An-Naḥḥās noemt de naʿt bij 1:1, 1:6, 2:7 en 24:35 en zegt bij 88:12 dat ʿayn vrouwelijk is. "+KQ,
  open="Bij 25:48, 69:22 en 4:1 heb ik geen aparte analyse van an-Naḥḥās gelezen; de naʿt volgt uit de regel. Voor getal en geslacht houdt de les het bij het enkelvoud. Vers 12:2 staat er niet in, want an-Naḥḥās noemt daar ʿarabiyyan een ḥāl. De uitleg waarom het zo is, is didactisch.")
LES["w12"]=dict(st="d",
  lead=ALF+", het hoofdstuk over het mawṣūl; "+AJU+" voor de naʿt; en "+NAH+".",
  ok="De vormen (alladhī, allatī, alladhāni en alladhayni, alladhīna, allātī en allāʾī), dat man, mā en al hetzelfde doen, en dat elk zulk woord een ṣila met een terugwijzend voornaamwoord nodig heeft, die een zin of een voorzetsel met naamwoord kan zijn, staan in de Alfiyya, die ik zelf in de OpenITI-tekst heb gelezen. An-Naḥḥās noemt bij 2:21 alladhī een naʿt van rabbakum, bij 1:7 de ṣila en het terugwijzende hā en mīm, bij 4:15 dat wa-llātī alleen vrouwen kan zijn, bij 65:4 de rafʿ van al-lāʾī en bij 8:41 dat mā de betekenis van alladhī heeft. "+KQ,
  open="Dat alladhāni bij rafʿ en alladhayni bij naṣb en jarr staat, zie je aan 4:16 en 41:29; de Alfiyya noemt het kort. Dat alladhī mabnī is, zegt an-Naḥḥās alleen bij alladhīna (1:7). De les gebruikt alleen de lezing van Ḥafṣ. De uitleg waarom het zo is, is didactisch.")
