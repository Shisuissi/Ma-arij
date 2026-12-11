/* Maʿārij: inhoudslaag. Hier staat wat de leerroute is, los van hoe het eruit ziet.
   Elke versie van de app (lezers, kinderen, niet-lezers) leest hieruit.
   - phases: de fases en lessen, in leerroute-volgorde.
   - concepts: elk begrip met de les waar het wordt uitgelegd. Een les mag een begrip pas gebruiken vanaf die les.
   - lessonMeta: afwijkingen per les (bewuste vooruitverwijzingen).
   - letterRows: de 28 letters. Per rij: [sleutel, letter, naam, naam met klinkers (voor de computerstem), letter met fatḥa (voor de computerstem), vorm in gewone woorden, verbindt met de volgende letter (1) of niet (0), klank in gewone woorden].
   - makhraj: de zeventien plekken in mond en keel (map), korte notities per letter voor de letterkaarten (letterNotes), het gebied per plek (areaOfPoint) en de plaats van de stippen en ballonnen in de tekening (dots, callouts).
   Alle teksten zijn een concept en moeten door een docent worden nagekeken. */
(function(){
"use strict";
var CORE={version:1,
  versions:{lezer:"Hoofdversie voor wie kan lezen",kind:"Voor kinderen (nog niet gebouwd)",nietlezer:"Voor mensen die niet kunnen lezen, eerst luisteren (nog niet gebouwd)"},
  concepts:[
    /* id; nl: naam in de les; re: zoekpatroon voor de volgordecontrole; intro: les waar het begrip wordt uitgelegd; def: korte uitleg in gewone woorden */
    {id:"makhraj",nl:"makhraj (plek van een klank)",re:"makhraj|makhārij",intro:"l1",def:"De vaste plek in mond of keel waar een letter ontstaat. De volledige kaart komt in de makhraj-les."},
    {id:"jawf",nl:"jawf (de holte)",re:"jawf",intro:"l1",def:"De holte van mond en keel waar de lange klinkers ontstaan, zonder vast punt."},
    {id:"fatha",nl:"fatḥa",re:"fatḥa",intro:"l3",def:"Het kleine streepje boven een letter dat een korte a geeft."},
    {id:"kasra",nl:"kasra",re:"kasra",intro:"l3",def:"Het kleine streepje onder een letter dat een korte i geeft."},
    {id:"damma",nl:"ḍamma",re:"ḍamma",intro:"l3",def:"Het kleine krulletje boven een letter dat een korte oe geeft."},
    {id:"sukun",nl:"sukūn",re:"sukūn",intro:"l3",def:"Het kleine cirkeltje boven een letter: de letter krijgt geen klinker."},
    {id:"tanwin",nl:"tanwīn",re:"tanwīn",intro:"l5",def:"De eindklank -an, -in of -un aan het eind van een woord."},
    {id:"shadda",nl:"shadda",re:"shadda",intro:"l6",def:"Het teken dat een letter dubbel laat klinken."},
    {id:"hamza",nl:"hamza",re:"hamza",intro:"l7",def:"De keelstop, geschreven als ء, met of zonder drager."},
    {id:"hamzat_wasl",nl:"hamzat al-waṣl",re:"hamzat al-waṣl",intro:"l8",def:"De alif die alleen klinkt aan het begin van een zin."},
    {id:"mushaf",nl:"mushaf",re:"mushaf",intro:"l9",def:"De geschreven Koran, met zijn kleine tekens."},
    {id:"ghunna",nl:"ghunna (neusklank)",re:"ghunna",intro:"makhraj",def:"De klank die door de neus gaat, bij nūn en mīm."},
    {id:"khayshum",nl:"khayshūm (neusholte)",re:"khayshūm",intro:"makhraj",def:"De neusholte: het enige punt waar geen letter vandaan komt."},
    {id:"sifat",nl:"ṣifāt (eigenschappen)",re:"ṣifāt|ṣifa\\b|shidda|jahr",intro:"t16",def:"Hoe een klank wordt gemaakt: sterk of zacht, dik of dun, met of zonder neusklank."},
    {id:"izhar",nl:"iẓhār",re:"iẓhār",intro:"nun",def:"De nūn of mīm helder uitspreken."},
    {id:"idgham",nl:"idghām",re:"idghām",intro:"nun",def:"Twee letters samensmelten."},
    {id:"ikhfa",nl:"ikhfā'",re:"ikhfā",intro:"nun",def:"De nūn of mīm verbergen, met neusklank."},
    {id:"iqlab",nl:"iqlāb",re:"iqlāb",intro:"nun",def:"De nūn omzetten in een mīm voor de bā'."},
    {id:"qalqalah",nl:"qalqalah",re:"qalqalah",intro:"t5",def:"De echo bij vijf letters met sukūn."},
    {id:"tafkhim",nl:"tafkhīm en tarqīq (dik en dun)",re:"tafkhīm|tarqīq|isti.lā",intro:"t6",def:"Een dikke of dunne klank."},
    {id:"madd",nl:"madd (rekken)",re:"madd\\b",intro:"t9",def:"Een klinker rekken."},
    {id:"waqf",nl:"waqf (stoppen)",re:"waqf",intro:"t13",def:"Stoppen tijdens het reciteren."},
    {id:"ism",nl:"ism (naamwoord)",re:"\\bism\\b",intro:"w1",def:"Een naamwoord: noemt een persoon, plaats, ding, idee of eigenschap."},
    {id:"fiil",nl:"fiʿl (werkwoord)",re:"\\bfiʿl\\b",intro:"w1",def:"Een werkwoord: noemt een handeling of gebeurtenis."},
    {id:"harf",nl:"ḥarf (kleinwoord)",re:"\\bḥarf\\b",intro:"w1",def:"Een kleinwoord: krijgt pas betekenis in de zin."},
    {id:"mufrad",nl:"mufrad (enkelvoud)",re:"mufrad",intro:"w2",def:"Een ding: het enkelvoud."},
    {id:"muthanna",nl:"muthannā (dualis)",re:"muthann",intro:"w2",def:"Precies twee dingen: de dualis."},
    {id:"jam",nl:"jamʿ (meervoud)",re:"jamʿ",intro:"w2",def:"Meer dan twee dingen: het meervoud."},
    {id:"mudhakkar",nl:"mudhakkar (mannelijk)",re:"mudhakkar",intro:"w2",def:"Mannelijk."},
    {id:"muannath",nl:"muʾannath (vrouwelijk)",re:"muʾannath",intro:"w2",def:"Vrouwelijk."},
    {id:"taksir",nl:"jamʿ taksīr (gebroken meervoud)",re:"taksīr",intro:"w3",def:"Een meervoud waarbij het woord zelf verandert."}
  ]
,
  lessonMeta:{
    /* forward: begrippen die een les bewust alvast noemt, met de uitleg dat ze later komen. Alles wat hier niet staat en toch eerder wordt gebruikt, telt als volgordefout. */
    makhraj:{forward:["ikhfa","iqlab","idgham","sifat"]},
    t16:{forward:["tafkhim","qalqalah"]},
    l1d:{forward:["tafkhim"]},l1e:{forward:["tafkhim"]},l1f:{forward:["tafkhim"]}
  }
,
  letterRows:[
    ["alif","ا","Alif","أَلِف","آ","geen punt, een rechte streep",0,"Een lange klinker en geen medeklinker: de aa in 'baas'. Ze rekt een korte \"a\"-klank uit, zoals in باب. Aan het begin van een woord helpt ze een klinker. Dat leer je in een latere les."],
    ["ba","ب","Bā'","بَاء","بَ","één punt onder",1,"Zoals de b in 'bal'. Je lippen komen even tegen elkaar."],
    ["ta","ت","Tā'","تَاء","تَ","twee punten boven",1,"Lijkt op de t in 'tafel', maar met je tongpunt tegen je boventanden en zonder extra ademstoot."],
    ["tha","ث","Thā'","ثَاء","ثَ","drie punten boven",1,"Geen Nederlandse klank. Zet je tongpunt licht tegen of tussen je tanden en blaas er lucht langs, zoals de th in het Engelse 'think'."],
    ["nun","ن","Nūn","نُون","نَ","één punt boven",1,"Zoals de n in 'nu'. De tongpunt raakt het tandvlees achter je boventanden."],
    ["ya","ي","Yā'","يَاء","يَ","twee punten onder",1,"Als medeklinker zoals de j in 'jas'. Als lange klinker is ze een rekkende 'ie' (ī), zoals in نبي."],
    ["jim","ج","Jīm","جِيم","جَ","één punt onder de haak",1,"Zoals de j in het Engelse 'jam', ongeveer een dj. Het midden van je tong raakt het gehemelte."],
    ["ha","ح","Ḥā'","حَاء","حَ","geen punt",1,"Geen Nederlandse klank. Een ruwe, gefluisterde h uit het midden van je keel, alsof je een bril laat beslaan met een vernauwde keel. Oefen dit met je docent."],
    ["kha","خ","Khā'","خَاء","خَ","één punt boven de haak",1,"Lijkt op de ch in 'toch'. De klank ontstaat achter in de mond, zonder stem, met lucht die langs een vernauwing schuurt."],
    ["dal","د","Dāl","دَال","دَ","geen punt",0,"Zoals de d in 'dag', met de tongpunt tegen je boventanden."],
    ["dhal","ذ","Dhāl","ذَال","ذَ","één punt boven",0,"Geen Nederlandse klank. Zoals de th in het Engelse 'this': tongpunt licht tussen of tegen je tanden, mét stem."],
    ["ra","ر","Rā'","رَاء","رَ","geen punt",0,"Een gerolde r: de tongpunt tikt snel tegen het gehemelte. Niet de keel-r van het Nederlands."],
    ["zay","ز","Zāy","زَاي","زَ","één punt boven",0,"Zoals de z in 'zon'."],
    ["waw","و","Wāw","وَاو","وَ","geen punt, een lus met een staart",0,"Als medeklinker zoals de w in het Engelse 'water', met ronde lippen. Als lange klinker is ze een rekkende 'oe' (ū), zoals in نور."],
    ["sin","س","Sīn","سِين","سَ","geen punt, drie tanden",1,"Zoals de s in 'sap'."],
    ["shin","ش","Shīn","شِين","شَ","drie punten boven, drie tanden",1,"Zoals de sj in 'sjaal'."],
    ["sad","ص","Ṣād","صَاد","صَ","geen punt, een lus",1,"Een zware, 'dikke' s. De tong gaat omhoog naar het gehemelte en de klank wordt vol en donker. Oefen dit met je docent."],
    ["dad","ض","Ḍād","ضَاد","ضَ","één punt boven, een lus",1,"Een zware, 'dikke' d. Deze klank bestaat vrijwel alleen in het Arabisch. Oefen dit met je docent."],
    ["ta2","ط","Ṭā'","طَاء","طَ","geen punt, een lus met een staaf",1,"Een zware, 'dikke' t. De tong gaat omhoog, zoals bij de ص."],
    ["za2","ظ","Ẓā'","ظَاء","ظَ","één punt boven, een lus met een staaf",1,"Een zware, 'dikke' variant van de ذ: tongpunt tussen de tanden, tong omhoog, mét stem."],
    ["ayn","ع","ʿAyn","عَيْن","عَ","geen punt",1,"Geen Nederlandse klank. Een klank met stem uit het midden van je keel, waarbij de keel samenknijpt. Oefen dit met je docent."],
    ["ghayn","غ","Ghayn","غَيْن","غَ","één punt boven",1,"Lijkt op een gorgelende, stemhebbende g, zoals de zachte g in 'goed' of de Franse r. Achterin de mond."],
    ["fa","ف","Fā'","فَاء","فَ","één punt boven de lus",1,"Zoals de f in 'fiets'."],
    ["qaf","ق","Qāf","قَاف","قَ","twee punten boven de lus",1,"Een k, maar veel dieper achterin de mond, bij het zachte gehemelte. Niet hetzelfde als de ك. Oefen dit met je docent."],
    ["kaf","ك","Kāf","كَاف","كَ","geen punt, met een klein haakje",1,"Zoals de k in 'kat'."],
    ["lam","ل","Lām","لَام","لَ","geen punt, een hoge staaf",1,"Zoals de l in 'lamp'. In het woord Allāh wordt ze dik, maar dat komt in de tajweedlessen."],
    ["mim","م","Mīm","مِيم","مَ","geen punt, een kleine lus",1,"Zoals de m in 'maan'."],
    ["ha2","ه","Hā'","هَاء","هَ","geen punt",1,"Zoals de h in 'hoed', licht uitgeblazen. Niet de ruwe ح."]
  ],
  makhraj:{
    map:{
      pts:[
        {n:"Al-jawf: de holte van mond en keel",w:"Geen vast punt. De klank wordt nergens tegengehouden en loopt door zolang je adem duurt.",L:["ا"]},
        {n:"Diepste deel van de keel",w:"Helemaal achter in de keel, het verst van je mond.",L:["ء","ه"]},
        {n:"Midden van de keel",w:"Het middelste deel van de keel.",L:["ع","ح"]},
        {n:"Keel bij de mond",w:"Het deel van de keel dat het dichtst bij de mond ligt.",L:["غ","خ"]},
        {n:"Achterste deel van de tong",w:"Het achterste deel van de tong raakt het zachte gehemelte erboven.",L:["ق"]},
        {n:"Tong, iets verder naar voren",w:"Een stukje voor de ق raakt de tong het gehemelte erboven.",L:["ك"]},
        {n:"Midden van de tong",w:"Het midden van de tong raakt het gehemelte erboven.",L:["ج","ش","ي"]},
        {n:"Zijkant van de tong",w:"Een zijkant van de tong raakt de bovenste kiezen.",L:["ض"]},
        {n:"Rand van de tong, naar voren",w:"De rand van de tong, vlak achter de punt, raakt het tandvlees boven.",L:["ل"]},
        {n:"Punt van de tong",w:"De punt van de tong raakt het tandvlees van de bovenste voortanden.",L:["ن"]},
        {n:"Punt van de tong, iets verder naar binnen",w:"Ook de tongpunt, maar iets verder naar binnen dan bij de ن.",L:["ر"]},
        {n:"Tongpunt en wortel van de boventanden",w:"De punt van de tong raakt de wortels van de bovenste voortanden.",L:["ط","د","ت"]},
        {n:"Tongpunt en rand van de boventanden",w:"De punt van de tong raakt de randen van de bovenste voortanden.",L:["ظ","ذ","ث"]},
        {n:"Tongpunt bij de ondertanden",w:"De punt van de tong ligt vlak bij de onderste voortanden.",L:["ص","س","ز"]},
        {n:"Onderlip en boventanden",w:"De binnenkant van de onderlip raakt de randen van de bovenste voortanden.",L:["ف"]},
        {n:"De twee lippen",w:"Beide lippen. Bij ب en م sluit je ze, bij و ronden je ze zonder te sluiten.",L:["ب","م","و"]},
        {n:"Al-khayshūm: de neusholte",w:"Hier komt geen letter vandaan, maar de ghunna: de neusklank van nūn en mīm.",L:["نّ"]}
      ],
      x:{
        "ا":"Hier is de ا altijd een lange klinker, na een fatḥa. De و en ي zijn alleen jawf-letters als lange klinker, na een ḍamma of kasra.",
        "ي":"Als medeklinker komt de ي uit het midden van de tong. Als lange klinker, na een kasra, hoort ze bij het jawf.",
        "و":"Als medeklinker komt de و uit de lippen. Als lange klinker, na een ḍamma, hoort ze bij het jawf.",
        "ق":"De ق voelt diep achterin, maar komt van de tong en niet uit de keel.",
        "غ":"De غ lijkt op een tongletter, maar hoort bij de keel. Ze ligt het dichtst bij de mond.",
        "خ":"De خ lijkt op een tongletter, maar hoort bij de keel. Ze ligt het dichtst bij de mond.",
        "ء":"De hamza is een medeklinker uit de diepste keel. Ze is niet dezelfde letter als de ا.",
        "ر":"De ر ligt vlak bij de ل en ن. Sommige geleerden tellen die drie als één punt.",
        "ط":"Deze drie delen een punt en verschillen in ṣifāt, zoals de dikte van de klank.",
        "د":"Deze drie delen een punt en verschillen in ṣifāt, zoals de dikte van de klank.",
        "ت":"Deze drie delen een punt en verschillen in ṣifāt, zoals de dikte van de klank."
      },
      groups:[
        {cls:"r-jw",t:"Jawf",sub:"holte · 1 punt",tiles:[["ا",0]]},
        {cls:"r-hq",t:"Ḥalq",sub:"keel · 3 punten",tiles:[["ء",1],["ه",1],["ع",2],["ح",2],["غ",3],["خ",3]]},
        {cls:"r-ls",t:"Lisān",sub:"tong · 10 punten",tiles:[["ق",4],["ك",5],["ج",6],["ش",6],["ي",6],["ض",7],["ل",8],["ن",9],["ر",10],["ط",11],["د",11],["ت",11],["ظ",12],["ذ",12],["ث",12],["ص",13],["س",13],["ز",13]]},
        {cls:"r-sf",t:"Shafatān",sub:"lippen · 2 punten",tiles:[["ف",14],["ب",15],["م",15],["و",15]]},
        {cls:"r-kh",t:"Khayshūm",sub:"neusholte · 1 punt",tiles:[["نّ",16]]}
      ]
    },
    letterNotes:{
    "ا":"De ا is een lange klinker. De klank loopt door zonder dat iets hem tegenhoudt.",
    "ي":"Als medeklinker (y) komt de ي uit het midden van de tong. Als lange klinker (ie) hoort ze bij de holte van mond en keel.",
    "و":"Als medeklinker (w) komt de و uit de lippen. Als lange klinker (oe) hoort ze bij de holte van mond en keel.",
    "ق":"De ق voelt diep achterin, maar komt van de tong en niet uit de keel.",
    "غ":"De غ lijkt op een tongletter, maar hoort bij de keel. Ze ligt het dichtst bij de mond.",
    "خ":"De خ lijkt op een tongletter, maar hoort bij de keel. Ze ligt het dichtst bij de mond.",
    "ر":"De ر ligt vlak bij de ل en ن.",
    "ط":"Deze drie delen een plek en verschillen in hoe de klank wordt gemaakt, zoals de dikte.",
    "د":"Deze drie delen een plek en verschillen in hoe de klank wordt gemaakt, zoals de dikte.",
    "ت":"Deze drie delen een plek en verschillen in hoe de klank wordt gemaakt, zoals de dikte."
  },
    areaOfPoint:["Holte","Keel","Keel","Keel","Tong","Tong","Tong","Tong","Tong","Tong","Tong","Tong","Tong","Tong","Lippen","Lippen","Neus"],
    dots:[null,[221,250],[221,220],[221,190],[174,125],[154,121],[136,119],[118,123],[104,127],[92,133],[80,139],[68,143],[66,158],[72,181],[64,162],null,[150,106]],
    callouts:[[292,170],[292,250],[292,220],[292,190],[196,66],[176,66],[156,66],[136,66],[116,66],[96,66],[-14,120],[-16,143],[-16,200],[-16,176],[-16,161],[-16,161],[150,62]]
  },
  phases:[
    {id:"p1",ar:"١",t:"Arabisch leren lezen",out:"Je leest Arabische woorden met klinkers, letter voor letter, ook in de schrift van de mushaf.",islam:"Hoe de Koran tot ons kwam: het begin van de openbaring.",testout:true,
     ls:[
      {id:"l1",t:"Alif en de bā-familie",s:"Alif en de letters bā, tā, thā, nūn en yā': dezelfde basisvorm, andere puntjes.",built:true,min:20,hash:"#/les/l1",kw:"alif ba ta tha nun ya letters alfabet puntjes vormen uitspraak"},
      {id:"l1b",t:"De jīm-familie",s:"Jīm, ḥā' en khā': één vorm met een haak, uit elkaar te houden door de punt.",built:true,min:15,hash:"#/les/l1b",kw:"jim ha kha haak puntjes jiem hhaa"},
      {id:"l1c",t:"Letters die niet aan de volgende vastzitten",s:"Dāl, dhāl, rā', zāy en wāw: ze verbinden alleen met de letter ervoor, net als alif.",built:true,min:15,hash:"#/les/l1c",kw:"dal dhal ra zay waw niet verbinden vastzitten"},
      {id:"l1d",t:"Sīn, shīn, ṣād en ḍād",s:"Twee families met een tandenrij of een lus, en wat hun puntjes veranderen.",built:true,min:20,hash:"#/les/l1d",kw:"sin shin sad dad zware letters"},
      {id:"l1e",t:"Ṭā, ẓā, ʿayn en ghayn",s:"De hoge ṭā en ẓā, en de ʿayn en ghayn met hun open kop.",built:true,min:20,hash:"#/les/l1e",kw:"ta za ayn ghayn zware letters keel"},
      {id:"l1f",t:"Fā, qāf, kāf, lām, mīm en hā'",s:"De laatste zes letters en hoe ze veranderen aan het begin, midden en eind van een woord.",built:true,min:20,hash:"#/les/l1f",kw:"fa qaf kaf lam mim ha letters"},
      {id:"l2",t:"Letters die op elkaar lijken",s:"Afsluiter van de letters: puntjes en families, en hoe je letters uit elkaar houdt die op elkaar lijken.",built:true,min:20,hash:"#/les/l2",kw:"letters lijken puntjes families lam alif"},
      {id:"l3",t:"Korte klinkers en de stille letter",s:"Fatḥa, kasra, ḍamma en de letter zonder klinker.",built:true,min:25,hash:"#/les/l3",kw:"fatha kasra damma sukun korte klinkers harakat"},
      {id:"l4",t:"Lange klinkers: de klank rekken",s:"Alif, wāw en yā' als lange klinker.",built:true,min:20,hash:"#/les/l4",kw:"lange klinkers alif waw ya rekken ay aw"},
      {id:"l5",t:"Tanwīn: de eindklank -an, -in, -un",s:"De eindklanken -an, -in en -un.",built:true,min:20,hash:"#/les/l5",kw:"tanwin noenatie eindklank an in un"},
      {id:"l6",t:"Shadda: een letter die dubbel klinkt",s:"Verdubbeling van een letter.",built:true,min:20,hash:"#/les/l6",kw:"shadda tashdid dubbele letter"},
      {id:"l7",t:"Hamza en andere lastige tekens",s:"De dragers van de hamza en twee eindletters die je vaak verkeerd leest.",built:true,min:25,hash:"#/les/l7",kw:"hamza alif waw ya ta marbuta alif maqsura golfje"},
      {id:"l8",t:"Het lidwoord: zon en maan",s:"Zonne- en maanletters, en hamzat al-waṣl bij het lezen.",built:true,min:25,hash:"#/les/l8",kw:"lidwoord zon maan zonneletters maanletters hamzat wasl"},
      {id:"l9",t:"Lezen in de mushaf: de kleine tekens",s:"Kleine tekens, stille letters, losse letters (muqaṭṭaʿāt), hizb- en sajdatekens.",built:true,min:25,hash:"#/les/l9",kw:"mushaf kleine tekens dagger alif muqattaat hizb sajda"}
     ]},
    {id:"p2",ar:"٢",t:"Reciteren met tajweed",out:"Je past de tajweedregels toe zonder kleurcodes.",islam:"Mekka: de eerste jaren van de boodschap.",
     ls:[
      {id:"makhraj",t:"Waar klanken vandaan komen",s:"De plekken in mond en keel. Hierop bouwen alle regels hierna.",built:true,min:25,hash:"#/les/makhraj",kw:"makhraj makharij plek articulatie keel tong lippen jawf halq lisan shafatan khayshum"},
      {id:"t16",t:"Hoe een klank klinkt: de ṣifāt",s:"Wat een letter naast haar plek bepaalt: sterk of zacht, dik of dun, met of zonder neusklank.",built:true,min:25,hash:"#/les/t16",kw:"sifat eigenschappen hams jahr shidda rakhawa bayniyyah"},
      {id:"nun",t:"De nūn zonder klinker: vier regels",s:"Vier regels, en waarom de volgende letter alles bepaalt.",built:true,min:25,hash:"#/les/nun",kw:"izhar idgham iqlab ikhfa ghunna tanwin noen"},
      {id:"t3",t:"De mīm zonder klinker: drie regels",s:"Drie regels met dezelfde afstandslogica.",built:true,min:20,hash:"#/les/t3",kw:"mim ikhfa shafawi idgham izhar"},
      {id:"t4",t:"Ghunna: de neusklank",s:"De neusklank en wanneer die het sterkst is.",built:true,min:15,hash:"#/les/t4",kw:"ghunna neusklank shadda khayshum"},
      {id:"t5",t:"Qalqalah: de echo",s:"De echo bij vijf letters, en waarom die er is.",built:true,min:20,hash:"#/les/t5",kw:"qalqalah echo qutb jad"},
      {id:"t6",t:"Dikke en dunne letters",s:"Tafkhīm en tarqīq, en waarom ze elkaar afwisselen.",built:true,min:25,hash:"#/les/t6",kw:"tafkhim tarqiq dik dun istila istifal itbaq heavy light letters"},
      {id:"t7",t:"De rā': dik of dun?",s:"Wanneer de rā' dik en wanneer dun klinkt.",built:true,min:25,hash:"#/les/t7",kw:"ra tafkhim tarqiq rā dik dun"},
      {id:"t8",t:"Allāh uitspreken: de lām",s:"Dik of dun, afhankelijk van de klinker ervoor.",built:true,min:20,hash:"#/les/t8",kw:"lam allah jalala dik dun"},
      {id:"t9",t:"Madd: de klank rekken",s:"Aṣlī, badal en ʿiwaḍ: het rekken van klinkers en waarom het nodig is.",built:true,min:25,hash:"#/les/t9",kw:"madd mad rekken asli badal iwad tellen"},
      {id:"t10",t:"Madd: als woorden elkaar raken",s:"Muttaṣil, munfaṣil en ṣila.",built:true,min:25,hash:"#/les/t10",kw:"madd muttasil munfasil sila hamza hu"},
      {id:"t11",t:"Madd: bij stoppen en zachte klinkers",s:"De madd bij stoppen, bij zachte klinkers en bij een vaste sukūn.",built:true,min:25,hash:"#/les/t11",kw:"madd arid lin lazim stoppen zachte klinkers"},
      {id:"t12",t:"Als gelijke letters elkaar ontmoeten",s:"Mithlayn, mutajānisayn en mutaqāribayn: gelijke en verwante letters.",built:true,min:25,hash:"#/les/t12",kw:"mithlayn mutajanisayn mutaqaribayn idgham gelijke letters"},
      {id:"t13",t:"Stoppen en beginnen: waqf en ibtidā'",s:"Soorten stoppen en beginnen, en waar je mag stoppen.",built:true,min:25,hash:"#/les/t13",kw:"waqf ibtida stoppen beginnen tamm kafi hasan qabih"},
      {id:"t18",t:"Stoppen op het eind van een woord",s:"Wat er met de laatste letter gebeurt: sukūn, alif, hā' en shadda.",built:true,min:25,hash:"#/les/t18",kw:"stoppen eind woord sukun alif ta marbuta shadda waqf"},
      {id:"t19",t:"Beginnen met een verbindings-hamza",s:"De hamzat al-waṣl: welke klinker je geeft en wat er bij doorlezen gebeurt.",built:true,min:20,hash:"#/les/t19",kw:"hamzat wasl hamza beginnen lidwoord werkwoord"},
      {id:"t14",t:"De stoptekens begrijpen",s:"Wat elk teken zegt over stoppen of doorlezen.",built:true,min:20,hash:"#/les/t14",kw:"stoptekens stopteken lazim la jim sla qla"},
      {id:"t15",t:"Een recitatie openen en verbinden",s:"Hoe je een recitatie opent en van de ene soera naar de andere gaat.",built:true,min:25,hash:"#/les/t15",kw:"istiadha basmala soera verbinden anfal tawba openen"},
      {id:"t17",t:"Veelgemaakte fouten voorkomen",s:"Laḥn jalī en laḥn khafī: de duidelijke en verborgen fouten.",built:true,min:25,hash:"#/les/t17",kw:"lahn jali khafi fouten fout"}
     ]},
    {id:"p3",ar:"٣",t:"Woorden en zinnen begrijpen",out:"Je herkent woordsoorten, naamvallen en eenvoudige zinnen zonder werkwoord.",islam:"Mekka: geduld en tegenstand.",
     ls:[
      {id:"w1",t:"Drie soorten woorden",s:"Ism, fiʿl en ḥarf: naamwoord, werkwoord en kleinwoord.",built:true,min:25,hash:"#/les/w1",kw:"ism fiil harf naamwoord werkwoord partikel kleinwoord woordsoorten tanwin lidwoord qad sawfa"},
      {id:"w2",t:"Een, twee of meer: getal en geslacht",s:"Enkelvoud, dualis, regelmatig meervoud en het geslacht van een woord.",built:true,min:25,hash:"#/les/w2",kw:"getal geslacht mufrad muthanna dualis meervoud jam mannelijk vrouwelijk mudhakkar muannath ta marbuta"},
      {id:"w3",t:"Meervouden die van vorm veranderen",s:"Het gebroken meervoud: het woord zelf verandert.",built:true,min:25,hash:"#/les/w3",kw:"gebroken meervoud jam taksir kutub jibal awtad regelmatig meervoud stamletters"},
      {id:"w4",t:"Naamvallen: hoe een woord eindigt",s:"Rafʿ, naṣb en jarr, en de uitgangen die erbij horen."},
      {id:"w5",t:"Ik, jij, hij: losse voornaamwoorden",s:"Ik, jij, hij, zij, wij."},
      {id:"w6",t:"Voornaamwoorden die aan woorden plakken",s:"De achtervoegsels die aan woorden vastzitten."},
      {id:"w7",t:"Dit en dat",s:"Dit en dat, bij enkelvoud en meervoud."},
      {id:"w8",t:"De zin zonder werkwoord",s:"Mubtadaʾ en khabar: onderwerp en gezegde zonder werkwoord."},
      {id:"w9",t:"Voorzetsels",s:"De meest gebruikte voorzetsels en hun werking."},
      {id:"w10",t:"Van wie is het? Het bezit",s:"Iḍāfa: twee woorden die samen 'van' betekenen."},
      {id:"w11",t:"Bijvoeglijke naamwoorden",s:"Naʿt en overeenkomst met het woord waar het bij hoort."},
      {id:"w12",t:"Degene die: betrekkelijke voornaamwoorden",s:"Alladhī en haar vormen."}
     ]},
    {id:"p4",ar:"٤",t:"Werkwoorden en hun wortels",out:"Je ziet in een werkwoord de wortel, de tijd en de vorm.",islam:"De hijra naar Medina.",
     ls:[
      {id:"v1",t:"Drie letters, een hele woordfamilie",s:"Hoe drie letters een hele woordfamilie vormen."},
      {id:"v2",t:"Wat er gebeurd is: het verleden",s:"De verleden tijd."},
      {id:"v3",t:"Ik deed, jij deed: het verleden vervoegen",s:"Ik, jij, hij, zij, wij en de rest."},
      {id:"v4",t:"Wat gebeurt en zal gebeuren",s:"Heden en toekomst."},
      {id:"v5",t:"De wijzen van het werkwoord",s:"Marfūʿ, manṣūb en majzūm."},
      {id:"v6",t:"Doe dit, doe dat niet",s:"De gebiedende wijs en de verbiedende vorm."},
      {id:"v7",t:"Wie doet wat: de werkwoordszin",s:"Fāʿil en mafʿūl bihi: wie doet wat."},
      {id:"v8",t:"Als het onderwerp iets ondergaat",s:"Als het onderwerp iets ondergaat."},
      {id:"v9",t:"Werkwoorden met zwakke letters",s:"Wat er gebeurt als een wortel een wāw, yā' of hamza bevat."},
      {id:"v10",t:"Een wortel, tien vormen: I tot V",s:"Wat elke vorm aan de betekenis verandert."},
      {id:"v11",t:"Een wortel, tien vormen: VI tot X",s:"De overige vormen."},
      {id:"v12",t:"Het maṣdar: de werking zelf",s:"Het maṣdar."},
      {id:"v13",t:"Deelwoorden en plaatsnamen",s:"Actief en passief deelwoord, plaats- en werktuignamen."}
     ]},
    {id:"p5",ar:"٥",t:"Hoe de Koran zijn zinnen bouwt",out:"Je herkent de zinspatronen die in de Koran steeds terugkomen.",islam:"Medina: de gemeenschap ontstaat.",
     ls:[
      {id:"z1",t:"Was en werd: kāna",s:"Zinnen over 'was' en 'werd'."},
      {id:"z2",t:"Nadruk met inna",s:"Nadruk en bevestiging aan het begin van een zin."},
      {id:"z4",t:"Nee zeggen en vragen",s:"Mā, lā, lam, lan, laysa, hal en a-."},
      {id:"z9",t:"Behalve: uitzonderingen",s:"Istithnāʾ: illā en haar vervolg."},
      {id:"z3",t:"Lā ilāha illā Allāh: de algehele ontkenning",s:"De algehele ontkenning, zoals in lā ilāha illā Allāh."},
      {id:"z5",t:"Als dit, dan dat: voorwaarden",s:"In, idhā, law en lawlā."},
      {id:"z6",t:"Aanspreken en zweren",s:"Yā ayyuhā en de woorden voor zweren."},
      {id:"z7",t:"Hoe en in welke zin: ḥāl en tamyīz",s:"Hoe iets gebeurt en wat nader bepaald wordt."},
      {id:"z8",t:"Doel, tijd, plaats en nadruk",s:"Doel, tijd, plaats en nadruk bij het werkwoord."},
      {id:"z10",t:"Tellen in het Arabisch",s:"Hoe getallen en het getelde woord samengaan."},
      {id:"z11",t:"Nadruk leggen",s:"Tawkīd en de lām en nūn van nadruk."},
      {id:"z12",t:"Woorden aan elkaar rijgen",s:"ʿAṭf en badal."},
      {id:"z13",t:"Groter en mooier: de vergrotende trap",s:"Afʿal en mamnūʿ min aṣ-ṣarf."}
     ]},
    {id:"p6",ar:"٦",t:"Korte soera's lezen en begrijpen",out:"Je leest korte soera's met tajweed en begrijpt wat je leest.",islam:"Medina: de jaren daarna.",
     note:"De volgorde van de soera's is nog een voorstel en wordt vastgesteld na onderzoek.",
     ls:[
      {id:"s1",t:"Tafsir gebruiken: hoe lees je een uitleg?",s:"Context, aanleiding en welke overleveringen je wel en niet gebruikt."},
      {id:"s2",t:"Mekka of Medina?",s:"Wat het verschil zegt over de inhoud van een soera."},
      {id:"s3",t:"Al-Fātiḥa: de opening",s:"Lezen met tajweed, woord voor woord en zinsbouw."},
      {id:"s4",t:"Al-ʿAlaq: het eerste 'Lees!'",s:"Tajweed en taal samen."},
      {id:"s5",t:"Al-ʿAṣr: de tijd",s:"Tajweed en taal samen."},
      {id:"s6",t:"Al-Kawthar: de overvloed",s:"Tajweed en taal samen."},
      {id:"s7",t:"Al-Ikhlāṣ: één en enig",s:"Tajweed en taal samen."},
      {id:"s8",t:"Al-Falaq: de dageraad",s:"Tajweed en taal samen."},
      {id:"s9",t:"An-Nās: de mensen",s:"Tajweed en taal samen."},
      {id:"s10",t:"Al-Fīl: de olifant",s:"Tajweed en taal samen."},
      {id:"s11",t:"Quraysh: de stam",s:"Tajweed en taal samen."},
      {id:"s12",t:"Al-Kāfirūn: de ongelovigen",s:"Tajweed en taal samen."}
     ]},
    {id:"p7",ar:"٧",t:"Een khutba volgen in het Arabisch",out:"Je volgt een khutba in het Arabisch.",islam:"De laatste jaren en de afscheidspreek.",
     ls:[
      {id:"k1",t:"Hoe een khutba is opgebouwd",s:"Welke onderdelen je steeds terugziet."},
      {id:"k2",t:"Hoe een khutba begint: lof en getuigenis",s:"De vaste formules waarmee een khutba begint."},
      {id:"k3",t:"Zegenbeden en de oproep tot taqwā",s:"Zegenbeden en de oproep om God te vrezen."},
      {id:"k4",t:"Koranverzen in de khutba",s:"Hoe verzen worden aangehaald en uitgelegd."},
      {id:"k5",t:"Hadith in de khutba",s:"Hoe een hadith wordt aangehaald. Alleen sahih."},
      {id:"k6",t:"Smeekbeden voor de gemeenschap",s:"De smeekbeden die je vaak hoort en wat ze betekenen."},
      {id:"k7",t:"Klassiek Arabisch in een khutba",s:"Woorden en zinsvormen die je in een khutba verwacht."},
      {id:"k8",t:"Een hele khutba volgen",s:"Alles samen: luisteren, lezen en begrijpen."}
     ]}
  ]
};
window.CORE=CORE;
})();
