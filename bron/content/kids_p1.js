/* kindertekst voor onderwerp 1 (Arabisch leren lezen). Wordt door tools/kids_inbouw.py in index.html gezet.
   Alleen de herschreven velden staan hier. Alles wat niet is herschreven blijft de gewone tekst.
   Niveau: kinderen van 8 tot en met 12 jaar. Korte zinnen, uitleg van moeilijke woorden, het waarom blijft staan.
   Alle teksten zijn een concept en moeten door een docent worden nagekeken. */
var KMKSUM='<div class="mk-sum"><ol><li><strong>Klank.</strong> Dat is wat je hoort als je een letter zegt. De b klinkt zoals in "bal".</li><li><strong>Klinker.</strong> Een klank waarbij je mond open blijft en de lucht vrij stroomt, zoals a, i en oe. Je kunt hem zo lang vasthouden als je wilt.</li><li><strong>Medeklinker.</strong> Een klank waarbij je de lucht met je tong, je lippen of je keel even tegenhoudt of vormt, zoals b, t en k. Zonder klinker erbij is hij moeilijk te zeggen.</li><li><strong>Elke letter heeft een plek.</strong> Elke letter komt uit een vaste plek in je mond of keel. Die plek heet de makhraj.</li><li><strong>Vijf gebieden.</strong> De holte van mond en keel (voor de lange klinker <bdi class="arl" lang="ar">ا</bdi>), de keel (6 letters), de tong (18 letters), de lippen (4 letters) en de neus (alleen voor de neusklank).</li><li><strong>Zeventien punten.</strong> Eén in de holte, drie in de keel, tien op de tong, twee bij de lippen en één in de neus.</li><li><strong>Zo vind je de plek.</strong> Zeg eerst een korte "a" en dan de letter, bijvoorbeeld "ab". Voel waar de klank stopt. Daar ligt de makhraj.</li></ol><p class="small">Op elke letterkaart zie je die plek in een tekening van mond en keel. De hele kaart met alle zeventien punten komt later, in de les "Waar klanken vandaan komen".</p></div>';
var KWATCH={watchIntro:"Eerst drie woorden die je overal nodig hebt: klank, klinker en medeklinker. Daarna lees je waar klanken vandaan komen. Bij elke letterkaart verderop zie je die plek in je mond.",watchHTML:KMKSUM};
function kIdea(h,p,letters,more){return '<h2>'+h+'</h2><p class="intro">'+p+'</p>'+letterCards(letters)+more;}

  kidMerge("l1",{
  watchIntro:KWATCH.watchIntro,watchHTML:KWATCH.watchHTML,
    lead:"Zes letters kom je overal tegen. Vijf ervan lijken op elkaar. Alleen de puntjes zijn anders. Van elke letter leer je de naam, de vorm en de klank.",
    goals:["de zes letters ا ب ت ث ن ي herkennen en hun naam zeggen","de letters ب ت ث ن ي uit elkaar houden door de puntjes te tellen","uitleggen waarom de alif nooit aan de volgende letter vastzit"],
    f:"Je docent luistert of je de klank goed zegt. De app kan dat niet horen.",
    idea:`
  <h2>Het idee: één vorm, vijf letters</h2>
  <p class="intro">In het begin en in het midden van een woord lijken <bdi class="arl" lang="ar">ب</bdi>, <bdi class="arl" lang="ar">ت</bdi>, <bdi class="arl" lang="ar">ث</bdi>, <bdi class="arl" lang="ar">ن</bdi> en <bdi class="arl" lang="ar">ي</bdi> op elkaar. Het zijn korte tandjes. Alleen de puntjes zijn anders. Leer van elke letter drie dingen: naam, vorm en klank.</p>
  <div class="chips ar" lang="ar" style="direction:ltr;justify-content:center"><b>بـ</b><b>تـ</b><b>ثـ</b><b>نـ</b><b>يـ</b></div>

  <div class="why" style="margin-top:1.2rem"><h4>Waarom de puntjes zo belangrijk zijn</h4><p>Met andere puntjes is het een andere letter. Dan lees je een ander woord. Kijk de puntjes daarom altijd goed na.</p></div>

  <h3 class="sub-h">De zes letters</h3>
  <p class="intro">Op elke kaart zie je de letter, de plek in je mond waar de klank ontstaat, hoe ze klinkt en de vier vormen: alleen, begin, midden en eind.</p>
  ${letterCards(["alif","ba","ta","tha","nun","ya"])}
  <div class="method">
    <h3>Zo leer je een letter</h3>
    <p>Zeg de naam. Kijk naar de vorm en de puntjes. Zeg dan de klank. Doe die drie dingen achter elkaar. Zeg de klank daarna na met je docent.</p>
    <div class="why"><h4>Waarom alle drie tegelijk</h4><p>Leer je alleen de vorm, dan moet je bij het lezen nog zoeken naar de klank. Leer je vorm en klank samen, dan weet je de klank meteen als je de letter ziet.</p></div>
  </div>
`,
    areas:`
  <h2>Drie regels</h2>
  <p class="intro">Met deze drie regels vind je elke letter van deze les in een woord. Bij elke regel lees je ook waarom.</p>

  <article class="rule" id="a-vormen">
    <div class="rule-head"><div><h3>Vier vormen</h3><p class="gloss">alleen, begin, midden, eind</p></div><span class="ar" lang="ar">أَشْكَال</span></div>
    <div class="rule-body">
      <p>Een letter ziet er anders uit, afhankelijk van wat er links en rechts naast staat. Hieronder zie je de ب in alle vier de vormen.</p>
      <div class="chips ar" lang="ar" style="direction:ltr;justify-content:center"><b>ب</b><b>بـ</b><b>ـبـ</b><b>ـب</b></div>
      <p class="small" style="text-align:center">alleen · begin · midden · eind</p>
      <div class="why"><h4>Waarom verandert de vorm</h4><p>Arabisch schrijf je aan elkaar. Daarom past de letter zich aan, zodat je pen in één beweging naar de volgende letter kan. De klank en de puntjes blijven hetzelfde.</p></div>
    </div>
  </article>

  <article class="rule" id="a-puntjes">
    <div class="rule-head"><div><h3>De puntjes beslissen</h3><p class="gloss">aantal en plek</p></div><span class="ar" lang="ar">نُقَط</span></div>
    <div class="rule-body">
      <p>Zie je een tandje? Kijk dan naar de puntjes. Stel jezelf twee vragen: hoeveel, en boven of onder?</p>
      <ol class="pts">
        <li><span class="ar" lang="ar">ب</span><span>Eén punt onder: bā'</span></li>
        <li><span class="ar" lang="ar">ت</span><span>Twee punten boven: tā'</span></li>
        <li><span class="ar" lang="ar">ث</span><span>Drie punten boven: thā'</span></li>
        <li><span class="ar" lang="ar">ن</span><span>Eén punt boven: nūn</span></li>
        <li><span class="ar" lang="ar">ي</span><span>Twee punten onder: yā'</span></li>
      </ol>
      <div class="why"><h4>Waarom puntjes</h4><p>Het tandje is bij alle vijf hetzelfde. Alleen de puntjes vertellen welke letter het is. Het is dus geen versiering. Eén punt te veel of te weinig maakt er een andere letter van.</p></div>
      <div class="vf"><p class="ar" lang="ar">نبي</p><p class="cap">nabī, profeet · nūn, bā' en yā' staan naast elkaar. Alleen de puntjes zijn anders.</p></div>
      <p class="warn"><strong>Let op:</strong> los en aan het eind van een woord heeft de ي een staart en de ن een diepere bak. Dan zie je het ook aan de vorm. In het midden zie je het alleen aan de puntjes.</p>
    </div>
  </article>

  <article class="rule" id="a-alif">
    <div class="rule-head"><div><h3>De alif raakt de volgende letter niet</h3><p class="gloss">vast aan de letter ervoor, niet aan de letter erna</p></div><span class="ar" lang="ar">أَلِف</span></div>
    <div class="rule-body">
      <p>De alif zit vast aan de letter voor haar, maar nooit aan de letter erna. De volgende letter begint daarom opnieuw, alsof een nieuw stuk begint.</p>
      <div class="vf"><p class="ar" lang="ar">ب<u>ا</u>ب</p><p class="cap">bāb, deur · de alif zit vast aan de eerste ب, maar niet aan de tweede</p></div>
      <div class="why"><h4>Waarom zo</h4><p>Dit is een vaste afspraak in het schrift. Het heeft niets met de klank te maken. Het geldt voor zes letters: ا د ذ ر ز و. De andere vijf leer je later. De alif is ook geen gewone medeklinker. Ze is vooral een lange klinker, of een steun voor een klinker.</p></div>
    </div>
  </article>
`,
    practice:{
      intro:"Eén letter in het woord is rood. Kijk naar de vorm en de puntjes. Kies dan de letter.",
      miss:"Kijk eerst: heeft de letter puntjes? Tel ze en kijk of ze boven of onder staan. Probeer een andere letter.",
      allOk:"Je ziet meteen welke letter het is. Ga door naar de toets.",
      some:"Lees bij elke fout nog één keer waarom. Kijk eerst of er puntjes zijn. Tel ze dan. Kijk ten slotte of ze boven of onder staan.",
      items:[
        {hint:"Een tandje met één punt. Staat de punt boven of onder?",why:"Eén punt boven het tandje is een nūn."},
        {hint:"Ook hier een tandje met één punt. Staat de punt boven of onder?",why:"Eén punt onder het tandje is een bā'."},
        {hint:"Tel de puntjes en kijk waar ze staan.",why:"Twee punten onder het tandje is een yā'. Aan het eind van een woord heeft ze ook een eigen vorm."},
        {hint:"Zijn het twee of drie punten? En staan ze boven of onder?",why:"Twee punten boven is een tā'. Bij drie punten is het een thā'."},
        {hint:"Een rechte streep zonder punt. Wat doet zij met de letter erna?",why:"Een rechte streep zonder punt is een alif. Ze raakt de volgende letter niet."},
        {hint:"Tel de puntjes. Het zijn er meer dan twee.",why:"Drie punten boven het tandje is een thā'."}
      ]
    },
    quiz:[
      {p:"Waarom kun je ب, ت, ث, ن en ي in het midden van een woord alleen aan de puntjes herkennen?",
       a:"Ze hebben daar dezelfde vorm, een kort tandje, dus alleen de puntjes bepalen welke letter het is",
       w:["Ze hebben daar dezelfde klank, een kort tandje, dus alleen de puntjes bepalen welke letter het is",
          "Ze hebben daar dezelfde vorm, een kort tandje, dus alleen de lengte van het tandje bepaalt de letter",
          "Ze hebben daar dezelfde vorm, een lange bak, dus alleen de dikte van de lijn bepaalt de letter"],
       c:1,e:"Midden in een woord blijft van elke letter een kort tandje over. De puntjes zijn dan het enige verschil: ب één onder, ت twee boven, ث drie boven, ن één boven, ي twee onder."},
      {p:"Waarom begint de letter na een alif weer met een nieuwe vorm?",
       a:"De alif maakt geen verbinding met de volgende letter, dus die letter staat los en begint opnieuw",
       w:["De alif maakt geen verbinding met de vorige letter, dus die letter staat los en begint opnieuw",
          "De alif maakt altijd verbinding met de volgende letter, dus die letter krijgt een middenvorm en schuift mee",
          "De alif krijgt zelf altijd een punt, dus de volgende letter begint opnieuw zodat de punten niet botsen"],
       c:3,e:"De alif zit vast aan de letter voor haar, maar nooit aan de letter erna. Dat is een vaste afspraak in het schrift, voor zes letters: ا د ذ ر ز و."},
      {p:"Waarom verandert de vorm van de ب als ze midden in een woord staat?",
       a:"Ze moet aan beide kanten verbonden zijn, dus de brede bak wordt een kort tandje",
       w:["Ze moet aan beide kanten verbonden zijn, dus de brede bak krijgt extra puntjes tegen verwarring",
          "Ze moet zachter klinken tussen andere letters, dus de bak wordt korter en de klank verandert mee",
          "Ze moet de lezer helpen bij het lezen, dus de bak wordt een tandje met een extra streepje"],
       c:0,e:"Arabisch schrijf je aan elkaar. De letter past zich aan zijn buren aan, zodat je pen in één beweging door kan. De klank en de puntjes blijven hetzelfde."},
      {p:"ب en ن hebben allebei één punt. Hoe houd je ze midden in een woord uit elkaar?",
       a:"Aan de plek van de punt: onder het tandje is het een bā', boven het tandje is het een nūn",
       w:["Aan de grootte van de punt: een kleine punt is het een bā', een grote punt is het een nūn",
          "Aan de kant van de punt: links van het tandje is het een bā', rechts is het een nūn",
          "Aan de dikte van het tandje: een dun tandje is het een bā', een dik tandje is het een nūn"],
       c:2,e:"Het tandje is bij beide gelijk, dus alleen de plek van de punt telt. Onder is ب, boven is ن. Kijk daarom altijd naar het aantal én de plek."},
      {p:"Waarom moet je de ث samen met een docent oefenen?",
       a:"Nederlands heeft deze klank niet, dus je kunt hem niet afleiden uit een letter die je kent en moet hem horen",
       w:["Nederlands heeft deze klank wel, maar de Arabische versie komt dieper uit je keel dan je gewend bent",
          "Nederlands heeft deze klank niet, dus je mag hem vervangen door een s, want die klinkt er het meest op",
          "Nederlands heeft deze klank wel, maar de Arabische versie maak je met je lippen en niet met je tong"],
       c:1,e:"De ث heeft geen Nederlandse tegenhanger. Je tongpunt ligt licht tegen of tussen je tanden en de lucht blaast eromheen. Een s of t is een fout, ook al gebeurt het vaak. Een app hoort dat niet, je docent wel."}
    ],
    done:{
      all:"Je kent de zes letters, hun vormen en waarom de puntjes tellen.",
      pass:"Goed gedaan! Eén foutje is prima. Lees hieronder kort wat je miste, dan zit het er echt in.",
      fail:"Bijna: je hebt 4 van 5 goed nodig. Je zit er dichtbij. Kijk nog eens naar de drie regels, vooral naar de puntjes."
    }
  });

kidMerge("l1b",{
  lead:"Drie letters met dezelfde vorm: een haak. Alleen de punt is anders: eronder, geen punt, of erboven. Je leert ze zien, noemen en uitspreken.",
  goals:["ج, ح en خ herkennen en hun naam zeggen","ze uit elkaar houden door te kijken waar de punt staat","uitleggen waarom ح geen gewone h is en خ geen k"],
  watchIntro:KWATCH.watchIntro,watchHTML:KWATCH.watchHTML,
  idea:kIdea("Het idee: één haak, drie letters",
    "Net als bij ب, ت en ث hebben alle drie de letters hetzelfde lichaam: een haak met een kleine staart. De punt maakt het verschil. Staat er geen punt, dan is het de ح.",
    ["jim","ha","kha"],`
  <div class="chips ar" lang="ar" style="direction:ltr;justify-content:center"><b>جـ</b><b>حـ</b><b>خـ</b></div>
  <div class="method">
    <h3>Zo onthoud je de plek van de punt</h3>
    <p>Eén punt onder de haak is ج. Geen punt is ح. Eén punt boven de haak is خ. Zeg bij elke letter de naam, kijk naar de punt en zeg de klank.</p>
    <div class="why"><h4>Waarom drie letters met één vorm</h4><p>Ze komen uit drie plekken die dicht bij elkaar liggen: ج uit het midden van je tong, ح uit het midden van je keel en خ uit het bovenste deel van je keel. Het schrift gebruikt één vorm en laat de punt het verschil maken. Op de letterkaarten zie je waar elke plek in je mond ligt.</p></div>
  </div>
`),
  areas:`
  <h2>Drie regels</h2>
  <p class="intro">Met deze regels vind je elke letter van deze les in een woord. Bij elke regel lees je ook waarom.</p>

  <article class="rule" id="b-punt">
    <div class="rule-head"><div><h3>De punt beslist</h3><p class="gloss">onder, geen of boven</p></div><span class="ar" lang="ar">نُقْطَة</span></div>
    <div class="rule-body">
      <ol class="pts">
        <li><span class="ar" lang="ar">ج</span><span>Eén punt onder de haak: jīm</span></li>
        <li><span class="ar" lang="ar">ح</span><span>Geen punt: ḥā'</span></li>
        <li><span class="ar" lang="ar">خ</span><span>Eén punt boven de haak: khā'</span></li>
      </ol>
      <div class="why"><h4>Waarom de punt</h4><p>De haak is bij alle drie hetzelfde. Daarom vertelt alleen de punt welke letter het is. Laat je de punt weg, dan wordt een ج of خ een ح.</p></div>
      <div class="vf"><p class="ar" lang="ar">جبن</p><p class="cap">jubn, kaas · het woord begint met de ج</p></div>
    </div>
  </article>

  <article class="rule" id="b-vorm">
    <div class="rule-head"><div><h3>De vorm in een woord</h3><p class="gloss">begin, midden, eind</p></div><span class="ar" lang="ar">أَشْكَال</span></div>
    <div class="rule-body">
      <p>Aan het begin en in het midden van een woord wordt de haak een schuine streep. Die sluit aan op de volgende letter. Los en aan het eind zie je de hele haak met staart. De punt blijft op dezelfde plek.</p>
      <div class="chips ar" lang="ar" style="direction:ltr;justify-content:center"><b>ح</b><b>حـ</b><b>ـحـ</b><b>ـح</b></div>
      <p class="small" style="text-align:center">alleen · begin · midden · eind</p>
      <div class="why"><h4>Waarom verandert de vorm</h4><p>Het schrift loopt door. In het midden maakt de haak plaats voor een korte verbinding, zodat je pen in één beweging naar de volgende letter kan. De regel over de punt blijft hetzelfde.</p></div>
    </div>
  </article>

  <article class="rule" id="b-klank">
    <div class="rule-head"><div><h3>Verwar ح niet met ه</h3><p class="gloss">twee verschillende klanken</p></div><span class="ar" lang="ar">حَاء</span></div>
    <div class="rule-body">
      <p>Nederlanders zeggen de ح vaak als een gewone h. Dat is een andere letter: de ه. De ح komt uit het midden van je keel en klinkt ruwer.</p>
      <div class="why"><h4>Waarom is dat belangrijk</h4><p>De plek in je keel bepaalt welke letter het is. De ه komt uit het diepste deel van je keel en de ح uit het midden. Een andere plek geeft een andere klank en soms een ander woord.</p></div>
      <p class="warn"><strong>Let op:</strong> de خ is niet de ك. De خ is een schurende klank, ongeveer de ch van 'toch'. De ك is een k.</p>
    </div>
  </article>
`,
  practice:{intro:"Eén letter in het woord is rood. Kijk naar de haak en de punt. Kies dan de letter.",
    miss:"Kijk eerst naar de haak. Kijk dan of er een punt is, en of die boven of onder staat. Probeer een andere letter.",
    items:[
      {hint:"Een haak. Waar staat de punt?",why:"Eén punt onder de haak is een jīm."},
      {hint:"Een haak. Zie je een punt?",why:"Een haak zonder punt is een ḥā'."},
      {hint:"Kijk of de punt boven of onder de haak staat.",why:"Eén punt boven de haak is een khā'."},
      {hint:"Aan het eind zie je de hele haak. Waar staat de punt?",why:"De punt staat onder de haak, dus het is een jīm."},
      {hint:"Zie je een punt?",why:"Geen punt betekent een ḥā'."},
      {hint:"In het midden is de haak een schuine streep. Kijk naar de punt.",why:"De punt staat onder de streep, dus het is een jīm."}
    ]},
  quiz:[
    {p:"Waarom kun je ج, ح en خ in een woord alleen aan de punt uit elkaar houden?",
     a:"Ze hebben dezelfde vorm, een haak, dus alleen de punt bepaalt welke van de drie het is",
     w:["Ze hebben dezelfde klank, een haak, dus alleen de punt bepaalt welke van de drie het is",
        "Ze hebben dezelfde vorm, een haak, dus alleen de lengte van de haak bepaalt welke het is",
        "Ze hebben dezelfde vorm, een lus, dus alleen de grootte van de lus bepaalt welke het is"],
     c:2,e:"ج, ح en خ zijn één vorm met drie varianten: ج heeft een punt onder de haak, خ een punt erboven en ح geen punt."},
    {p:"Waarom mag je de ح niet uitspreken als de Nederlandse h?",
     a:"De ح komt uit het midden van je keel, de h uit het diepste deel, dus je maakt een andere klank en soms een ander woord",
     w:["De ح komt uit het midden van je tong, de h uit het diepste deel, dus je maakt een andere klank en soms een ander woord",
        "De ح komt uit het diepste deel van je keel, de h uit het midden, dus je maakt een andere klank en soms een ander woord",
        "De ح komt uit het midden van je keel, de h uit het diepste deel, dus je maakt dezelfde klank met een ander teken"],
     c:3,e:"De ح komt uit het midden van je keel en de Nederlandse h uit het diepste deel. Wie de ح als h zegt, maakt een andere letter."},
    {p:"Waarom lijkt de خ op de Nederlandse ch van 'toch'?",
     a:"Beide ontstaan achter in je mond, zonder stem, doordat lucht schuurt langs een smalle plek",
     w:["Beide ontstaan achter in je mond, met stem, doordat lucht schuurt langs een smalle plek",
        "Beide ontstaan voorin je mond, zonder stem, doordat lucht schuurt langs een smalle plek",
        "Beide ontstaan achter in je mond, zonder stem, doordat de lucht even helemaal wordt dichtgehouden"],
     c:1,e:"De خ is een schurende klank achter in je mond, zonder stem, net als de ch van 'toch'. Met stem wordt het de غ. Die leer je in een latere les."},
    {p:"Waar staat de punt bij ج en bij خ?",
     a:"Bij ج onder de haak en bij خ erboven, dus de plek van de punt is anders per letter",
     w:["Bij ج erboven en bij خ eronder, dus de plek van de punt is anders per letter",
        "Bij ج onder de haak en bij خ ook eronder, dus het aantal punten is anders per letter",
        "Bij ج erboven en bij خ ook erboven, dus de grootte van de punt is anders per letter"],
     c:0,e:"ج heeft de punt onder de haak, خ erboven en ح heeft geen punt. Kijk dus altijd naar de plek van de punt."},
    {p:"Wat hebben ح en خ gemeen, en waarin verschillen ze?",
     a:"Het zijn allebei schurende klanken zonder stem met dezelfde vorm, maar de خ komt hoger uit je keel dan de ح",
     w:["Het zijn allebei schurende klanken zonder stem met dezelfde vorm, maar de خ komt lager uit je keel dan de ح",
        "Het zijn allebei schurende klanken met stem met dezelfde vorm, maar de خ komt hoger uit je keel dan de ح",
        "Het zijn allebei plofklanken zonder stem met dezelfde vorm, maar de خ komt hoger uit je keel dan de ح"],
     c:2,e:"ح en خ zijn allebei schurend en zonder stem. De ح komt uit het midden van je keel, de خ uit het bovenste deel. In het schrift verschilt alleen de punt."}
  ],
  done:{fail:"Bijna: je hebt 4 van 5 goed nodig. Je zit er dichtbij. Kijk nog eens naar de regels, vooral naar de haak en de punt."}
});

kidMerge("l1c",{
  lead:"Vijf letters die alleen vastzitten aan de letter ervoor, net als de alif. Bij د ذ en ر ز leer je ook dat één punt van een letter een andere letter maakt.",
  goals:["د, ذ, ر, ز en و herkennen en hun naam zeggen","uitleggen waarom de letter na deze letters opnieuw begint","د en ذ uit elkaar houden, en ر en ز ook"],
  watchIntro:KWATCH.watchIntro,watchHTML:KWATCH.watchHTML,
  idea:kIdea("Het idee: letters die niet doorlopen",
    "Samen met de alif zijn dit de zes letters die niet aan de volgende letter vastzitten. Daarom hebben ze maar twee vormen: los, en vast aan de letter ervoor.",
    ["dal","dhal","ra","zay","waw"],`
  <div class="chips ar" lang="ar" style="direction:ltr;justify-content:center"><b>ا</b><b>د</b><b>ذ</b><b>ر</b><b>ز</b><b>و</b></div>
  <div class="method">
    <h3>Twee paren om te onthouden</h3>
    <p>De ذ is een د met één punt erboven. De ز is een ر met één punt erboven. Zonder punt is het een d of een r. Met punt is het een dh of een z.</p>
    <div class="why"><h4>Waarom paren</h4><p>In het oude schrift zag je geen verschil tussen د en ذ, en ook niet tussen ر en ز. Later kwam de punt erbij om ze uit elkaar te houden. Zo gebruikt het schrift één vorm voor twee letters.</p></div>
  </div>
`),
  areas:`
  <h2>Drie regels</h2>
  <p class="intro">Bij elke regel lees je ook waarom ze zo is.</p>

  <article class="rule" id="c-vast">
    <div class="rule-head"><div><h3>De volgende letter begint opnieuw</h3><p class="gloss">alleen vast aan de letter ervoor</p></div><span class="ar" lang="ar">لَا تَتَّصِل</span></div>
    <div class="rule-body">
      <p>Deze letters zitten vast aan de letter ervoor, maar nooit aan de letter erna. In het woord lijkt het alsof er na hen een gaatje zit.</p>
      <div class="vf"><p class="ar" lang="ar">نور</p><p class="cap">nūr, licht · de و zit vast aan de ن en de ر staat los</p></div>
      <div class="why"><h4>Waarom zo</h4><p>Dit is een vaste afspraak in het schrift. Het heeft niets met de klank te maken. Het geldt voor ا د ذ ر ز و. Alle andere letters sluiten wel aan op de volgende letter.</p></div>
    </div>
  </article>

  <article class="rule" id="c-punt">
    <div class="rule-head"><div><h3>Eén punt erboven</h3><p class="gloss"><bdi class="arl" lang="ar">د</bdi>/<bdi class="arl" lang="ar">ذ</bdi> en <bdi class="arl" lang="ar">ر</bdi>/<bdi class="arl" lang="ar">ز</bdi></p></div><span class="ar" lang="ar">نُقْطَة</span></div>
    <div class="rule-body">
      <ol class="pts">
        <li><span class="ar" lang="ar">د</span><span>Geen punt: dāl (d)</span></li>
        <li><span class="ar" lang="ar">ذ</span><span>Eén punt erboven: dhāl (de th van het Engelse 'this')</span></li>
        <li><span class="ar" lang="ar">ر</span><span>Geen punt, zakt onder de lijn: rā' (een gerolde r)</span></li>
        <li><span class="ar" lang="ar">ز</span><span>Eén punt erboven: zāy (z)</span></li>
      </ol>
      <div class="why"><h4>Waarom let je op de punt</h4><p>De vormen zijn hetzelfde, dus de punt maakt er een andere letter van. Zeg je een ذ als een د, dan is het een andere letter en soms een ander woord.</p></div>
      <div class="vf"><p class="ar" lang="ar">ب<u>ذ</u>ر</p><p class="cap">badhr, zaad · ذ met punt</p></div>
      <div class="vf"><p class="ar" lang="ar">ب<u>د</u>ر</p><p class="cap">badr, volle maan · د zonder punt</p></div>
    </div>
  </article>

  <article class="rule" id="c-waw">
    <div class="rule-head"><div><h3>De و heeft twee gezichten</h3><p class="gloss">medeklinker en lange klinker</p></div><span class="ar" lang="ar">وَاو</span></div>
    <div class="rule-body">
      <p>Als medeklinker is de و een w, met ronde lippen. Als lange klinker rekt ze een "oe"-klank: ū, zoals in نور. Hoe je het verschil ziet, leer je later in de route, bij de klinkertekens.</p>
      <div class="why"><h4>Waarom allebei</h4><p>Met dezelfde lippenvorm maak je een korte klank (de medeklinker) of houd je hem lang vast (de klinker). Het schrift gebruikt daarvoor één teken.</p></div>
    </div>
  </article>
`,
  practice:{intro:"Eén letter in het woord is rood. Kijk naar de vorm en naar de punt. Kies dan de letter.",
    items:[
      {hint:"Zie je een punt?",why:"Geen punt betekent een dāl."},
      {hint:"Dezelfde vorm als een dāl. Staat er iets bij?",why:"Eén punt boven de vorm is een dhāl."},
      {hint:"De letter zakt onder de lijn. Is er een punt?",why:"Geen punt betekent een rā'."},
      {hint:"Dezelfde vorm als een rā'. Staat er iets bij?",why:"Eén punt boven de vorm is een zāy."},
      {hint:"Een ronde kop met een staart naar beneden.",why:"Een ronde kop met een staart is een wāw."},
      {hint:"Kijk of er een punt boven staat.",why:"Geen punt betekent een dāl. Met punt was het een dhāl."}
    ]},
  quiz:[
    {p:"Waarom begint de letter na een د, ذ, ر, ز, و of ا opnieuw?",
     a:"Ze zitten alleen vast aan de letter ervoor en niet aan de letter erna, dus de volgende letter begint opnieuw",
     w:["Ze zitten alleen vast aan de letter erna en niet aan de letter ervoor, dus de volgende letter begint opnieuw",
        "Ze zitten alleen vast aan de letter ervoor en niet aan de letter erna, dus de vorige letter begint opnieuw",
        "Ze zitten aan de letter ervoor en erna vast, maar alleen met een klinker, dus de volgende letter begint opnieuw"],
     c:1,e:"Het zijn zes letters die alleen aan de vorige letter vastzitten. Daarom hebben ze maar twee vormen en begint de letter erna opnieuw."},
    {p:"Hoe houd je د en ذ uit elkaar?",
     a:"Aan de punt: de ذ heeft één punt erboven en de د heeft geen punt, en ook de klank is anders",
     w:["Aan de punt: de د heeft één punt erboven en de ذ heeft geen punt, en ook de klank is anders",
        "Aan de punt: de ذ heeft één punt eronder en de د heeft geen punt, en ook de klank is anders",
        "Aan de lengte: de ذ is langer dan de د en heeft geen punt, en ook de klank is anders"],
     c:3,e:"De ذ is een د met een punt erboven. De د is een d, de ذ is de th van het Engelse 'this'."},
    {p:"Wat doe je met je tong en je stem bij de ذ?",
     a:"Je legt je tongpunt licht tegen of tussen je tanden en laat je stem meetrillen",
     w:["Je legt je tongpunt licht tegen of tussen je tanden en laat je stem niet meetrillen",
        "Je tikt je tongpunt snel tegen je gehemelte en laat je stem meetrillen",
        "Je legt je tongpunt stevig tegen je boventanden en laat je stem meetrillen"],
     c:0,e:"De ذ klinkt met stem en met je tong tegen of tussen je tanden, zoals de th in het Engelse 'this'. Zonder stem is het de ث."},
    {p:"Welke twee dingen kan de و zijn?",
     a:"Een medeklinker zoals de w in het Engelse 'water' en een lange 'oe'-klank zoals in نور",
     w:["Een medeklinker zoals de v in 'vaas' en een lange 'oe'-klank zoals in نور",
        "Een medeklinker zoals de w in het Engelse 'water' en een lange 'ie'-klank zoals in نور",
        "Een medeklinker zoals de w in het Engelse 'water' en een korte 'a'-klank zoals in نور"],
     c:2,e:"Als medeklinker is de و een w met ronde lippen. Als lange klinker is ze ū (oe), zoals in نور. Dit komt terug in de les over de lange klinkers."},
    {p:"Wat is het verschil in het schrift tussen ر en ز?",
     a:"De ز heeft dezelfde vorm als de ر maar met één punt erboven, en de klank is een z",
     w:["De ز heeft dezelfde vorm als de ر maar met één punt eronder, en de klank is een z",
        "De ز heeft dezelfde vorm als de ر maar met twee punten erboven, en de klank is een z",
        "De ز heeft dezelfde vorm als de ر maar met één punt erboven, en de klank is een r"],
     c:1,e:"De ز is een ر met één punt erboven. De ر is een gerolde r, de ز is een z."}
  ]
});

kidMerge("l1d",{
  lead:"Twee paren: س en ش hebben drie tandjes, ص en ض hebben een lus. Je leert ze zien en uitspreken. Je leert ook wat een 'zware' letter is.",
  goals:["س, ش, ص en ض herkennen en hun naam zeggen","tandjes en lus uit elkaar houden en de punten goed lezen","uitleggen wat een 'zware' letter is"],
  watchIntro:KWATCH.watchIntro,watchHTML:KWATCH.watchHTML,
  idea:kIdea("Het idee: twee vormen, twee paren",
    "De س en ش hebben drie korte tandjes. De ص en ض hebben een lus. In elk paar maakt alleen het aantal punten het verschil.",
    ["sin","shin","sad","dad"],`
  <div class="chips ar" lang="ar" style="direction:ltr;justify-content:center"><b>سـ</b><b>شـ</b><b>صـ</b><b>ضـ</b></div>
  <div class="method">
    <h3>Zo onthoud je ze</h3>
    <p>Drie tandjes zonder punt is س. Drie tandjes met drie punten is ش. Een lus zonder punt is ص. Een lus met één punt is ض.</p>
    <div class="why"><h4>Waarom paren</h4><p>In klank is ص de zware variant van س, en ض de zware variant van د. In het schrift hebben ص en ض samen een lus, en een punt maakt het verschil. Bij س en ش doen de drie punten dat.</p></div>
  </div>
`),
  areas:`
  <h2>Drie regels</h2>
  <p class="intro">Bij elke regel lees je ook waarom.</p>

  <article class="rule" id="d-tanden">
    <div class="rule-head"><div><h3>Drie tandjes</h3><p class="gloss"><bdi class="arl" lang="ar">س</bdi> en <bdi class="arl" lang="ar">ش</bdi></p></div><span class="ar" lang="ar">أَسْنَان</span></div>
    <div class="rule-body">
      <p>Aan het begin en in het midden van een woord zie je drie kleine tandjes naast elkaar. Geen punt is س. Drie punten erboven is ش.</p>
      <div class="vf"><p class="ar" lang="ar"><u>س</u>يد</p><p class="cap">sayyid, heer · س zonder punten</p></div>
      <div class="vf"><p class="ar" lang="ar"><u>ش</u>يخ</p><p class="cap">shaykh, leraar of oudere · ش met drie punten</p></div>
      <div class="why"><h4>Waarom die punten</h4><p>De drie punten van de ش maken er een andere klank van: de sj. De tandjes zijn hetzelfde. Alleen de punten vertellen welke letter het is.</p></div>
    </div>
  </article>

  <article class="rule" id="d-lus">
    <div class="rule-head"><div><h3>Een lus</h3><p class="gloss"><bdi class="arl" lang="ar">ص</bdi> en <bdi class="arl" lang="ar">ض</bdi></p></div><span class="ar" lang="ar">الْحَلْقَة</span></div>
    <div class="rule-body">
      <p>Een lus zonder punt is ص. Een lus met één punt erboven is ض. Aan het eind van een woord, en los, heeft de lus een staart.</p>
      <div class="chips ar" lang="ar" style="direction:ltr;justify-content:center"><b>ص</b><b>ض</b></div>
      <div class="why"><h4>Waarom de punt</h4><p>De ض is een ص met een punt, en de klanken lijken ook op elkaar: de ص is een zware s en de ض een zware d. De punt vertelt dus welke van de twee het is.</p></div>
      <p class="warn"><strong>Let op:</strong> twee fouten die vaak voorkomen: een ش lezen als een ض (beide hebben punten erboven), en een ض uitspreken als een gewone d.</p>
    </div>
  </article>

  <article class="rule" id="d-zwaar">
    <div class="rule-head"><div><h3>Zware letters</h3><p class="gloss"><bdi class="arl" lang="ar">ص</bdi> en <bdi class="arl" lang="ar">ض</bdi> zijn 'dik'</p></div><span class="ar" lang="ar">تَفْخِيم</span></div>
    <div class="rule-body">
      <p>Bij ص en ض gaat je tong omhoog naar je gehemelte. Daardoor klinkt de klank vol en donker. Bij س en een gewone d gebeurt dat niet.</p>
      <div class="why"><h4>Waarom zwaar</h4><p>Door je opgetilde tong wordt de ruimte in je mond groter. Daardoor klinkt de klank dieper. Wat zwaar en licht precies betekent, leer je in de les over dikke en dunne letters.</p></div>
    </div>
  </article>
`,
  practice:{intro:"Eén letter in het woord is rood. Kijk of je tandjes of een lus ziet. Tel dan de punten en kies de letter.",
    items:[
      {hint:"Drie tandjes. Zie je punten?",why:"Drie tandjes zonder punt is een sīn."},
      {hint:"Drie tandjes. Tel de punten.",why:"Drie tandjes met drie punten is een shīn."},
      {hint:"Een lus. Is er een punt?",why:"Een lus zonder punt is een ṣād."},
      {hint:"Een lus. Staat er een punt boven?",why:"Een lus met één punt is een ḍād."},
      {hint:"In het midden zie je drie tandjes zonder punt.",why:"Drie tandjes zonder punt is een sīn."},
      {hint:"In het midden zie je een lus. Kijk naar de punt.",why:"Een lus met één punt erboven is een ḍād."}
    ]},
  quiz:[
    {p:"Waarom kun je س en ش zo makkelijk door elkaar halen in het schrift?",
     a:"Ze hebben dezelfde vorm met drie tandjes, en alleen de drie punten boven de ش maken het verschil",
     w:["Ze hebben dezelfde vorm met drie tandjes, en alleen de drie punten onder de ش maken het verschil",
        "Ze hebben dezelfde vorm met drie tandjes, en alleen de drie punten boven de س maken het verschil",
        "Ze hebben dezelfde vorm met twee tandjes, en alleen de drie punten boven de ش maken het verschil"],
     c:2,e:"س heeft geen punten en ش heeft er drie boven de tandjes. Dat is het hele verschil in het schrift."},
    {p:"Wat is het verschil tussen ص en س, naast de vorm?",
     a:"De ص is een zware klank waarbij je tong omhoog gaat, en de س is een lichte klank",
     w:["De ص is een lichte klank waarbij je tong omlaag gaat, en de س is een zware klank",
        "De ص is een zware klank waarbij je lippen rond gaan, en de س is een lichte klank",
        "De ص is een zware klank waarbij je tong omhoog gaat, en de س is een klank met stem"],
     c:0,e:"De ص is de zware, 'dikke' variant van de س: je tong gaat omhoog naar je gehemelte en de klank wordt vol. De س is licht."},
    {p:"Hoe herken je de ض in het schrift?",
     a:"Aan de lus van de ص met één punt erboven, dus de punt maakt van ص een ض",
     w:["Aan de lus van de ص met één punt eronder, dus de punt maakt van ص een ض",
        "Aan de tandjes van de س met één punt erboven, dus de punt maakt van س een ض",
        "Aan de lus van de ص met drie punten erboven, dus de punten maken van ص een ض"],
     c:3,e:"De ض is een ص met één punt boven de lus."},
    {p:"Wat gebeurt er als je de ض uitspreekt als een gewone d?",
     a:"Je maakt een andere letter, dus de klank verandert en soms ook de betekenis van het woord",
     w:["Je maakt dezelfde letter, dus de klank wordt iets lichter maar de betekenis blijft altijd gelijk",
        "Je maakt een andere letter, dus de klank verandert maar de betekenis van het woord blijft altijd gelijk",
        "Je maakt dezelfde letter, dus de klank wordt iets zwaarder en soms verandert ook de betekenis"],
     c:1,e:"De ض is een zware d die bijna alleen in het Arabisch bestaat. Zeg je een gewone d, dan is het een andere letter en kan de betekenis veranderen. Oefen deze klank met je docent."},
    {p:"ش en ض hebben allebei punten erboven. Hoe houd je ze uit elkaar?",
     a:"De ش heeft drie tandjes en drie punten, de ض heeft een lus en één punt",
     w:["De ش heeft een lus en drie punten, de ض heeft drie tandjes en één punt",
        "De ش heeft drie tandjes en één punt, de ض heeft een lus en drie punten",
        "De ش heeft een lus en één punt, de ض heeft drie tandjes en drie punten"],
     c:0,e:"Kijk eerst naar de vorm: tandjes of lus. Tel dan de punten. ش is tandjes met drie punten, ض is een lus met één punt."}
  ]
});

kidMerge("l1e",{
  lead:"Twee paren: ط en ظ hebben een lus met een staaf, ع en غ hebben een kopje. De klanken zijn nieuw voor Nederlanders. Hier heb je je docent echt nodig.",
  goals:["ط, ظ, ع en غ herkennen en hun naam zeggen","in elk paar de punt lezen als het verschil","uitleggen waarom ع en غ in het Nederlands geen vervanger hebben"],
  watchIntro:KWATCH.watchIntro,watchHTML:KWATCH.watchHTML,
  idea:kIdea("Het idee: weer twee paren",
    "Bij ط en ظ zie je een lus met een staaf. Bij ع en غ zie je een kopje met een staart. In beide paren maakt één punt boven de vorm het verschil.",
    ["ta2","za2","ayn","ghayn"],`
  <div class="chips ar" lang="ar" style="direction:ltr;justify-content:center"><b>طـ</b><b>ظـ</b><b>عـ</b><b>غـ</b></div>
  <div class="method">
    <h3>Zo onthoud je ze</h3>
    <p>Een lus met een staaf zonder punt is ط, met een punt is het ظ. Een kopje zonder punt is ع, met een punt is het غ. Zeg bij elke letter de naam en de klank.</p>
    <div class="why"><h4>Waarom paren</h4><p>ط en ظ hebben samen één vorm, en ع en غ ook, telkens met één punt als verschil. In klank is ط de zware variant van ت en ظ de zware variant van ذ. ع en غ komen vlak bij elkaar uit je keel.</p></div>
  </div>
`),
  areas:`
  <h2>Drie regels</h2>
  <p class="intro">Bij elke regel lees je ook waarom.</p>

  <article class="rule" id="e-staaf">
    <div class="rule-head"><div><h3>Een lus met een staaf</h3><p class="gloss"><bdi class="arl" lang="ar">ط</bdi> en <bdi class="arl" lang="ar">ظ</bdi></p></div><span class="ar" lang="ar">الطَّاء</span></div>
    <div class="rule-body">
      <p>Een lus met een rechte staaf. Zonder punt is het ط. Met één punt erboven is het ظ.</p>
      <div class="vf"><p class="ar" lang="ar"><u>ط</u>ين</p><p class="cap">ṭīn, klei · ط zonder punt</p></div>
      <div class="vf"><p class="ar" lang="ar"><u>ظ</u>بي</p><p class="cap">ẓaby, gazelle · ظ met punt</p></div>
      <div class="why"><h4>Waarom zwaar</h4><p>Net als ص en ض zijn ط en ظ zware letters: je tong gaat omhoog en de klank wordt vol. ط hoort bij ت en ظ hoort bij ذ.</p></div>
    </div>
  </article>

  <article class="rule" id="e-kop">
    <div class="rule-head"><div><h3>Het kopje met een staart</h3><p class="gloss"><bdi class="arl" lang="ar">ع</bdi> en <bdi class="arl" lang="ar">غ</bdi></p></div><span class="ar" lang="ar">الْعَيْن</span></div>
    <div class="rule-body">
      <p>De ع heeft een kopje met een staart. In een woord verandert de vorm, maar je herkent het kopje nog steeds. De غ heeft dezelfde vorm met één punt erboven.</p>
      <div class="chips ar" lang="ar" style="direction:ltr;justify-content:center"><b>ع</b><b>عـ</b><b>ـعـ</b><b>ـع</b></div>
      <p class="small" style="text-align:center">alleen · begin · midden · eind</p>
      <div class="why"><h4>Waarom één vorm</h4><p>ع en غ komen allebei achter in je mond en keel, vlak bij elkaar. De غ is de hogere, schurende variant van de ع. Daarom geeft het schrift ze dezelfde vorm.</p></div>
    </div>
  </article>

  <article class="rule" id="e-klank">
    <div class="rule-head"><div><h3>Klanken die Nederlands niet heeft</h3><p class="gloss"><bdi class="arl" lang="ar">ع</bdi> en <bdi class="arl" lang="ar">غ</bdi></p></div><span class="ar" lang="ar">لَا مُقَابِل</span></div>
    <div class="rule-body">
      <p>De ع komt uit het midden van je keel en heeft stem. Je knijpt je keel even samen. De غ is een klank met stem die lijkt op gorgelen, achter in je mond.</p>
      <div class="why"><h4>Waarom oefenen met een docent</h4><p>De ع bestaat niet in het Nederlands. Je kunt hem dus niet afleiden van een klank die je al kent. Je moet hem horen. Zeg je een a of een h in plaats van de ع, dan is het een andere letter.</p></div>
      <p class="warn"><strong>Let op:</strong> de غ lijkt op de خ. Het verschil is dat de خ geen stem heeft en de غ wel.</p>
    </div>
  </article>
`,
  practice:{intro:"Eén letter in het woord is rood. Kijk naar de vorm en naar de punt. Kies dan de letter.",
    items:[
      {hint:"Een lus met een staaf. Zie je een punt?",why:"Een lus met een staaf zonder punt is een ṭā'."},
      {hint:"Een lus met een staaf. Staat er een punt boven?",why:"Een lus met een staaf en één punt is een ẓā'."},
      {hint:"Een kopje met een staart. Is er een punt?",why:"Een kopje zonder punt is een ʿayn."},
      {hint:"Dezelfde vorm als een ʿayn. Staat er iets bij?",why:"Een kopje met één punt erboven is een ghayn."},
      {hint:"In het midden zie je een klein kopje. Is er een punt?",why:"Geen punt betekent een ʿayn."},
      {hint:"In het midden zie je een klein kopje. Staat er een punt boven?",why:"Eén punt erboven is een ghayn."}
    ]},
  quiz:[
    {p:"Hoe houd je ط en ظ uit elkaar in het schrift?",
     a:"Ze hebben dezelfde vorm, een lus met een staaf, en alleen de punt boven de ظ maakt het verschil",
     w:["Ze hebben dezelfde vorm, een lus met een staaf, en alleen de punt onder de ظ maakt het verschil",
        "Ze hebben dezelfde vorm, een lus met een haak, en alleen de punt boven de ظ maakt het verschil",
        "Ze hebben dezelfde vorm, een lus met een staaf, en alleen de punt boven de ط maakt het verschil"],
     c:1,e:"ط heeft geen punt en ظ heeft één punt boven de lus. De ظ is de zware variant van de ذ."},
    {p:"Hoe houd je ع en غ uit elkaar?",
     a:"De غ heeft één punt boven het kopje en de ع heeft geen punt, terwijl de rest van de vorm hetzelfde is",
     w:["De غ heeft één punt onder het kopje en de ع heeft geen punt, terwijl de rest van de vorm hetzelfde is",
        "De ع heeft één punt boven het kopje en de غ heeft geen punt, terwijl de rest van de vorm hetzelfde is",
        "De غ heeft twee punten boven het kopje en de ع heeft geen punt, terwijl de rest van de vorm hetzelfde is"],
     c:0,e:"De غ is een ع met één punt erboven. Zonder punt is het een ع."},
    {p:"Waarom mag je de ع niet vervangen door een a of een h?",
     a:"De ع komt uit het midden van je keel en heeft stem, dus een andere plek geeft een andere letter",
     w:["De ع komt uit het diepste deel van je keel en heeft stem, dus een andere plek geeft een andere letter",
        "De ع komt uit het midden van je keel en heeft geen stem, dus een andere plek geeft een andere letter",
        "De ع komt uit het midden van je tong en heeft stem, dus een andere plek geeft een andere letter"],
     c:3,e:"De ع komt uit het midden van je keel en heeft stem. Een gewone h komt uit het diepste deel van je keel. De ح komt ook uit het midden, maar heeft geen stem."},
    {p:"Wat is het verschil in klank tussen ط en ت?",
     a:"De ط is zwaar en je tong gaat omhoog, de ت is licht, en allebei komen van dezelfde plek van je tongpunt",
     w:["De ط is licht en je tong gaat omlaag, de ت is zwaar, en allebei komen van dezelfde plek van je tongpunt",
        "De ط is zwaar en je tong gaat omhoog, de ت is licht, maar ze komen van een andere plek in je keel",
        "De ط is zwaar en je lippen gaan rond, de ت is licht, en allebei komen van dezelfde plek van je tongpunt"],
     c:2,e:"ط en ت komen van dezelfde plek: je tongpunt. De ط is zwaar. Je tong gaat omhoog en de klank wordt vol. De ت is licht."},
    {p:"Wat is het verschil tussen de غ en de خ?",
     a:"De غ heeft stem en de خ heeft geen stem, en allebei komen ze achter in je mond",
     w:["De غ heeft geen stem en de خ heeft stem, en allebei komen ze achter in je mond",
        "De غ heeft stem en de خ heeft geen stem, en allebei komen ze voorin je mond",
        "De غ heeft stem en de خ heeft stem, en allebei komen ze achter in je mond"],
     c:1,e:"غ en خ komen van dezelfde plek achter in je mond. De غ heeft stem en de خ niet. In het schrift verschilt alleen de punt."}
  ]
});

kidMerge("l1f",{
  lead:"De laatste zes letters. Bij ف en ق leer je weer: één punt of twee. Bij ك, ل, م en ه zijn er vier letters die elk een eigen vorm hebben.",
  goals:["ف, ق, ك, ل, م en ه herkennen en hun naam zeggen","ف en ق uit elkaar houden door de punten te tellen","uitleggen waarom ق en ك twee verschillende letters zijn"],
  watchIntro:KWATCH.watchIntro,watchHTML:KWATCH.watchHTML,
  idea:kIdea("Het idee: de laatste letters",
    "ف en ق hebben allebei een ronde kop. De ف heeft één punt en de ق heeft er twee. De andere vier letters hebben geen punten en je herkent ze aan hun vorm.",
    ["fa","qaf","kaf","lam","mim","ha2"],`
  <div class="chips ar" lang="ar" style="direction:ltr;justify-content:center"><b>فـ</b><b>قـ</b><b>كـ</b><b>لـ</b><b>مـ</b><b>هـ</b></div>
  <div class="method">
    <h3>Zo onthoud je ze</h3>
    <p>Eén punt boven de kop is ف. Twee punten is ق. Een hoge staaf is ل. Een kleine lus is م. Een lus die in het midden van vorm verandert is ه. Een lijn met een klein haakje is ك.</p>
    <div class="why"><h4>Waarom puntjes en vormen samen</h4><p>Letters zonder punt herken je aan hun vorm. Heeft een letter wel punten, dan kijk je eerst naar de vorm en daarna tel je de punten.</p></div>
  </div>
`),
  areas:`
  <h2>Drie regels</h2>
  <p class="intro">Bij elke regel lees je ook waarom.</p>

  <article class="rule" id="f-punten">
    <div class="rule-head"><div><h3>Eén punt of twee</h3><p class="gloss"><bdi class="arl" lang="ar">ف</bdi> en <bdi class="arl" lang="ar">ق</bdi></p></div><span class="ar" lang="ar">نُقْطَتَان</span></div>
    <div class="rule-body">
      <p>ف en ق hebben dezelfde ronde kop. Eén punt erboven is ف. Twee punten erboven is ق. Aan het eind van een woord heeft de ف een korte staart en de ق een diepe, ronde bak.</p>
      <div class="vf"><p class="ar" lang="ar"><u>ف</u>يل</p><p class="cap">fīl, olifant · ف met één punt</p></div>
      <div class="vf"><p class="ar" lang="ar"><u>ق</u>بر</p><p class="cap">qabr, graf · ق met twee punten</p></div>
      <div class="why"><h4>Waarom de punten</h4><p>De kop is hetzelfde, dus de punten vertellen welke van de twee het is. In klank zijn ze ook anders: de ق klinkt diep en de ف is een gewone f.</p></div>
    </div>
  </article>

  <article class="rule" id="f-qk">
    <div class="rule-head"><div><h3>ق is niet ك</h3><p class="gloss">twee soorten k</p></div><span class="ar" lang="ar">قَاف وَكَاف</span></div>
    <div class="rule-body">
      <p>Voor Nederlandse oren lijken ق en ك allebei op een k. Het zijn twee verschillende letters. De ك is een gewone k. De ق komt veel dieper uit je mond.</p>
      <div class="why"><h4>Waarom twee letters</h4><p>Je maakt de ق met het achterste deel van je tong, bij je zachte gehemelte. De ك maak je iets verder naar voren. Door die andere plek klinken ze anders, en soms betekent een woord ook iets anders.</p></div>
      <div class="vf"><p class="ar" lang="ar"><u>ك</u>تب</p><p class="cap">kataba, hij schreef · ك met een klein haakje</p></div>
      <p class="warn"><strong>Let op:</strong> de ق is een zware letter. Oefen deze klank met je docent.</p>
    </div>
  </article>

  <article class="rule" id="f-vorm">
    <div class="rule-head"><div><h3>Letters met een eigen vorm</h3><p class="gloss"><bdi class="arl" lang="ar">ل</bdi>, <bdi class="arl" lang="ar">م</bdi> en <bdi class="arl" lang="ar">ه</bdi></p></div><span class="ar" lang="ar">أَشْكَال</span></div>
    <div class="rule-body">
      <ol class="pts">
        <li><span class="ar" lang="ar">ل</span><span>Een hoge staaf. Ze sluit wel aan op de volgende letter. De alif doet dat niet.</span></li>
        <li><span class="ar" lang="ar">م</span><span>Een kleine lus aan de lijn.</span></li>
        <li><span class="ar" lang="ar">ه</span><span>Verandert het meest: los een lus, in het midden twee kleine lusjes.</span></li>
      </ol>
      <div class="why"><h4>Waarom let je hierop</h4><p>In een woord lijkt de ل op de alif. Het verschil is dat de ل vastzit aan de volgende letter en de alif niet. De losse ه lijkt niet op de ه in het midden van een woord, dus je moet allebei de vormen kennen.</p></div>
      <div class="vf"><p class="ar" lang="ar">ن<u>ه</u>ر</p><p class="cap">nahr, rivier · ه in het midden</p></div>
    </div>
  </article>
`,
  practice:{intro:"Eén letter in het woord is rood. Kijk naar de vorm en tel de punten. Kies dan de letter.",
    items:[
      {hint:"Een ronde kop. Tel de punten.",why:"Eén punt boven de kop is een fā'."},
      {hint:"Dezelfde kop als de fā'. Tel de punten.",why:"Twee punten boven de kop is een qāf."},
      {hint:"Geen punten. Een lijn met een klein haakje.",why:"Een lijn met een klein haakje en zonder punt is een kāf."},
      {hint:"Een hoge staaf die doorloopt naar de volgende letter.",why:"Een hoge staaf die aansluit op de volgende letter is een lām."},
      {hint:"Een kleine lus aan de lijn.",why:"Een kleine lus is een mīm."},
      {hint:"In het midden lijkt ze op twee kleine lusjes.",why:"Twee kleine lusjes in het midden is een hā'."}
    ]},
  quiz:[
    {p:"Hoe houd je ف en ق in het schrift uit elkaar?",
     a:"De ف heeft één punt boven de kop en de ق heeft twee punten boven de kop",
     w:["De ف heeft één punt onder de kop en de ق heeft twee punten onder de kop",
        "De ف heeft twee punten boven de kop en de ق heeft één punt boven de kop",
        "De ف heeft drie punten boven de kop en de ق heeft twee punten boven de kop"],
     c:3,e:"ف heeft één punt en ق heeft er twee. Tel dus altijd de punten."},
    {p:"Waarom zijn ق en ك twee verschillende letters?",
     a:"De ق maak je veel dieper achter in je mond dan de ك, en daardoor klinkt ze anders",
     w:["De ق maak je veel verder voorin je mond dan de ك, en daardoor klinkt ze anders",
        "De ق maak je op dezelfde plek als de ك, en ze klinkt alleen anders door je stem",
        "De ق maak je veel dieper achter in je mond dan de ك, maar ze klinkt precies hetzelfde"],
     c:0,e:"De ق komt van het achterste deel van je tong en de ك iets verder naar voren. Daardoor klinken ze anders. Je haalt ze snel door elkaar, dus oefen met je docent."},
    {p:"Wat is het verschil tussen de ل en de alif in een woord?",
     a:"De ل zit vast aan de volgende letter en de alif zit daar nooit aan vast",
     w:["De ل zit niet vast aan de volgende letter en de alif zit daar altijd aan vast",
        "De ل heeft een punt erboven en de alif heeft geen punt erboven staan",
        "De ل zit vast aan de volgende letter en de alif zit daar ook aan vast"],
     c:1,e:"De alif zit nooit vast aan de volgende letter. De ل wel. Dat zie je aan de letter die na de ل komt."},
    {p:"Waarom is de ح niet hetzelfde als de ه?",
     a:"De ح komt uit het midden van je keel en de ه uit het diepste deel, dus het zijn twee klanken",
     w:["De ح komt uit het diepste deel van je keel en de ه uit het midden, dus het zijn twee klanken",
        "De ح komt uit het midden van je keel en de ه uit het diepste deel, dus het is één klank",
        "De ح komt uit het midden van je tong en de ه uit het diepste deel, dus het zijn twee klanken"],
     c:2,e:"De ه is de lichte h uit het diepste deel van je keel. De ح klinkt ruwer en komt uit het midden van je keel."},
    {p:"Waarom is de ه in het midden van een woord lastig te herkennen?",
     a:"Ze krijgt in het midden een eigen vorm die niet meer op de losse ه lijkt",
     w:["Ze krijgt in het midden een punt die de losse ه niet heeft en wordt dus een andere letter",
        "Ze krijgt in het midden dezelfde vorm als de ل en lijkt daardoor op die andere letter",
        "Ze verandert in het midden niet van vorm, maar ze wordt wel veel kleiner dan eerst"],
     c:3,e:"De ه verandert het meest van alle letters: los is het een lus en in het midden zijn het twee kleine lusjes. Kijk dus goed naar de plek in het woord."}
  ]
});

kidMerge("l2",{
  wrap:true,
  lead:"Je kent nu alle 28 letters. In deze les leer je ze uit elkaar houden als ze bijna hetzelfde zijn. Dat doe je met een vaste volgorde: eerst de vorm, dan de puntjes.",
  goals:["de families van letters met dezelfde vorm noemen","een letter vinden met de vaste volgorde: vorm, aantal puntjes, plek van de puntjes","uitleggen waarom de puntjes erbij staan en wat de lām-alif (لا) is"],
  watchH:"Eerst: wat gaat er mis bij het lezen?",
  watchIntro:"De meeste leesfouten komen niet door de klank. Ze komen doordat je een letter verwart met een familielid.",
  watchHTML:sumList([
    ["Families.","Veel letters hebben dezelfde vorm. Van de 28 letters hebben er 15 puntjes (één, twee of drie). Alleen die puntjes maken het verschil."],
    ["Vaste volgorde.","Kijk eerst naar de vorm. Tel dan de puntjes en kijk of ze boven of onder staan."],
    ["Vorm in het woord.","Een letter ziet er anders uit aan het begin, in het midden of aan het eind. De vorm en de puntjes blijven wel hetzelfde."],
    ["Eén teken, twee letters.","De lām en de alif worden altijd samen geschreven als لا."]
  ]),
  idea:'<h2>Het idee: families met dezelfde vorm</h2><p class="intro">Hieronder staan alle families. In een familie is de basisvorm hetzelfde. Kijk daarom altijd naar de puntjes.</p>'
    +'<ol class="pts wide">'
    +'<li><span class="ar" lang="ar">ب ت ث ن ي</span><span>De bā-familie: één kom. Eén punt eronder is ب, twee punten erboven is ت, drie punten erboven is ث, één punt erboven is ن en twee punten eronder is ي.</span></li>'
    +'<li><span class="ar" lang="ar">ج ح خ</span><span>De jīm-familie: één haak. Een punt eronder is ج, geen punt is ح, een punt erboven is خ.</span></li>'
    +'<li><span class="ar" lang="ar">د ذ</span><span>De dāl-familie: een haakje. Geen punt is د, een punt erboven is ذ.</span></li>'
    +'<li><span class="ar" lang="ar">ر ز</span><span>De rā\'-familie: een haakje naar beneden. Geen punt is ر, een punt erboven is ز.</span></li>'
    +'<li><span class="ar" lang="ar">س ش</span><span>De sīn-familie: drie tandjes. Geen punt is س, drie punten erboven is ش.</span></li>'
    +'<li><span class="ar" lang="ar">ص ض</span><span>De ṣād-familie: een lus. Geen punt is ص, een punt erboven is ض.</span></li>'
    +'<li><span class="ar" lang="ar">ط ظ</span><span>De ṭā\'-familie: een lus met een staaf. Geen punt is ط, een punt erboven is ظ.</span></li>'
    +'<li><span class="ar" lang="ar">ع غ</span><span>De ʿayn-familie: een open kopje. Geen punt is ع, een punt erboven is غ.</span></li>'
    +'<li><span class="ar" lang="ar">ف ق</span><span>De fā\'-familie: een ronde kop. Eén punt erboven is ف, twee punten erboven is ق.</span></li>'
    +'</ol>'
    +'<p class="sum" style="margin-top:1.1rem">Zes letters horen niet bij een familie. Die ken je aan hun vorm: <bdi class="arl" lang="ar">ا</bdi> <bdi class="arl" lang="ar">ك</bdi> <bdi class="arl" lang="ar">ل</bdi> <bdi class="arl" lang="ar">م</bdi> <bdi class="arl" lang="ar">و</bdi> <bdi class="arl" lang="ar">ه</bdi>.</p>',
  areas:`
  <h2>Drie regels</h2>
  <p class="intro">Bij elke regel lees je ook waarom.</p>

  <article class="rule" id="s2-volgorde">
    <div class="rule-head"><div><h3>Eerst de vorm, dan de puntjes</h3><p class="gloss">een vaste volgorde</p></div><span class="ar" lang="ar">نُقَط</span></div>
    <div class="rule-body">
      <ol class="pts">
        <li><span>1</span><span>Kijk naar de basisvorm. Dat is de familie.</span></li>
        <li><span>2</span><span>Tel de puntjes: geen, één, twee of drie.</span></li>
        <li><span>3</span><span>Kijk of ze boven of onder staan.</span></li>
      </ol>
      <div class="vf"><p class="ar" lang="ar"><u>ث</u>مر</p><p class="cap">thamar, vrucht · een kom met drie punten erboven: ث</p></div>
      <div class="why"><h4>Waarom puntjes</h4><p>In het oudste Arabische schrift stonden de puntjes vaak niet. Lezers kenden de taal goed en raadden de letter uit het woord. Toen steeds meer mensen Arabisch gingen leren, werden de puntjes een vaste regel. Zo is het schrift duidelijk, ook als je het woord niet kent.</p></div>
    </div>
  </article>

  <article class="rule" id="s2-vormen">
    <div class="rule-head"><div><h3>Dezelfde letter, andere vorm</h3><p class="gloss">begin, midden en eind</p></div><span class="ar" lang="ar">أَشْكَال</span></div>
    <div class="rule-body">
      <p>Een letter die aan de volgende letter vastzit, ziet er in een woord anders uit. De basisvorm en de puntjes blijven hetzelfde. Aan het eind van een woord kan de letter een staart of een bak hebben.</p>
      <div class="chips ar" lang="ar" style="direction:ltr;justify-content:center"><b>ـنـ</b><b>ـبـ</b><b>ـتـ</b><b>ـثـ</b><b>ـيـ</b></div>
      <div class="vf"><p class="ar" lang="ar">بي<u>ت</u></p><p class="cap">bayt, huis · de ت aan het eind: twee punten erboven</p></div>
      <div class="why"><h4>Waarom verandert de vorm</h4><p>Arabisch schrijf je in één beweging. De letters sluiten daarom op elkaar aan en passen hun vorm aan. Het zijn dus nog steeds dezelfde letters. Kijk daarom naar de basisvorm en de puntjes, en niet naar hoe lang de letter is.</p></div>
    </div>
  </article>

  <article class="rule" id="s2-laam-alif">
    <div class="rule-head"><div><h3>De lām-alif</h3><p class="gloss"><bdi class="arl" lang="ar">لا</bdi></p></div><span class="ar" lang="ar">لَا</span></div>
    <div class="rule-body">
      <p>Staat een alif direct na een lām, dan schrijf je ze samen als een kruisend teken: لا. Je leest het als twee letters: eerst de lām en dan de alif.</p>
      <div class="vf"><p class="ar" lang="ar">سَ<u>لَا</u>م</p><p class="cap">salām, vrede · de lām en de alif als één teken</p></div>
      <div class="why"><h4>Waarom één teken</h4><p>Een lām en een alif die direct na elkaar komen, zouden elkaar in het schrift raken. Daarom is er een vaste manier om ze samen te schrijven. Het blijven twee letters, maar je schrijft en leest ze altijd zo.</p></div>
    </div>
  </article>
`,
  practice:{intro:"Kies de letter die rood is. Gebruik de vaste volgorde: vorm, aantal puntjes, plek van de puntjes.",
    items:[
      {hint:"Tel de puntjes boven de kom.",why:"Drie punten boven de kom is een thā'."},
      {hint:"Een haak zonder punt. De ʿayn heeft een open kopje.",why:"Een haak zonder punt is een ḥā'."},
      {hint:"Het haakje staat rechtop, met een punt erboven.",why:"Een rechtopstaand haakje met één punt erboven is een dhāl."},
      {hint:"Drie tandjes. Tel de punten erboven.",why:"Drie tandjes met drie punten erboven is een shīn."},
      {hint:"Een open kopje, niet rond. Kijk of er een punt boven staat.",why:"Een open kopje met één punt erboven is een ghayn."},
      {hint:"Een kruisend teken van een lām met een alif.",why:"De lām en de alif schrijf je samen als لا."}
    ]},
  quiz:[
    {p:"Je ziet een letter met een kom en puntjes en je weet niet welke het is. Wat doe je eerst?",
     a:"Eerst naar de vorm kijken, daarna de puntjes tellen en kijken of ze boven of onder staan",
     w:["Eerst de puntjes tellen en daarna pas naar de vorm van de letter kijken in het woord",
        "Alleen naar de vorm kijken, want de puntjes zijn niet zo belangrijk voor de letter",
        "Naar de letter ervoor kijken, want die bepaalt hoeveel puntjes de volgende krijgt"],
     c:2,e:"De vorm vertelt tot welke familie de letter hoort. De puntjes, hun aantal en hun plek, vertellen welke letter van de familie het is."},
    {p:"Waarom kun je ب, ت, ث, ن en ي zonder puntjes niet uit elkaar houden?",
     a:"Ze hebben dezelfde basisvorm en verschillen alleen in het aantal en de plek van de puntjes",
     w:["Ze hebben een andere basisvorm, maar in een woord worden ze altijd even klein geschreven",
        "Ze hebben dezelfde basisvorm en verschillen alleen in de klinker die erboven of eronder staat",
        "Ze hebben dezelfde basisvorm en verschillen alleen in de plek waar ze in het woord staan"],
     c:1,e:"Deze vijf delen één basisvorm. Het verschil zit alleen in de puntjes: één eronder (ب), twee erboven (ت), drie erboven (ث), één erboven (ن) en twee eronder (ي)."},
    {p:"Wat is het verschil tussen ج, ح en خ?",
     a:"Alle drie hebben dezelfde haak: ج heeft een punt eronder, خ een punt erboven en ح geen punt",
     w:["Alle drie hebben dezelfde haak: ج heeft een punt erboven, خ een punt eronder en ح geen punt",
        "Alle drie hebben dezelfde haak: ج heeft een punt eronder, ح een punt erboven en خ geen punt",
        "Alle drie hebben dezelfde haak: خ heeft een punt eronder, ج een punt erboven en ح twee punten"],
     c:3,e:"Een punt onder de haak is ج, een punt erboven is خ en geen punt is ح."},
    {p:"Waarom schrijf je de lām en de alif samen als لا?",
     a:"Dat is een vaste manier van schrijven: het zijn nog steeds twee letters, een lām en een alif",
     w:["Dat is één nieuwe letter met een eigen klank, die niets met de lām of de alif te maken heeft",
        "Dat is een lām met een extra punt erbij, waardoor de letter in het woord een andere klank krijgt",
        "Dat is een kāf, want de lām en de alif lijken samen altijd op de vorm van een kāf in het woord"],
     c:1,e:"De lām en de alif schrijf je altijd zo samen. Het blijven twee letters: je leest eerst de lām en dan de alif."},
    {p:"Waarom ziet een letter in een woord er soms anders uit dan los?",
     a:"Ze sluit aan op de letters naast haar en past daarvoor haar vorm aan, met dezelfde basisvorm en puntjes",
     w:["Ze krijgt in het woord een andere klank, en daarom ook een andere basisvorm met andere puntjes",
        "Ze krijgt in het woord andere puntjes, want de plek in het woord bepaalt hoeveel punten er staan",
        "Ze wordt in het woord veranderd door de klinkers naast haar, dus de basisvorm blijft nooit hetzelfde"],
     c:0,e:"Je schrijft Arabisch in één beweging. De letter past zich aan haar buren aan, maar de familie en de puntjes blijven hetzelfde."}
  ]
});

kidMerge("l4",{
  wrap:true,
  lead:"Soms klinkt een klinker lang. Dan schrijft het Arabisch er geen teken voor, maar een letter bij: de alif, de yā' of de wāw. Je leert wanneer ze lang zijn en wanneer niet.",
  goals:["de lange klinkers ā, ī en ū herkennen aan klinker plus letter","uitleggen hoe lang een lange klinker ongeveer duurt","een lange klinker uit elkaar houden van ay en aw"],
  watchH:"Eerst: wanneer is een klinker lang?",
  watchIntro:"Een korte samenvatting van wat je zo gaat leren.",
  watchHTML:sumList([
    ["Klinker plus letter.","Een fatḥa met een alif erachter geeft een lange aa. Een kasra met een yā' geeft een lange ie. Een ḍamma met een wāw geeft een lange oe."],
    ["Twee keer zo lang.","Een lange klinker duurt ongeveer twee keer zo lang als een korte. Tel in gedachten: één, twee."],
    ["Let op de sukūn.","Staat er een sukūn op de yā' of wāw na een fatḥa? Dan lees je ay of aw, en geen lange klinker."],
    ["Waarom.","Door de lengte kan een woord iets anders betekenen. Daarom hoort de lengte bij het lezen."]
  ],"Tajweed is het mooi en goed reciteren van de Koran, volgens vaste regels. De regels over het rekken van klinkers leer je later, in de tajweedlessen. Hier leer je alleen zien wat lang is."),
  idea:'<h2>Het idee: klinker en letter samen</h2><p class="intro">De klinkertekens uit de vorige les zijn kort. Voor een lange klinker komt er een letter bij. Die letter krijgt zelf geen teken.</p>'
    +sdefs([
      ["بَا","Lange aa (ā)","Een fatḥa op de letter en daarna een alif. Zoals de aa in \"baas\". بَا = baa."],
      ["بِي","Lange ie (ī)","Een kasra onder de letter en daarna een yā'. Zoals de ie in \"bier\". بِي = bie."],
      ["بُو","Lange oe (ū)","Een ḍamma op de letter en daarna een wāw. Zoals de oe in \"boer\". بُو = boe."]
    ])
    +sxrow([["بَا","بَا","baa"],["بِي","بِي","bie"],["بُو","بُو","boe"],["تَا","تَا","taa"],["تِي","تِي","tie"],["تُو","تُو","toe"]])
    +'<p class="small">'+SNOTE+'</p>',
  areas:`
  <h2>Drie regels</h2>
  <p class="intro">Bij elke regel lees je ook waarom.</p>

  <article class="rule" id="s4-lang">
    <div class="rule-head"><div><h3>Klinker plus letter is lang</h3><p class="gloss"><bdi class="arl" lang="ar">ا</bdi>, <bdi class="arl" lang="ar">ي</bdi> en <bdi class="arl" lang="ar">و</bdi></p></div><span class="ar" lang="ar">حَرَكَة طَوِيلَة</span></div>
    <div class="rule-body">
      <p>De klinker op de letter ervoor past bij de letter die erna komt: een fatḥa bij de alif, een kasra bij de yā' en een ḍamma bij de wāw. De lange klinkerletter zelf krijgt geen teken.</p>
      <div class="vf"><p class="ar" lang="ar">كِتَ<u>ا</u>ب</p><p class="cap">kitāb, boek · fatḥa op de ت en daarna een alif: lange aa</p></div>
      <div class="vf"><p class="ar" lang="ar">ن<u>ُو</u>ر</p><p class="cap">nūr, licht · ḍamma op de ن en daarna een wāw: lange oe</p></div>
      <div class="why"><h4>Waarom een letter</h4><p>In het oudste Arabische schrift waren de lange klinkers de enige klinkers die je zag. Ze werden geschreven met de letters ا, و en ي. De korte klinkertekens kwamen later. Zoals je in de vorige les zag, zijn het kleine versies van diezelfde drie letters. Daarom past de klinker voor de letter altijd bij de letter erna.</p></div>
    </div>
  </article>

  <article class="rule" id="s4-lengte">
    <div class="rule-head"><div><h3>Hoe lang is lang?</h3><p class="gloss">ongeveer twee keer zo lang</p></div><span class="ar" lang="ar">طُول</span></div>
    <div class="rule-body">
      <p>Een korte klinker duurt één tel en een lange klinker ongeveer twee tellen. Zeg بَ en daarna بَا. Tel één bij de korte en één, twee bij de lange.</p>
      <div class="vf"><p class="ar" lang="ar"><u>كَاتِب</u></p><p class="cap">kātib, schrijver · de eerste klinker is lang</p></div>
      <div class="vf"><p class="ar" lang="ar"><u>كَتَب</u></p><p class="cap">kataba, hij schreef · alle klinkers zijn kort</p></div>
      <div class="why"><h4>Waarom de lengte belangrijk is</h4><p>In het Arabisch kan de lengte van een klinker een ander woord maken. كَتَبَ betekent hij schreef en كَاتِب betekent schrijver. Let je niet op de lengte, dan zeg je iets anders. Hoe je de lengte precies telt bij het reciteren, leer je in de tajweedlessen.</p></div>
    </div>
  </article>

  <article class="rule" id="s4-ay-aw">
    <div class="rule-head"><div><h3>Ay en aw</h3><p class="gloss">niet lang, maar een glijklank</p></div><span class="ar" lang="ar">بَيْت</span></div>
    <div class="rule-body">
      <p>Staat er een fatḥa op de letter ervoor en een sukūn op de yā' of de wāw? Dan lees je geen lange klinker, maar ay of aw. De yā' en de wāw zijn dan gewone letters met een eigen klank.</p>
      <ol class="pts">
        <li><span class="ar" lang="ar">بَيْ</span><span>fatḥa en een yā' met sukūn: ay, zoals in "bajt".</span></li>
        <li><span class="ar" lang="ar">بَوْ</span><span>fatḥa en een wāw met sukūn: aw, zoals in het Engelse "now".</span></li>
      </ol>
      <div class="vf"><p class="ar" lang="ar">بَ<u>يْ</u>ت</p><p class="cap">bayt, huis · yā' met sukūn na een fatḥa</p></div>
      <div class="vf"><p class="ar" lang="ar">يَ<u>وْ</u>م</p><p class="cap">yawm, dag · wāw met sukūn na een fatḥa</p></div>
      <div class="why"><h4>Waarom dit verschil</h4><p>Bij een lange klinker past de klinker ervoor bij de letter. Bij ay en aw is dat niet zo, en de sukūn laat zien dat de letter een gewone letter is. Het verschil is klein, maar het is belangrijk: دِين betekent religie en دَيْن betekent schuld.</p></div>
    </div>
  </article>
`,
  practice:{intro:"De rode letter is een lange klinker of een glijklank. Kijk naar de klinker ervoor en naar de sukūn.",
    items:[
      {hint:"Een fatḥa ervoor, en de alif heeft geen teken.",why:"Een fatḥa en daarna een alif geeft een lange aa."},
      {hint:"Een ḍamma ervoor. De wāw heeft geen sukūn.",why:"Een ḍamma en daarna een wāw zonder teken geeft een lange oe."},
      {hint:"Een kasra ervoor. De yā' heeft geen sukūn.",why:"Een kasra en daarna een yā' zonder teken geeft een lange ie."},
      {hint:"Een fatḥa ervoor en een sukūn op de yā'.",why:"Een fatḥa en een yā' met sukūn geeft ay."},
      {hint:"Een fatḥa ervoor en een sukūn op de wāw.",why:"Een fatḥa en een wāw met sukūn geeft aw."},
      {hint:"Een fatḥa ervoor, en de alif heeft geen teken.",why:"Een fatḥa en daarna een alif geeft een lange aa."}
    ]},
  quiz:[
    {p:"Hoe schrijf je een lange ī?",
     a:"Met een kasra onder de letter en daarna een yā' zonder teken",
     w:["Met een fatḥa boven de letter en daarna een yā' zonder teken",
        "Met een kasra onder de letter en daarna een alif zonder teken",
        "Met een kasra onder de letter en daarna een yā' met een sukūn"],
     c:3,e:"De klinker ervoor past bij de letter: een kasra bij de yā'. De yā' zelf krijgt geen teken. Met een sukūn wordt het ay."},
    {p:"Waarom schrijf je lange klinkers met een letter?",
     a:"In het oudste schrift waren dit de enige klinkers die je zag, en je schreef ze met ا, و en ي",
     w:["In het oudste schrift stonden alle klinkers als tekens boven de letters, en de letters kwamen later",
        "In het oudste schrift waren dit de enige klinkertekens, en je schreef ze met stippen boven de letter",
        "In het oudste schrift schreef men alleen de korte klinkers, en de lange kwamen er veel later bij"],
     c:0,e:"De lange klinkers schreef men al vroeg met letters. De korte tekens kwamen later en zijn kleine versies van diezelfde letters."},
    {p:"Waarom lees je بَيْت als bayt en niet met een lange klinker?",
     a:"Voor de yā' staat een fatḥa en op de yā' staat een sukūn, dus het is een gewone letter: ay",
     w:["Voor de yā' staat een kasra en op de yā' staat een sukūn, dus het is een gewone letter: ay",
        "Voor de yā' staat een fatḥa en op de yā' staat geen teken, dus het is een gewone letter: ay",
        "Voor de yā' staat een fatḥa en op de yā' staat een sukūn, dus het is een lange ie: ī"],
     c:2,e:"Een fatḥa met een yā' met sukūn is ay. Een lange ī heeft een kasra ervoor en geen sukūn op de yā'."},
    {p:"Hoe lang duurt een lange klinker ongeveer?",
     a:"Ongeveer twee keer zo lang als een korte klinker, dus twee tellen tegenover één tel",
     w:["Ongeveer even lang als een korte klinker, maar met een zwaardere en lagere klank",
        "Ongeveer drie keer zo lang als een korte klinker, dus drie tellen tegenover één tel",
        "Ongeveer half zo lang als een korte klinker, dus één tel tegenover twee tellen"],
     c:1,e:"Een lange klinker duurt ongeveer twee keer zo lang als een korte. De precieze regels leer je bij de tajweed, later in de route."},
    {p:"Waarom moet je een korte en een lange klinker uit elkaar houden?",
     a:"Door de lengte kan het een ander woord worden: كَتَبَ betekent hij schreef en كَاتِب betekent schrijver",
     w:["Door de lengte klinkt het woord alleen mooier: كَتَبَ en كَاتِب zijn precies hetzelfde woord",
        "Door de lengte kan het een ander woord worden: كَتَبَ betekent schrijver en كَاتِب betekent hij schreef",
        "Door de lengte wordt het woord korter: كَتَبَ en كَاتِب hebben dan precies dezelfde betekenis"],
     c:0,e:"Een lange klinker kan het woord veranderen. كَتَبَ betekent hij schreef en كَاتِب betekent schrijver."}
  ]
});

kidMerge("l3",{
  wrap:true,
  lead:"Arabische letters schrijven vooral medeklinkers. De klinkers staan als kleine tekens op of onder de letter. Je leert drie klinkers en het teken voor een letter zonder klinker.",
  goals:["de fatḥa, kasra en ḍamma herkennen en lezen als a, i en oe","uitleggen wat het teken sukūn doet","een woord met korte klinkers en sukūn lezen, letter voor letter"],
  watchH:"Eerst: waar staan de klinkers?",
  watchIntro:"Een korte samenvatting van wat je zo gaat leren.",
  watchHTML:sumList([
    ["Drie klinkers.","Een klein streepje boven de letter geeft een korte a. Een klein streepje eronder geeft een korte i. Een klein krulletje erboven geeft een korte oe."],
    ["Eerst de letter, dan de klinker.","Je zegt eerst de letter en dan de klinker die erbij staat. بَ is dus ba."],
    ["Het cirkeltje.","Een klein cirkeltje op een letter betekent: geen klinker. Je zegt de letter kort en gaat meteen door."],
    ["Waarom.","In de oudste teksten stonden de klinkers er niet bij. Ze zijn later toegevoegd, zodat ook wie een woord niet kent het goed kan lezen."]
  ],"Bijna alle Arabische tekst voor volwassenen staat zonder klinkers. In de Koran en in lesboeken staan ze er wel bij. Daarom leer je ze nu."),
  idea:'<h2>Het idee: de klinker staat bij de letter</h2><p class="intro">In het Arabisch krijgt elke letter een klinker, of een teken dat er geen klinker is.</p>'
    +sdefs([
      ["بَ","Fatḥa","Een klein schuin streepje boven de letter. Korte a, zoals in \"bak\". بَ = ba."],
      ["بِ","Kasra","Een klein schuin streepje onder de letter. Korte i, zoals in \"bit\". بِ = bi."],
      ["بُ","Ḍamma","Een klein krulletje boven de letter. Korte oe, zoals in \"boek\", maar korter. بُ = bu."],
      ["بْ","Sukūn","Een klein cirkeltje boven de letter. Geen klinker. بْ = b, zonder iets erachter."]
    ])
    +sxrow([["بَ","بَ","ba"],["بِ","بِ","bi"],["بُ","بُ","bu"],["تَ","تَ","ta"],["تِ","تِ","ti"],["تُ","تُ","tu"]])
    +'<p class="small">'+SNOTE+'</p>',
  areas:`
  <h2>Drie regels</h2>
  <p class="intro">Bij elke regel lees je ook waarom.</p>

  <article class="rule" id="s3-klinkers">
    <div class="rule-head"><div><h3>De drie korte klinkers</h3><p class="gloss">a, i en oe</p></div><span class="ar" lang="ar">حَرَكَات</span></div>
    <div class="rule-body">
      <ol class="pts">
        <li><span class="ar" lang="ar">بَ</span><span>Fatḥa: streepje boven, korte a.</span></li>
        <li><span class="ar" lang="ar">بِ</span><span>Kasra: streepje onder, korte i.</span></li>
        <li><span class="ar" lang="ar">بُ</span><span>Ḍamma: krulletje boven, korte oe.</span></li>
      </ol>
      <div class="vf"><p class="ar" lang="ar"><u>كَتَبَ</u></p><p class="cap">kataba, hij schreef · drie keer fatḥa: ka-ta-ba</p></div>
      <div class="vf"><p class="ar" lang="ar"><u>كُتُب</u></p><p class="cap">kutub, boeken · ḍamma op de ك en de ت</p></div>
      <div class="why"><h4>Waarom deze tekens</h4><p>De letters schrijven de medeklinkers. De klinkers staan als kleine tekens bij de letter, zodat je ook een tekst kunt lezen die je nog niet kent. De tekens horen bij dezelfde klanken als de letters ا ي و. Die leer je in de volgende les als lange klinkers. Hoe de tekens precies zijn ontstaan, laat ik hier open. Dat heb ik niet met een sterke bron kunnen bevestigen.</p></div>
    </div>
  </article>

  <article class="rule" id="s3-volgorde">
    <div class="rule-head"><div><h3>Eerst de letter, dan de klinker</h3><p class="gloss">hoe je een woord leest</p></div><span class="ar" lang="ar">تَرْتِيب</span></div>
    <div class="rule-body">
      <p>Je leest van rechts naar links, letter voor letter. Bij elke letter zeg je eerst de letter en dan de klinker die erbij staat.</p>
      <div class="vf"><p class="ar" lang="ar"><u>بِ</u>نْت</p><p class="cap">bint, meisje · bi, daarna n, daarna t</p></div>
      <div class="why"><h4>Waarom na de letter</h4><p>Je zegt een woord in stukjes. Die stukjes heten lettergrepen. Het woord "boe-ken" heeft twee lettergrepen. Elke lettergreep heeft een klinker nodig, want een medeklinker alleen kun je niet goed zeggen. De klinker hoort dus bij de letter waar hij op staat. Je zegt hem direct na die letter.</p></div>
    </div>
  </article>

  <article class="rule" id="s3-sukun">
    <div class="rule-head"><div><h3>Sukūn: de letter zonder klinker</h3><p class="gloss">een klein cirkeltje</p></div><span class="ar" lang="ar">سُكُون</span></div>
    <div class="rule-body">
      <p>Een letter met een cirkeltje krijgt geen klinker. Je zegt de letter en gaat meteen door naar de volgende. دَرْس is dars: da, dan r, dan s.</p>
      <div class="vf"><p class="ar" lang="ar">دَ<u>رْ</u>س</p><p class="cap">dars, les · de ر heeft sukūn</p></div>
      <div class="vf"><p class="ar" lang="ar">مَسْ<u>جِ</u>د</p><p class="cap">masjid, moskee · de س heeft sukūn, de ج heeft kasra</p></div>
      <p class="warn"><strong>Let op:</strong> staat er op de laatste letter van een woord geen teken, dan zeg je die letter zonder klinker, zoals de س in dars. Waarom dat zo is, leer je later.</p>
      <div class="why"><h4>Waarom sukūn</h4><p>Sukūn betekent rust. Het teken laat zien dat de letter geen klinker heeft. Zo kunnen er twee medeklinkers achter elkaar komen, zoals de r en de s in dars. Een woord begint nooit met een letter met sukūn. Een Arabische lettergreep begint namelijk met een medeklinker en een klinker.</p></div>
    </div>
  </article>
`,
  practice:{h:"Lees de rode letter",intro:"De rode letter heeft een klinkerteken of een sukūn. Kies hoe je haar leest.",
    items:[
      {hint:"Het streepje staat onder de letter.",why:"Een streepje onder de letter is een kasra: een korte i."},
      {hint:"Een klein krulletje boven de letter.",why:"Een krulletje boven de letter is een ḍamma: een korte oe."},
      {hint:"Een klein cirkeltje boven de letter.",why:"Een cirkeltje is een sukūn: de letter heeft geen klinker."},
      {hint:"Een schuin streepje boven de letter.",why:"Een schuin streepje boven de letter is een fatḥa: een korte a."},
      {hint:"Kijk of er een cirkeltje boven staat.",why:"Een cirkeltje boven de س is een sukūn: de letter heeft geen klinker."},
      {hint:"Het streepje staat onder de letter.",why:"Een streepje onder de ل is een kasra: een korte i."}
    ]},
  quiz:[
    {p:"Waarom staan er klinkertekens bij de Arabische letters?",
     a:"De letters geven vooral medeklinkers, dus de klinker moet erbij staan om het woord goed te lezen",
     w:["De letters geven vooral klinkers, dus de medeklinker moet erbij staan om het woord goed te lezen",
        "De letters geven alleen de naam van de klank, dus de tekens zijn alleen versiering bij het lezen",
        "De letters geven vooral medeklinkers, dus de tekens laten zien welke letter je moet overslaan"],
     c:1,e:"De letters schrijven de medeklinkers. De klinkers staan als kleine tekens bij de letter, zodat je het woord goed kunt lezen."},
    {p:"Welke korte klinker hoort bij de ḍamma en welke bij de kasra?",
     a:"De ḍamma geeft een oe-klank en de kasra geeft een i-klank bij de letter",
     w:["De ḍamma geeft een i-klank en de kasra geeft een oe-klank bij de letter",
        "De ḍamma geeft een a-klank en de kasra geeft een i-klank bij de letter",
        "De ḍamma geeft een oe-klank en de kasra geeft een a-klank bij de letter"],
     c:0,e:"De fatḥa geeft de a, de kasra de i en de ḍamma de oe. Ze horen bij dezelfde klanken als de lange klinkers ا, ي en و."},
    {p:"Wat betekent een sukūn op een letter?",
     a:"De letter krijgt geen klinker en je leest meteen door met de volgende letter",
     w:["De letter krijgt een extra lange klinker en je spreekt haar in het woord langer uit",
        "De letter wordt overgeslagen en je leest meteen door met de volgende letter",
        "De letter krijgt de klinker van de letter ervoor en klinkt daardoor dubbel"],
     c:2,e:"Een sukūn betekent rust: de letter heeft geen klinker. Je zegt de letter en gaat meteen door."},
    {p:"Waarom begint een Arabisch woord niet met een letter met sukūn?",
     a:"Een Arabische lettergreep begint met een medeklinker en een klinker, dus de eerste letter krijgt een klinker",
     w:["Een Arabische lettergreep begint met een klinker en een medeklinker, dus de eerste letter is een klinker",
        "Een Arabisch woord begint altijd met een lange klinker, dus de eerste letter krijgt nooit een teken",
        "Een Arabische lettergreep begint met een medeklinker, maar een sukūn mag alleen in zinnen staan"],
     c:1,e:"Een lettergreep begint met een medeklinker en een klinker. Zonder klinker kun je een woord niet beginnen."},
    {p:"Hoe lees je het woord بِنْت (bint) in de goede volgorde?",
     a:"De ب met korte i, dan de ن zonder klinker, dan de ت als laatste letter zonder klinker",
     w:["De ب met korte a, dan de ن zonder klinker, dan de ت als laatste letter zonder klinker",
        "De ب met korte i, dan de ن met korte i, dan de ت als laatste letter zonder klinker",
        "De ب zonder klinker, dan de ن met korte i, dan de ت als laatste letter zonder klinker"],
     c:3,e:"De kasra onder de ب geeft bi. De sukūn op de ن betekent geen klinker. Dan volgt de ت zonder klinker: bint."}
  ]
});

kidMerge("l6",{
  wrap:true,
  lead:"Een klein teken boven een letter, dat lijkt op een kleine w, laat de letter twee keer klinken. Het heet shadda. Soms verandert het hele woord erdoor.",
  goals:["de shadda herkennen en een dubbele letter lezen","zeggen waar de klinker staat bij een letter met shadda","uitleggen waarom een dubbele letter een ander woord kan maken"],
  watchH:"Eerst: wat doet de shadda?",
  watchIntro:"Een korte samenvatting van wat je zo gaat leren.",
  watchHTML:sumList([
    ["Twee keer.","Een letter met een shadda klinkt twee keer: eerst sluit ze de lettergreep ervoor af, dan begint ze de volgende."],
    ["De klinker.","De klinker staat boven de shadda. Een kasra staat onder de letter."],
    ["Het woord verandert.","Dubbel of enkel kan een ander woord maken, zoals عَلِمَ (hij wist) en عَلَّمَ (hij onderwees)."],
    ["Waarom.","De shadda blijft ook in gewone tekst staan, want je kunt niet raden of een letter dubbel is."]
  ],"Wat de shadda met neusklanken en met het lidwoord te maken heeft, komt later."),
  idea:'<h2>Het idee: één teken, twee letters</h2><p class="intro">Een letter met een shadda tel je als twee. Zeg in het Nederlands \"hun nieuwe\": de n duurt even langer dan in \"hun eigen\".</p>'
    +sdefs([
      ["ـّ","Shadda","Een klein teken boven de letter dat op een kleine w lijkt. Het laat de letter dubbel klinken."],
      ["بَّ","Shadda met fatḥa","De fatḥa staat boven de shadda. Je leest bba."],
      ["بِّ","Shadda met kasra","De kasra staat onder de letter. Je leest bbi."],
      ["بُّ","Shadda met ḍamma","De ḍamma staat boven de shadda. Je leest bbu."]
    ])
    +sxrow([["رَبَّنَا","رَبَّنَا","rabbanā"],["عَلَّمَ","عَلَّمَ","ʿallama"],["عَلِمَ","عَلِمَ","ʿalima"],["ثُمَّ","ثُمَّ","thumma"],["مُحَمَّد","مُحَمَّد","Muḥammad"]])
    +'<p class="small">'+SNOTE+'</p>',
  areas:`
  <h2>Drie regels</h2>
  <p class="intro">Bij elke regel lees je ook waarom.</p>

  <article class="rule" id="s6-dubbel">
    <div class="rule-head"><div><h3>Een letter, twee keer</h3><p class="gloss">de shadda</p></div><span class="ar" lang="ar">شَدَّة</span></div>
    <div class="rule-body">
      <p>Een letter met een shadda lees je als twee dezelfde letters achter elkaar. De eerste heeft geen klinker en de tweede wel. رَبَّنَا is dus rab-ba-nā.</p>
      <div class="vf"><p class="ar" lang="ar">رَ<u>بَّ</u>نَا</p><p class="cap">rabbanā, onze Heer · de ب klinkt twee keer</p></div>
      <div class="vf"><p class="ar" lang="ar">ثُ<u>مَّ</u></p><p class="cap">thumma, daarna · de م klinkt twee keer</p></div>
      <div class="why"><h4>Waarom twee keer</h4><p>Het teken lijkt op een kleine w. De naam شَدَّة betekent sterkte. De letter klinkt sterker doordat je haar langer vasthoudt.</p></div>
    </div>
  </article>

  <article class="rule" id="s6-klinker">
    <div class="rule-head"><div><h3>Waar staat de klinker?</h3><p class="gloss">boven de shadda of eronder</p></div><span class="ar" lang="ar">حَرَكَة</span></div>
    <div class="rule-body">
      <ol class="pts">
        <li><span class="ar" lang="ar">بَّ</span><span>Fatḥa: boven de shadda.</span></li>
        <li><span class="ar" lang="ar">بُّ</span><span>Ḍamma: boven de shadda.</span></li>
        <li><span class="ar" lang="ar">بِّ</span><span>Kasra: onder de letter.</span></li>
      </ol>
      <div class="vf"><p class="ar" lang="ar">رَ<u>بِّ</u>هِمْ</p><p class="cap">rabbihim, hun Heer · de kasra staat onder de ب</p></div>
      <div class="why"><h4>Waarom één klinker</h4><p>De klinker hoort bij de tweede helft van de dubbele letter. Je zegt dus eerst de letter zonder klinker en daarna met de klinker die bij de shadda staat. De kasra staat onder de letter, zodat ze niet tegen de shadda aan komt.</p></div>
    </div>
  </article>

  <article class="rule" id="s6-betekenis">
    <div class="rule-head"><div><h3>Dubbel of enkel: een ander woord</h3><p class="gloss">de shadda blijft altijd staan</p></div><span class="ar" lang="ar">عَلَّمَ</span></div>
    <div class="rule-body">
      <p>Eén letter meer of minder kan een ander woord geven. عَلِمَ betekent hij wist en عَلَّمَ betekent hij onderwees. Het enige verschil is de dubbele lām.</p>
      <div class="vf"><p class="ar" lang="ar">عَ<u>لِ</u>مَ</p><p class="cap">ʿalima, hij wist · de ل klinkt één keer</p></div>
      <div class="vf"><p class="ar" lang="ar">عَ<u>لَّ</u>مَ</p><p class="cap">ʿallama, hij onderwees · de ل klinkt twee keer</p></div>
      <div class="why"><h4>Waarom de shadda in gewone tekst blijft staan</h4><p>In gewone Arabische tekst staan de meeste klinkertekens er niet bij, maar de shadda vaak wel. Een lezer kan raden welke klinker erbij hoort, maar niet of de letter dubbel is. Zonder shadda kan het een ander woord zijn.</p></div>
    </div>
  </article>
`,
  practice:{h:"Dubbel of enkel?",intro:"Kijk naar de rode letter. Zie je eerst of er een shadda staat? Kijk daarna welke klinker erbij hoort.",
    items:[
      {hint:"Er staat een klein teken boven de ل.",why:"Een shadda laat de letter twee keer klinken."},
      {hint:"Kijk of er een shadda boven de ل staat.",why:"Er staat geen shadda, dus de letter klinkt één keer."},
      {hint:"Het teken staat boven de shadda.",why:"Een fatḥa boven de shadda geeft: rab-ba."},
      {hint:"Het streepje staat onder de letter.",why:"Een kasra onder de letter geeft: rab-bi."},
      {hint:"Er staat een klein teken boven de م.",why:"Een shadda laat de م twee keer klinken: thum-ma."},
      {hint:"Kijk of er een shadda boven de س staat.",why:"Er staat geen shadda, dus de letter klinkt één keer."}
    ]},
  quiz:[
    {p:"Wat doet een shadda met een letter?",
     a:"De letter klinkt twee keer: eerst sluit ze de lettergreep ervoor af en dan begint ze de volgende",
     w:["De letter klinkt langer als klinker: de klank wordt ongeveer twee keer zo lang uitgerekt",
        "De letter klinkt niet meer: ze wordt overgeslagen en je leest meteen door met de volgende",
        "De letter klinkt zachter: ze wordt gefluisterd en krijgt daardoor een andere klinker"],
     c:1,e:"De shadda laat de letter twee keer klinken. Je zegt rab-ba en niet ra-ba."},
    {p:"Wat is het verschil tussen عَلِمَ en عَلَّمَ?",
     a:"عَلِمَ betekent hij wist, en عَلَّمَ met een dubbele lām betekent hij onderwees",
     w:["عَلِمَ betekent hij onderwees, en عَلَّمَ met een dubbele lām betekent hij wist",
        "عَلِمَ betekent hij wist, en عَلَّمَ met een dubbele lām betekent hij wist ook",
        "عَلِمَ betekent hij wist, en عَلَّمَ met een dubbele lām betekent hij vergat"],
     c:2,e:"Een dubbele letter kan een ander woord geven. Zonder shadda is het عَلِمَ, hij wist. Met shadda is het عَلَّمَ, hij onderwees."},
    {p:"Waar staat de kasra bij een letter met shadda?",
     a:"Onder de letter, terwijl de fatḥa en de ḍamma boven de shadda staan",
     w:["Boven de shadda, net als de fatḥa en de ḍamma die er ook staan",
        "Onder de letter, net als de fatḥa en de ḍamma die er ook staan",
        "Naast de letter, terwijl de fatḥa en de ḍamma boven de shadda staan"],
     c:0,e:"De kasra staat onder de letter. De fatḥa en de ḍamma staan boven de shadda."},
    {p:"Hoe lees je رَبَّنَا in de goede volgorde?",
     a:"rab-ba-nā: de b sluit de eerste lettergreep af en begint de tweede lettergreep",
     w:["ra-ba-nā: de b klinkt één keer en de shadda maakt alleen de klinker iets langer",
        "rab-nā: de b klinkt één keer en de shadda zorgt dat de a ervoor wegvalt",
        "ra-ban-nā: de n wordt dubbel, want de shadda verhuist naar de letter ernaast"],
     c:3,e:"De shadda zet de b twee keer neer: rab-ba. Daarna volgt nā."},
    {p:"Waarom blijft de shadda ook in gewone Arabische tekst staan?",
     a:"Een lezer kan de klinkers raden, maar niet of een letter dubbel is, en dat kan een ander woord maken",
     w:["Een lezer kan niet raden of een letter dubbel is, maar dat verandert nooit de betekenis van het woord",
        "Een lezer kan de klinkers niet raden, maar de shadda laat alleen zien waar je een pauze moet maken",
        "Een lezer kan de klinkers raden, maar de shadda wordt alleen in de Koran in gewone tekst gebruikt"],
     c:1,e:"De shadda is het klinkerteken dat in gewone tekst het vaakst blijft staan. Een dubbele letter kun je niet raden en ze kan een ander woord geven."}
  ]
});

kidMerge("l5",{
  wrap:true,
  lead:"Aan het eind van een woord staan soms twee klinkertekens boven of onder elkaar. Dat heet tanwīn. Je leest dan de klinker en daarna een n-klank.",
  goals:["de drie vormen van tanwīn herkennen en lezen als -un, -an en -in","uitleggen waarom de n niet als letter wordt geschreven","uitleggen waarom bij -an vaak een alif staat"],
  watchH:"Eerst: wat is tanwīn?",
  watchIntro:"Een korte samenvatting van wat je zo gaat leren.",
  watchHTML:sumList([
    ["Dubbele tekens.","Twee tekens op de laatste letter geven een eindklank met een n. Een dubbele ḍamma geeft -un, een dubbele fatḥa geeft -an en een dubbele kasra geeft -in."],
    ["Alleen aan het eind.","Tanwīn staat alleen op de laatste letter van een woord."],
    ["De n is geen letter.","Je hoort een n-klank, maar je ziet geen ن. Het teken doet dat werk."],
    ["Waarom.","Tanwīn hoort bij woorden met \"een\", zoals \"een boek\". Wat dat precies betekent, leer je later."]
  ],"Wat er gebeurt als je op zo'n woord stopt, leer je later in de route."),
  idea:'<h2>Het idee: de klinker en dan een n</h2><p class="intro">Tanwīn betekent letterlijk: een n toevoegen. Het eindteken is een klinker die je dubbel ziet en met een n erachter uitspreekt.</p>'
    +sdefs([
      ["بٌ","Dubbele ḍamma","Twee krulletjes boven de laatste letter. Je leest -un, zoals \"oen\". بٌ = bun."],
      ["بً","Dubbele fatḥa","Twee streepjes boven de laatste letter. Je leest -an. بً = ban."],
      ["بٍ","Dubbele kasra","Twee streepjes onder de laatste letter. Je leest -in. بٍ = bin."]
    ])
    +sxrow([["كِتَابٌ","كِتَابٌ","kitābun"],["كِتَابًا","كِتَابًا","kitāban"],["كِتَابٍ","كِتَابٍ","kitābin"],["بَيْتٌ","بَيْتٌ","baytun"],["بَيْتًا","بَيْتًا","baytan"],["بَيْتٍ","بَيْتٍ","baytin"]])
    +'<p class="small">'+SNOTE+'</p>',
  areas:`
  <h2>Drie regels</h2>
  <p class="intro">Bij elke regel lees je ook waarom.</p>

  <article class="rule" id="s5-drie">
    <div class="rule-head"><div><h3>Drie vormen, drie eindklanken</h3><p class="gloss">-un, -an en -in</p></div><span class="ar" lang="ar">تَنْوِين</span></div>
    <div class="rule-body">
      <ol class="pts">
        <li><span class="ar" lang="ar">بٌ</span><span>Dubbele ḍamma: -un.</span></li>
        <li><span class="ar" lang="ar">بً</span><span>Dubbele fatḥa: -an.</span></li>
        <li><span class="ar" lang="ar">بٍ</span><span>Dubbele kasra: -in.</span></li>
      </ol>
      <div class="vf"><p class="ar" lang="ar">كِتَا<u>بٌ</u></p><p class="cap">kitābun, een boek · dubbele ḍamma</p></div>
      <div class="vf"><p class="ar" lang="ar">رَجُ<u>لٍ</u></p><p class="cap">rajulin, van een man · dubbele kasra</p></div>
      <div class="why"><h4>Waarom drie</h4><p>De drie klinkers uit les 3 kunnen ook aan het eind van een woord staan. Met tanwīn komt er dan een n bij. De drie vormen zijn dus gewoon de klinkers die je kent, maar dubbel geschreven.</p></div>
    </div>
  </article>

  <article class="rule" id="s5-alif">
    <div class="rule-head"><div><h3>Bij -an staat vaak een alif</h3><p class="gloss">een alif zonder eigen klank</p></div><span class="ar" lang="ar">كِتَابًا</span></div>
    <div class="rule-body">
      <p>De dubbele fatḥa staat meestal op een letter met een alif erachter: ـًا. Je leest -an. De alif heeft hier geen eigen klank. Ze is een drager: een letter die bij het teken staat, maar zelf niet klinkt. Ze hoort bij de spelling.</p>
      <div class="vf"><p class="ar" lang="ar">رَجُ<u>لًا</u></p><p class="cap">rajulan, een man · dubbele fatḥa met een alif</p></div>
      <div class="why"><h4>Waarom een alif</h4><p>In de gewone spelling schrijf je de dubbele fatḥa met een alif erachter. De alif hoort dus vast bij het woordbeeld. Ze verandert de klank niet: je leest -an en geen lange aa.</p></div>
    </div>
  </article>

  <article class="rule" id="s5-n">
    <div class="rule-head"><div><h3>De n is geen letter</h3><p class="gloss">een teken, geen ن</p></div><span class="ar" lang="ar">نُون</span></div>
    <div class="rule-body">
      <p>Je hoort een n, maar je ziet geen ن. De klank zit in het eindteken. Een woord met tanwīn is daarom korter geschreven dan het klinkt.</p>
      <div class="vf"><p class="ar" lang="ar">بَيْ<u>تٍ</u></p><p class="cap">baytin, van een huis · de n zit in de dubbele kasra</p></div>
      <div class="why"><h4>Waarom geen letter</h4><p>In het Arabisch schrijf je de uitgangen van woorden als klinkertekens en niet als letters van het woord zelf. Zo blijven de letters van het woord hetzelfde en verandert alleen het eindteken. Bij tanwīn is dat ook zo.</p></div>
      <p class="warn"><strong>Let op:</strong> stop je op een woord met tanwīn, dan klinkt het anders dan hier. Dat leer je later in de route.</p>
    </div>
  </article>
`,
  practice:{h:"Hoe eindigt dit woord?",intro:"Kijk naar het eindteken van het woord. Kies de eindklank.",
    items:[
      {hint:"Twee krulletjes boven de laatste letter.",why:"Een dubbele ḍamma geeft -un."},
      {hint:"Twee streepjes onder de laatste letter.",why:"Een dubbele kasra geeft -in."},
      {hint:"Twee streepjes boven de letter, met een alif erachter.",why:"Een dubbele fatḥa met een alif geeft -an."},
      {hint:"Eén enkel teken op de laatste letter.",why:"Eén fatḥa is geen tanwīn. De laatste letter heeft alleen een korte a."},
      {hint:"Twee krulletjes boven de laatste letter.",why:"Een dubbele ḍamma geeft -un."},
      {hint:"Twee streepjes onder de laatste letter.",why:"Een dubbele kasra geeft -in."}
    ]},
  quiz:[
    {p:"Wat leest een Arabische lezer bij een dubbel klinkerteken aan het eind van een woord?",
     a:"Een korte klinker en daarna een n-klank, dus -un, -an of -in",
     w:["Een lange klinker en daarna een n-klank, dus -uun, -aan of -iin",
        "Een korte klinker zonder n-klank, omdat de dubbele tekens alleen versiering zijn",
        "Een korte klinker en daarna een m-klank, dus -um, -am of -im"],
     c:0,e:"Tanwīn betekent letterlijk een n toevoegen. De dubbele klinker lees je als klinker plus n."},
    {p:"Waarom schrijf je de n van tanwīn niet als letter ن?",
     a:"De eindklank schrijf je als klinkerteken en niet als letter van het woord zelf",
     w:["De eindklank spreek je niet uit, daarom schrijf je er ook geen letter voor",
        "De eindklank schrijf je als een ن, maar dan heel klein boven het woord heen",
        "De eindklank komt alleen in de Koran voor, dus daar bestaat geen aparte letter voor"],
     c:2,e:"De uitgang van het woord staat als klinkerteken bij de laatste letter. De n zit dus in het teken."},
    {p:"Welk teken hoort bij -in?",
     a:"De dubbele kasra: twee streepjes onder de laatste letter",
     w:["De dubbele fatḥa: twee streepjes boven de laatste letter",
        "De dubbele ḍamma: twee krulletjes boven de laatste letter",
        "De dubbele kasra: twee streepjes boven de laatste letter"],
     c:1,e:"Een kasra staat onder de letter. De dubbele kasra geeft -in."},
    {p:"Wat doet de alif bij ـًا in een woord zoals كِتَابًا?",
     a:"Ze hoort bij de spelling van -an en klinkt niet als een aparte lange klinker",
     w:["Ze hoort bij de spelling van -un en klinkt niet als een aparte lange klinker",
        "Ze maakt van de klank -an een lange aa, zodat het woord langer klinkt dan zonder alif",
        "Ze laat zien dat het woord een werkwoord is en klinkt als een extra lange klank"],
     c:3,e:"De dubbele fatḥa schrijf je meestal met een alif. De alif verandert de klank niet: je leest -an."},
    {p:"Hoe lees je كَتَبَ (kataba) met één fatḥa op de laatste letter?",
     a:"Zonder n-klank, want één fatḥa is geen tanwīn en geeft alleen een korte a",
     w:["Met een n-klank, want elke fatḥa aan het eind van een woord is een tanwīn",
        "Met een n-klank, want de laatste letter van elk woord krijgt altijd een n-klank",
        "Zonder n-klank, want één fatḥa aan het eind geeft altijd een lange aa"],
     c:0,e:"Tanwīn heeft twee tekens. Eén fatḥa is een gewone korte klinker."}
  ]
});

kidMerge("l7",{
  wrap:true,
  lead:"Een paar tekens zie je vaak en lees je snel verkeerd: de hamza met haar dragers, de alif met een golfje en twee letters aan het eind van een woord.",
  goals:["de hamza herkennen, alleen of op een alif, wāw of yā'","uitleggen waarom de hamza een bepaalde drager krijgt","de ة en de ى aan het eind van een woord goed lezen"],
  watchH:"Eerst: wat is de hamza?",
  watchIntro:"Een korte samenvatting van wat je zo gaat leren.",
  watchHTML:sumList([
    ["Keelstop.","De hamza (ء) is een korte stop in je keel. Je hoort hem in het Nederlands tussen \"zee\" en \"eend\"."],
    ["Dragers.","De hamza staat alleen, of op een alif (أ of إ), een wāw (ؤ) of een yā' zonder puntjes (ئ)."],
    ["Alif met golfje.","آ is een hamza met een lange aa."],
    ["Twee eindletters.","Aan het eind van een woord staat soms een ة (een tā') of een ى (een lange aa). Ze lijken op andere letters."]
  ]),
  idea:'<h2>Het idee: een klein teken met veel vormen</h2><p class="intro">De hamza is een medeklinker en heeft geen vaste vorm. Ze staat op de letter die bij haar klinker past.</p>'
    +sdefs([
      ["ء","Hamza","Een klein teken met een kopje. Een korte stop in je keel. Alleen of op een drager."],
      ["أ إ","Hamza op een alif","Boven de alif bij een fatḥa of ḍamma. Onder de alif bij een kasra."],
      ["ؤ","Hamza op een wāw","Een wāw met een hamza erop. Hoort bij een ḍamma."],
      ["ئ","Hamza op een yā'","Een yā' zonder puntjes, met een hamza erop. Hoort bij een kasra."],
      ["آ","Alif met een golfje","Een hamza en een lange aa in één teken."],
      ["ة","Tā' marbūṭa","Een tā' aan het eind van een woord. Ze is geschreven als een hā' met twee punten."],
      ["ى","Alif maqṣūra","Een yā' zonder puntjes aan het eind van een woord. Je leest een lange aa."]
    ])
    +sxrow([["أَحْمَد","أَحْمَد","aḥmad"],["بِئْر","بِئْر","bi'r"],["سُؤَال","سُؤَال","su'āl"],["رَأْس","رَأْس","ra's"],["آمَنَ","آمَنَ","āmana"],["رَحْمَة","رَحْمَة","raḥma"],["عَلَى","عَلَى","ʿalā"]])
    +'<p class="small">'+SNOTE+'</p>',
  areas:`
  <h2>Vijf regels</h2>
  <p class="intro">Bij elke regel lees je ook waarom.</p>

  <article class="rule" id="s7-hamza">
    <div class="rule-head"><div><h3>De hamza zelf</h3><p class="gloss"><bdi class="arl" lang="ar">ء</bdi></p></div><span class="ar" lang="ar">هَمْزَة</span></div>
    <div class="rule-body">
      <p>De hamza is een korte stop in je keel. Zeg \"zee-eend\" en voel hoe je keel even dichtgaat voor de e van \"eend\". Dat is de hamza. Ze is een medeklinker en krijgt, net als andere letters, een klinker of een sukūn.</p>
      <div class="vf"><p class="ar" lang="ar"><u>أَ</u>حْمَد</p><p class="cap">aḥmad · een alif met hamza aan het begin van een woord</p></div>
      <div class="why"><h4>Waarom zo'n klein teken</h4><p>De hamza is een klein teken met een kopje. De ʿayn en de hamza komen allebei uit je keel. Een alif met hamza aan het begin laat zien dat het woord begint met de keelstop. De alif is dus niet alleen een klinker.</p></div>
    </div>
  </article>

  <article class="rule" id="s7-drager">
    <div class="rule-head"><div><h3>De drager: alif, wāw of yā'</h3><p class="gloss">de sterkste klinker wint</p></div><span class="ar" lang="ar">كُرْسِيّ</span></div>
    <div class="rule-body">
      <p>De hamza staat vaak op een drager: een letter waar ze op zit, als een stoeltje. Het Arabische woord kursī betekent stoel. Midden in een woord kiest de hamza de drager die past bij de sterkste klinker in de buurt: die van de hamza zelf of die van de letter ervoor. De volgorde van sterk naar zwak is kasra, ḍamma, fatḥa.</p>
      <ol class="pts">
        <li><span class="ar" lang="ar">ئ</span><span>Kasra: een yā' zonder puntjes. بِئْر bi'r, put.</span></li>
        <li><span class="ar" lang="ar">ؤ</span><span>Ḍamma: een wāw. سُؤَال su'āl, vraag.</span></li>
        <li><span class="ar" lang="ar">أ</span><span>Fatḥa: een alif. رَأْس ra's, hoofd.</span></li>
      </ol>
      <div class="vf"><p class="ar" lang="ar">بِ<u>ئْ</u>ر</p><p class="cap">bi'r, put · kasra, dus een yā'</p></div>
      <div class="vf"><p class="ar" lang="ar">سُ<u>ؤَ</u>ال</p><p class="cap">su'āl, vraag · ḍamma, dus een wāw</p></div>
      <div class="why"><h4>Waarom deze volgorde</h4><p>De drager past bij de klank: de yā' bij de i (kasra), de wāw bij de oe (ḍamma) en de alif bij de a (fatḥa). Dat zijn dezelfde drie letters als bij de lange klinkers. De hamza heeft zelf geen klinkerletter, dus ze leent die van de sterkste klinker. Aan het eind van een woord staat ze alleen, na een lange klinker of een sukūn, zoals in سَمَاء samā', hemel. De regel van de sterkste klinker staat in Qawāʿid al-Imlāʾ van ʿAbd as-Salām Hārūn. Waarom dat zo is, hebben we in deze route bedacht om het te onthouden. Het is geen overlevering.</p></div>
    </div>
  </article>

  <article class="rule" id="s7-golfje">
    <div class="rule-head"><div><h3>De alif met een golfje</h3><p class="gloss"><bdi class="arl" lang="ar">آ</bdi></p></div><span class="ar" lang="ar">آمَنَ</span></div>
    <div class="rule-body">
      <p>آ is een hamza met daarna een lange aa. آمَنَ is āmana: hij geloofde. Je zegt eerst de keelstop en dan de lange aa.</p>
      <div class="vf"><p class="ar" lang="ar"><u>آ</u>مَنَ</p><p class="cap">āmana, hij geloofde · hamza en lange aa</p></div>
      <div class="why"><h4>Waarom een golfje</h4><p>Een hamza met een fatḥa, direct gevolgd door een lange aa, geeft twee alifs naast elkaar. Het schrift maakt daar één alif met een golfje van. Je ziet dus één teken, maar je leest twee klanken. Dit hebben we in deze route bedacht om het te onthouden. Het is geen overlevering.</p></div>
    </div>
  </article>

  <article class="rule" id="s7-ta">
    <div class="rule-head"><div><h3>De ة aan het eind</h3><p class="gloss">een tā', geen hā'</p></div><span class="ar" lang="ar">تَاء مَرْبُوطَة</span></div>
    <div class="rule-body">
      <p>Aan het eind van een woord kan een ة staan. Dat is een tā' in de vorm van een hā' met twee punten erboven. Ze staat vaak aan het eind van woorden voor vrouwelijke dingen. Stop je op het woord, dan klinkt ze als een zachte -a. Lees je door met een klinker erachter, dan klinkt ze als een t.</p>
      <div class="vf"><p class="ar" lang="ar">رَحْمَ<u>ة</u></p><p class="cap">raḥma, barmhartigheid · de ة klinkt aan het eind als -a</p></div>
      <div class="why"><h4>Waarom twee punten</h4><p>Zonder de twee punten zou het een ه zijn. De punten laten zien dat het een tā' is. De naam betekent vastgebonden tā': de tā' heeft hier de vorm van een gesloten hā'.</p></div>
    </div>
  </article>

  <article class="rule" id="s7-maqsura">
    <div class="rule-head"><div><h3>De ى aan het eind</h3><p class="gloss">een lange aa</p></div><span class="ar" lang="ar">أَلِف مَقْصُورَة</span></div>
    <div class="rule-body">
      <p>Aan het eind van een woord kan een yā' zonder puntjes staan, met een fatḥa ervoor. Je leest een lange aa. عَلَى is ʿalā: op.</p>
      <div class="vf"><p class="ar" lang="ar">عَلَ<u>ى</u></p><p class="cap">ʿalā, op · een lange aa</p></div>
      <div class="why"><h4>Waarom zonder puntjes</h4><p>Een yā' met twee punten eronder is een gewone yā'. Dezelfde vorm zonder punten is een ى, en die geeft een lange aa. De puntjes maken dus het verschil tussen ie en aa.</p></div>
    </div>
  </article>
`,
  practice:{h:"Welk teken is dit?",intro:"Kijk naar het rode teken en lees de vraag erboven.",
    items:[
      {hint:"Het teken heeft een ḍamma.",why:"Een ḍamma hoort bij de wāw."},
      {hint:"Er staat een kasra bij de letter ervoor.",why:"Een kasra hoort bij de yā'."},
      {hint:"De hamza staat aan het begin van het woord.",why:"Een fatḥa hoort bij de alif."},
      {hint:"Ze staat achter een lange aa, aan het eind.",why:"Na een lange klinker aan het eind staat de hamza alleen."},
      {hint:"Een hā'-vorm met twee punten.",why:"Een hā'-vorm met twee punten is een tā' aan het eind van een woord."},
      {hint:"Een yā' zonder puntjes, met een fatḥa ervoor.",why:"Een yā' zonder puntjes aan het eind geeft een lange aa."}
    ]},
  quiz:[
    {p:"Wat is de hamza?",
     a:"Een medeklinker: een korte stop in je keel, geschreven alleen of op een alif, wāw of yā'",
     w:["Een klinker: een korte a die altijd op een alif, wāw of yā' staat en nooit alleen",
        "Een medeklinker: een lange keelklank die in het Nederlands geen enkele tegenhanger heeft",
        "Een klinker: een teken dat een korte klinker langer maakt en altijd op de alif staat"],
     c:0,e:"De hamza is een medeklinker: een korte stop in je keel. Ze staat alleen, of op een alif, wāw of yā'."},
    {p:"Welke drager krijgt een hamza bij een kasra?",
     a:"Een yā' zonder puntjes, want de kasra is de sterkste klinker en past bij de yā'",
     w:["Een wāw, want de kasra is de zwakste klinker en past daarom bij de wāw",
        "Een alif, want de kasra is de sterkste klinker en past daarom bij de alif",
        "Geen drager, want de kasra is de sterkste klinker en laat de hamza alleen staan"],
     c:2,e:"De drager past bij de klank: de yā' bij de i. Een kasra is ook de sterkste klinker."},
    {p:"Wat staat er in آمَنَ?",
     a:"Een hamza gevolgd door een lange aa, samengevoegd tot één alif met een golfje",
     w:["Een lange aa gevolgd door een hamza, samengevoegd tot één alif met een golfje",
        "Een hamza gevolgd door een korte a, samengevoegd tot één alif met een golfje",
        "Twee lange aa's achter elkaar, samengevoegd tot één alif met een golfje"],
     c:1,e:"De alif met een golfje is een hamza met een lange aa. Je zegt eerst de keelstop en dan de lange aa."},
    {p:"Wat is het verschil tussen ة en ه?",
     a:"De ة heeft twee punten en is een tā' aan het eind van een woord, de ه heeft geen punten",
     w:["De ة heeft geen punten en is een tā' aan het eind van een woord, de ه heeft twee punten",
        "De ة heeft twee punten en is een hā' aan het eind van een woord, de ه is een tā'",
        "De ة heeft één punt en is een tā' aan het eind van een woord, de ه heeft geen punt"],
     c:3,e:"De twee punten maken van de gesloten hā'-vorm een tā'. Zonder punten is het een ه."},
    {p:"Hoe lees je de ى aan het eind van عَلَى?",
     a:"Als een lange aa, ook al lijkt ze op een yā' zonder puntjes",
     w:["Als een lange ie, want ze lijkt op een yā' en klinkt daarom ook als een yā'",
        "Als een korte a, want ze heeft een fatḥa ervoor en is daarom altijd kort",
        "Als een t-klank, want ze lijkt op een ة en klinkt daarom ook als een tā'"],
     c:0,e:"Een yā' zonder puntjes aan het eind geeft een lange aa. De puntjes bepalen het verschil tussen ie en aa."}
  ]
});

kidMerge("l8",{
  wrap:true,
  lead:"Het lidwoord \"de\" of \"het\" is in het Arabisch ال. Soms klinkt de lām en soms niet. Dat hangt af van de letter die erna komt: een zonneletter of een maanletter.",
  goals:["de zonneletters en de maanletters herkennen","ال goed lezen, met of zonder klinkende lām","uitleggen wanneer de alif van het lidwoord klinkt en wanneer niet"],
  watchH:"Eerst: wat is het lidwoord?",
  watchIntro:"Een korte samenvatting van wat je zo gaat leren.",
  watchHTML:sumList([
    ["Het lidwoord.","ال staat vast aan het begin van het woord en betekent \"de\" of \"het\". Je leest al."],
    ["Twee groepen.","De 28 letters zijn verdeeld in twee groepen van veertien: zonneletters en maanletters."],
    ["Zon of maan.","Na een zonneletter klinkt de lām niet en klinkt de zonneletter dubbel. Na een maanletter klinkt de lām gewoon."],
    ["De alif.","De alif van ال klinkt alleen als je met het woord begint. Na een ander woord klinkt hij niet."]
  ]),
  idea:'<h2>Het idee: zon en maan</h2><p class="intro">De namen komen van twee woorden. Bij الشَّمْس, de zon, klinkt de lām niet. Bij الْقَمَر, de maan, klinkt ze wel.</p>'
    +'<h3 class="sub-h">De veertien zonneletters</h3>'
    +'<div class="chips ar" lang="ar" style="direction:ltr;justify-content:center"><b>ت</b><b>ث</b><b>د</b><b>ذ</b><b>ر</b><b>ز</b><b>س</b><b>ش</b><b>ص</b><b>ض</b><b>ط</b><b>ظ</b><b>ل</b><b>ن</b></div>'
    +'<h3 class="sub-h">De veertien maanletters</h3>'
    +'<div class="chips ar" lang="ar" style="direction:ltr;justify-content:center"><b>ا</b><b>ب</b><b>ج</b><b>ح</b><b>خ</b><b>ع</b><b>غ</b><b>ف</b><b>ق</b><b>ك</b><b>م</b><b>ه</b><b>و</b><b>ي</b></div>'
    +sxrow([["الشَّمْس","الشَّمْس","ash-shams"],["الْقَمَر","الْقَمَر","al-qamar"],["النَّاس","النَّاس","an-nās"],["الْكِتَاب","الْكِتَاب","al-kitāb"]])
    +'<p class="small">'+SNOTE+'</p>',
  areas:`
  <h2>Drie regels</h2>
  <p class="intro">Bij elke regel lees je ook waarom.</p>

  <article class="rule" id="s8-maan">
    <div class="rule-head"><div><h3>Na een maanletter klinkt de lām</h3><p class="gloss">al- en dan het woord</p></div><span class="ar" lang="ar">الْقَمَر</span></div>
    <div class="rule-body">
      <p>Staat er na ال een maanletter, dan lees je al en daarna het woord. In een tekst met klinkers staat er een sukūn op de lām.</p>
      <div class="vf"><p class="ar" lang="ar"><u>الْ</u>قَمَر</p><p class="cap">al-qamar, de maan · de lām klinkt</p></div>
      <div class="vf"><p class="ar" lang="ar"><u>الْ</u>كِتَاب</p><p class="cap">al-kitāb, het boek · de lām klinkt</p></div>
      <div class="why"><h4>Waarom klinkt ze hier</h4><p>Bij een maanletter ligt de plek van de letter ver van de plek van de lām. Dan kun je allebei de klanken gewoon na elkaar zeggen en hoef je niets te veranderen.</p></div>
    </div>
  </article>

  <article class="rule" id="s8-zon">
    <div class="rule-head"><div><h3>Na een zonneletter klinkt de lām niet</h3><p class="gloss">de letter wordt dubbel</p></div><span class="ar" lang="ar">الشَّمْس</span></div>
    <div class="rule-body">
      <p>Staat er na ال een zonneletter, dan schrijf je de lām wel, maar lees je haar niet. De zonneletter klinkt dubbel. In een tekst met klinkers staat er een shadda op de zonneletter.</p>
      <div class="vf"><p class="ar" lang="ar"><u>الشَّ</u>مْس</p><p class="cap">ash-shams, de zon · geen lām, wel een dubbele sh</p></div>
      <div class="vf"><p class="ar" lang="ar"><u>الرَّ</u>حْمَن</p><p class="cap">ar-raḥmān, de Barmhartige · geen lām, wel een dubbele r</p></div>
      <div class="why"><h4>Waarom valt de lām weg</h4><p>De Tuḥfa noemt de veertien zonneletters en de veertien maanletters, maar geeft de reden niet. Bij الشَّمْس hoor je daarom ash-shams en geen al-shams. Dat de lām samensmelt met de volgende letter, omdat die letters dicht bij de ل liggen: dat hebben we in deze route bedacht om het te onthouden. Het is geen overlevering.</p></div>
    </div>
  </article>

  <article class="rule" id="s8-wasl">
    <div class="rule-head"><div><h3>De alif van het lidwoord</h3><p class="gloss">hamzat al-waṣl</p></div><span class="ar" lang="ar">هَمْزَةُ الْوَصْل</span></div>
    <div class="rule-body">
      <p>De alif van ال is een hamzat al-waṣl: een verbindingsalif. Begin je met het woord, dan klinkt ze als een a: al-bayt. Lees je door na een ander woord, dan klinkt ze niet. Je zegt dan de klinker van het woord ervoor en gaat meteen door met de lām: bābu l-bayt.</p>
      <div class="vf"><p class="ar" lang="ar">بَابُ <u>ا</u>لْبَيْتِ</p><p class="cap">bābu l-bayt, de deur van het huis · de alif klinkt niet</p></div>
      <div class="vf"><p class="ar" lang="ar"><u>ا</u>لْبَيْتُ</p><p class="cap">al-bayt, het huis · de alif klinkt aan het begin</p></div>
      <div class="why"><h4>Waarom soms niet</h4><p>Een Arabisch woord begint niet met twee medeklinkers achter elkaar. Aan het begin heeft de lām daarom een alif als steun nodig. Na een ander woord helpt de klinker van dat woord al, dus de alif is niet nodig. Waṣl betekent verbinding: de alif is er om te verbinden.</p></div>
    </div>
  </article>
`,
  practice:{h:"Hoe lees je het lidwoord?",intro:"Kijk of het woord begint met een zonneletter of een maanletter. Kies dan hoe je het leest.",
    items:[
      {hint:"De ش is een zonneletter.",why:"Na een zonneletter valt de lām weg en klinkt de letter dubbel."},
      {hint:"De ق is een maanletter. Op de lām staat een sukūn.",why:"Na een maanletter klinkt de lām gewoon."},
      {hint:"De ن is een zonneletter.",why:"De nūn is een zonneletter, dus an-nās."},
      {hint:"De ك is een maanletter.",why:"De kāf is een maanletter, dus al-kitāb."},
      {hint:"De ر is een zonneletter.",why:"De rā' is een zonneletter, dus ar-raḥmān."},
      {hint:"Er staat een ander woord voor ال.",why:"Na een ander woord klinkt de alif van het lidwoord niet."}
    ]},
  quiz:[
    {p:"Waarom heten ze zonneletters en maanletters?",
     a:"Naar de woorden zon en maan: bij الشَّمْس valt de lām weg en bij الْقَمَر klinkt ze gewoon",
     w:["Naar de woorden zon en maan: bij الشَّمْس klinkt de lām gewoon en bij الْقَمَر valt ze weg",
        "Naar de stand van de zon en de maan: de letters lees je alleen overdag of alleen 's nachts",
        "Naar de plaats op de bladzijde: zonneletters staan bovenaan en maanletters staan onderaan"],
     c:1,e:"Bij الشَّمْس, de zon, valt de lām weg. Bij الْقَمَر, de maan, klinkt ze gewoon."},
    {p:"Wat hoor je als je الشَّمْس leest?",
     a:"Ash-shams: de lām spreek je niet uit en de sh klinkt dubbel",
     w:["Al-shams: de lām klinkt gewoon en de sh klinkt maar enkel",
        "Ash-shams: de lām klinkt gewoon en de sh klinkt dubbel erna",
        "Al-shams: de lām spreek je niet uit en de sh klinkt enkel"],
     c:0,e:"Bij een zonneletter valt de lām weg en klinkt de zonneletter dubbel. Waarom dat zo is, hebben we bedacht om het te onthouden."},
    {p:"Welk teken staat in een tekst met klinkers op een zonneletter na het lidwoord?",
     a:"Een shadda op de zonneletter, en de lām krijgt geen teken",
     w:["Een sukūn op de zonneletter, en de lām krijgt geen teken",
        "Een shadda op de lām, en de zonneletter krijgt geen teken",
        "Een sukūn op de lām, en de zonneletter krijgt een shadda"],
     c:2,e:"De zonneletter klinkt dubbel, dus ze krijgt een shadda. De lām lees je niet en krijgt geen teken."},
    {p:"Hoe lees je الْكِتَاب, en waarom?",
     a:"al-kitāb: de lām klinkt, want de ك is een maanletter",
     w:["ak-kitāb: de lām wordt een k, want de ك is een zonneletter",
        "al-kitāb: de lām klinkt, want de ك is een zonneletter",
        "ak-kitāb: de lām wordt een k, want de ك is een maanletter"],
     c:3,e:"De ك is een maanletter. Daarom klinkt de lām gewoon: al-kitāb."},
    {p:"Wanneer klinkt de alif van het lidwoord?",
     a:"Alleen als je met het woord begint, en niet als je doorleest na een ander woord",
     w:["Alleen als je doorleest na een ander woord, en niet als je met het woord begint",
        "Altijd, ook als je doorleest na een ander woord, want de alif heeft een vaste klank",
        "Nooit, want de alif van het lidwoord schrijf je wel, maar die lees je niet"],
     c:1,e:"De alif is een verbindingsalif. Ze helpt alleen bij het begin. Na een ander woord helpt de klinker van dat woord al."}
  ]
});

kidMerge("l9",{
  wrap:true,
  lead:"De mushaf is de geschreven Koran. Hij gebruikt de letters en klinkers die je kent, met kleine tekens erbovenop. Je leert de belangrijkste lezen, zodat een bladzijde je niet meer afschrikt.",
  goals:["de kleine alif, de verbindingsalif en de stille letter herkennen","de losse letters aan het begin van soera's lezen","de tekens voor het einde van een vers, een rubʿ al-ḥizb en een knielbuiging herkennen"],
  watchH:"Eerst: wat is anders in de mushaf?",
  watchIntro:"Een korte samenvatting van wat je zo gaat leren.",
  watchHTML:sumList([
    ["Woorden.","Een soera is een hoofdstuk van de Koran. Een vers is een stukje van een soera. De Koran is ook verdeeld in dertig delen, de juz'. Een hizb is de helft van een juz'."],
    ["Kleine alif.","Een klein streepje boven een letter is een lange aa, op een plek waar geen alif is geschreven."],
    ["Stille letters.","Een klein rond cirkeltje op een letter betekent: deze letter lees je niet."],
    ["Losse letters.","Sommige soera's beginnen met losse letters. Je leest ze bij hun naam."],
    ["Tekens voor de bladzijde.","Er zijn tekens voor het einde van een vers, voor een rubʿ al-ḥizb en voor een knielbuiging."]
  ],"De tekens voor stoppen en de kleine tekens voor tajweedregels komen later in de route."),
  idea:'<h2>Het idee: dezelfde letters, meer tekens</h2><p class="intro">De mushaf is geschreven in de oude spelling van de Koran. Staat er een letter niet in de oude spelling, dan staat er nu soms een klein teken.</p>'
    +sdefs([
      ["هَٰذَا","Kleine alif","Een klein rechtop streepje boven de letter. Een lange aa. Hier: hāthā, dit."],
      ["ٱلْ","Verbindingsalif","Een alif met een klein teken erboven. Hij klinkt alleen aan het begin, zoals je in de vorige les leerde."],
      ["قَالُوا۟","Stille letter","Een klein rond cirkeltje boven een letter. De letter staat er, maar je leest haar niet. Hier is dat de laatste alif."],
      ["الٓمٓ","Losse letters","Letters aan het begin van een soera. Je leest ze bij hun naam, niet als woord."],
      ["۩","Knielbuiging","Een teken bij een vers waar een knielbuiging (sajda) hoort."],
      ["۞","Rubʿ al-ḥizb","Een teken voor het begin van een deel van een sectie van de Koran."]
    ])
    +sxrow([["هَٰذَا","هَٰذَا","hādhā"],["ٱلرَّحْمَٰن","ٱلرَّحْمَٰن","ar-raḥmān"],["قَالُوا۟","قَالُوا","qālū"],["الٓمٓ","أَلِفْ لَامْ مِيمْ","alif lām mīm"]])
    +'<p class="small">'+SNOTE+'</p>',
  areas:`
  <h2>Vier regels</h2>
  <p class="intro">Bij elke regel lees je ook waarom.</p>

  <article class="rule" id="s9-alif">
    <div class="rule-head"><div><h3>De kleine alif en de verbindingsalif</h3><p class="gloss">twee soorten alif</p></div><span class="ar" lang="ar">أَلِف</span></div>
    <div class="rule-body">
      <ol class="pts">
        <li><span class="ar" lang="ar">هَٰ</span><span>Kleine alif: een lange aa, zonder alif ernaast geschreven.</span></li>
        <li><span class="ar" lang="ar">ٱ</span><span>Verbindingsalif: klinkt alleen aan het begin, zoals bij het lidwoord.</span></li>
      </ol>
      <div class="vf"><p class="ar" lang="ar">ٱلرَّحْ<u>مَٰ</u>ن</p><p class="cap">ar-raḥmān · een kleine alif na de م</p></div>
      <div class="why"><h4>Waarom een klein teken</h4><p>Een klein teken laat zien dat er in de oude spelling geen letter is geschreven. Waarom men de alif toen wegliet, laat ik aan je docent. De verbindingsalif heet in Unicode de alef waṣla.</p></div>
    </div>
  </article>

  <article class="rule" id="s9-stil">
    <div class="rule-head"><div><h3>Het cirkeltje: de letter die je niet leest</h3><p class="gloss">geschreven, niet gelezen</p></div><span class="ar" lang="ar">قَالُوا</span></div>
    <div class="rule-body">
      <p>Een klein rond cirkeltje boven een letter betekent dat je die letter niet leest. In de Madīna-mushaf heeft de sukūn uit les 3 de vorm van een klein open hoofdje, een kleine khā' zonder punt. Zo kun je de twee tekens uit elkaar houden.</p>
      <ol class="pts">
        <li><span class="ar" lang="ar">۟</span><span>Een klein rond cirkeltje: de letter lees je niet.</span></li>
        <li><span class="ar" lang="ar">ۡ</span><span>Een klein open hoofdje: de letter heeft geen klinker, zoals bij de sukūn.</span></li>
      </ol>
      <div class="vf"><p class="ar" lang="ar">قَالُو<u>ا۟</u></p><p class="cap">qālū, zij zeiden · de alif lees je niet</p></div>
      <div class="why"><h4>Waarom twee soorten cirkels</h4><p>Een stille letter en een letter met sukūn zijn twee verschillende dingen. Bij de eerste valt de letter weg. Bij de tweede klinkt de letter zonder klinker. In Unicode zijn het twee aparte tekens: het kleine ronde nulletje en het kleine hoofdje van de khā' zonder punt.</p></div>
    </div>
  </article>

  <article class="rule" id="s9-losse">
    <div class="rule-head"><div><h3>De losse letters</h3><p class="gloss">aan het begin van soera's</p></div><span class="ar" lang="ar">الٓمٓ</span></div>
    <div class="rule-body">
      <p>Negenentwintig soera's beginnen met een of meer losse letters, zoals الٓمٓ. Je leest ze bij hun naam: alif, lām, mīm. Je leest ze dus niet als een woord.</p>
      <div class="vf"><p class="ar" lang="ar"><u>الٓمٓ</u></p><p class="cap">alif lām mīm · drie letters, bij hun naam gelezen</p></div>
      <div class="why"><h4>Waarom bij hun naam</h4><p>Het zijn letters en geen woorden. Maʿārif al-Qurʾān zegt dat elke letter apart wordt uitgesproken, en Ibn Kathīr geeft ze weer als Alif Lām Mīm. Wat ze betekenen, hoort niet bij deze les. Je leert hier alleen hoe je ze leest.</p></div>
    </div>
  </article>

  <article class="rule" id="s9-bladzijde">
    <div class="rule-head"><div><h3>Tekens voor de bladzijde</h3><p class="gloss">vers, hizb en knielbuiging</p></div><span class="ar" lang="ar">عَلَامَات</span></div>
    <div class="rule-body">
      <ol class="pts">
        <li><span class="ar" lang="ar">۝</span><span>Het einde van een vers, vaak met het nummer van het vers erin.</span></li>
        <li><span class="ar" lang="ar">۞</span><span>Het begin van een rubʿ al-ḥizb: een deel van een sectie van de Koran.</span></li>
        <li><span class="ar" lang="ar">۩</span><span>Een plek waar een knielbuiging hoort. In de kantlijn staat dan vaak het woord السجدة.</span></li>
      </ol>
      <div class="why"><h4>Waarom deze tekens</h4><p>Een hizb is de helft van een juz' (glossary van het King Fahd Complex). De tekens laten zien waar je bent. Het verseinde laat zien waar een vers eindigt. Bij een knielbuiging staat in de kantlijn het woord sajda. Er zijn vijftien verzen met een aanbevolen knielbuiging, en bij vijf daarvan verschillen geleerden van mening. Je docent laat zien wat jullie doen.</p></div>
    </div>
  </article>
`,
  practice:{h:"Wat is dit teken?",intro:"Kijk naar het rode teken en kies wat het betekent.",
    items:[
      {hint:"Een klein rechtop streepje, zoals een alif.",why:"Een klein rechtop streepje is een kleine alif en geeft een lange aa."},
      {hint:"Er staat een klein rond cirkeltje boven.",why:"Een klein rond cirkeltje betekent dat je de letter niet leest."},
      {hint:"Het is de alif van het lidwoord.",why:"Het is een verbindingsalif: ze klinkt alleen aan het begin."},
      {hint:"Het zijn letters en geen woorden.",why:"Losse letters lees je bij hun naam: alif, lām, mīm."},
      {hint:"Denk aan wat je op die plek doet als je leest of luistert.",why:"Dit teken laat zien waar een knielbuiging hoort."},
      {hint:"Een achtpuntig teken in of naast de tekst.",why:"Dit teken hoort bij het begin van een rubʿ al-ḥizb."}
    ]},
  quiz:[
    {p:"Waarom staat er in de mushaf soms een klein streepje boven een letter in plaats van een alif?",
     a:"In de oude spelling werd deze alif niet geschreven, en het kleine teken laat zien dat je hem leest",
     w:["In de oude spelling werd deze alif juist dubbel geschreven, en het kleine teken laat zien dat hij vervalt",
        "In de oude spelling werd deze alif niet geschreven, en het kleine teken laat zien dat je hem niet leest",
        "In de oude spelling werd elke alif als klein teken geschreven, en de grote alif is later bedacht"],
     c:0,e:"De mushaf volgt de oude spelling. Een alif die toen niet werd geschreven, staat nu als klein teken, zodat je weet dat de klinker lang is."},
    {p:"Wat is het verschil tussen het ronde cirkeltje en de sukūn?",
     a:"De letter met een cirkeltje lees je niet, en een letter met sukūn klinkt zonder klinker",
     w:["De letter met een cirkeltje klinkt zonder klinker, en een letter met sukūn lees je niet",
        "De letter met een cirkeltje lees je dubbel, en een letter met sukūn klinkt zonder klinker",
        "De letter met een cirkeltje lees je niet, en een letter met sukūn klinkt als een lange klinker"],
     c:2,e:"Een stille letter valt weg. Een letter met sukūn klinkt gewoon, maar zonder klinker."},
    {p:"Hoe lees je de losse letters aan het begin van een soera, zoals الٓمٓ?",
     a:"Letter voor letter bij hun naam, want het zijn losse letters en geen woorden",
     w:["Als één woord in de volgorde waarin ze staan, want het zijn letters die samen een naam vormen",
        "Letter voor letter bij hun klank, want het zijn losse letters en geen namen van letters",
        "Je slaat ze over, want het zijn letters zonder klank en ze horen niet bij het lezen"],
     c:1,e:"Het zijn letters. Je leest ze bij hun naam: alif, lām, mīm."},
    {p:"Wat doet de alif van ٱلْكِتَاب?",
     a:"Ze klinkt alleen als je met het woord begint, en niet als je doorleest na een ander woord",
     w:["Ze klinkt alleen als je doorleest na een ander woord, en niet als je met het woord begint",
        "Ze klinkt altijd, ook als je doorleest na een ander woord, want ze is een gewone alif",
        "Ze klinkt nooit, want het kleine teken erboven laat zien dat je de alif niet leest"],
     c:3,e:"Het is de verbindingsalif van het lidwoord. Ze helpt alleen bij het begin."},
    {p:"Waarvoor dient het teken ۩?",
     a:"Voor een plek waar een knielbuiging hoort, voor wie het vers leest of hoort",
     w:["Voor een plek waar je moet stoppen met lezen, voor wie het vers leest of hoort",
        "Voor het einde van een vers, met het nummer van dat vers erin, voor wie het leest",
        "Voor het begin van een rubʿ al-ḥizb, een deel van een sectie, voor wie het leest"],
     c:0,e:"Dit teken laat zien waar een knielbuiging (sajda) hoort. In de kantlijn staat vaak het woord السجدة."}
  ]
});
