(function () {
  'use strict';

  window.HistGame.registerLevel({
    id: 'level-03-w-folwarku-szlacheckim',
    order: 3,
    title: 'Poziom 3: W folwarku szlacheckim',
    era: '1466 – XVII w.',
    music: 'zloty_wiek',
    description:
      'Zwiedź dwór szlachecki z lamusem, pola uprawne, spław na Wiśle oraz port w Gdańsku pod Żurawiem. Poznaj pracę na folwarku, handel zbożem i statuty piotrkowskie z 1496 roku.',
    heroSpawn: { x: 8, y: 7 },
    introSpeakerId: 'kronikarz_start',
    introDialogue: [
      'Witaj w **folwarku szlacheckim**, {młody kronikarzu|młoda kronikarko}! Zobaczysz tu, jak wyglądała polska wieś i handel zbożem od końca **XV do XVII wieku**.',
      'Odwiedzisz **dwór i lamus**, pola ze stodołą, spichlerzem i młynem, przystań **szkut** nad **Wisłą** oraz bogaty **port w Gdańsku**.',
      'Na początek podejdź do **Pana Jana z Folwarku**, który stoi przed gankiem dworu!'
    ],

    // 32 kolumny x 24 wiersze
    map: [
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
      'TT....RRRRRRR..T.KKKKK..KKKKKK.T',
      'T.RRR.RRRRRRR....KKKKK..KKKKKK.T',
      'T.RRR.WWWDWWW....CCDCC..CCCDCC.T',
      'T.WDW..=====....X=====..======.T',
      'T.A..X=======X...=============.T',
      'T....=========,,,,,,,,,,,,,,,..T',
      'T.A..===,,,===,,,,,===========.T',
      'T.F....,,.....S.==============.T',
      'T......,,.......======BBB=====.T',
      'T...A..,,..H....~~~~~~BBB~~~~~~T',
      'T......,,.......~~~~~~BBB~~~~~~T',
      'T..RRRR,,..RRR.........,,......T',
      'T..RRRR,,..RRR...S..========...T',
      'T..WWDW,,..WDW......========...T',
      'T....,,,,,,,,,,,,,,,====..RRRR.T',
      'T..A.,,,,,,,,,,,,,,,====..RRRR.T',
      'T.....,,..A.........,,....WWDW.T',
      'T.KKK.,,...RRR...F..,,..A......T',
      'T.KKK.,,...RRR........,,,,,....T',
      'T.WDW..A...WDW...H......,,,....T',
      'T~~~.......A........O..........T',
      'T~~~..O......T...........T...H.T',
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'
    ],

    zones: [
      { id: 'dwor', name: 'Dwór Szlachecki i Lamus', x1: 1, y1: 1, x2: 14, y2: 10 },
      { id: 'port_gdansk', name: 'Port w Gdańsku i Trakt Piotrkowski', x1: 15, y1: 1, x2: 30, y2: 10 },
      { id: 'folwark_pola', name: 'Pola Uprawne, Wieś i Zabudowania', x1: 1, y1: 11, x2: 14, y2: 22 },
      { id: 'szlak_wislany', name: 'Szlak Wiślany i Przystań Szkut', x1: 15, y1: 11, x2: 30, y2: 22 }
    ],

    npcs: [
      {
        id: 'gospodarz_dworu',
        name: 'Pan Jan z Folwarku',
        role: 'Właściciel folwarku szlacheckiego',
        sprite: 'mieszko',
        x: 9,
        y: 5,
        dir: 'down',
        idleDialogue: [
          'Mój **folwark** obejmuje **60 do 80 hektarów** pól uprawnych, a także łąki, pastwiska i las — to z nich pochodzi nasze bogactwo!'
        ]
      },
      {
        id: 'dziedziczka_dworu',
        name: 'Pani Anna z Dworku',
        role: 'Gospodyni dworu',
        sprite: 'dobrawa',
        x: 6,
        y: 6,
        dir: 'down',
        idleDialogue: [
          'Przed wejściem do naszego **dworu** jest ganek do witania gości, a w rogach stoją wysunięte **alkierze**.'
        ]
      },
      {
        id: 'chlop_kuba',
        name: 'Gospodarz Kuba',
        role: 'Chłop odrabiający pańszczyznę',
        sprite: 'wedrowiec',
        x: 8,
        y: 16,
        dir: 'up',
        idleDialogue: [
          'Od świtu pracujemy w polu z pługiem i sierpem, a w stodole młócimy zboże cepami, by odrobić **pańszczyznę**.'
        ]
      },
      {
        id: 'flisak_szypra',
        name: 'Szyper ze Szkuty',
        role: 'Przewodnik spławu wiślanego',
        sprite: 'kronikarz',
        x: 22,
        y: 13,
        dir: 'down',
        idleDialogue: [
          'Od **1466 roku** płyną tędy **szkuty** pełne ziarna aż do Gdańska — podróż **Wisłą** z południa kraju trwa czasem kilka tygodni!'
        ]
      },
      {
        id: 'kupiec_gdanski',
        name: 'Kupiec Gdański spod Żurawia',
        role: 'Kupiec portowy nad Motławą',
        sprite: 'otton',
        x: 19,
        y: 7,
        dir: 'down',
        idleDialogue: [
          'W **XVI wieku** nasz **Gdańsk** stał się największym i najbogatszym miastem Rzeczypospolitej dzięki handlowi zbożem!'
        ]
      },
      {
        id: 'posel_piotrkowski',
        name: 'Poseł Króla Jana Olbrachta',
        role: 'Rycerz z sejmu w Piotrkowie (1496 r.)',
        sprite: 'rycerz',
        x: 26,
        y: 6,
        dir: 'down',
        idleDialogue: [
          'W **1496 roku** na sejmie w Piotrkowie szlachta wymogła na królu **statuty piotrkowskie**, ograniczające prawa mieszczan i chłopów.'
        ]
      }
    ],

    items: [
      {
        id: 'klucz_do_lamusa',
        name: 'Stary dokument z lamusa',
        icon: 'scroll',
        x: 3,
        y: 5,
        requiredQuestId: 'q1_powstanie_folwarku'
      },
      {
        id: 'snop_zboza',
        name: 'Złoty kłos żyta i pszenicy',
        icon: 'relic',
        x: 7,
        y: 20,
        requiredQuestId: 'q2_zabudowania_i_panszczyzna'
      },
      {
        id: 'kwit_spichlerza',
        name: 'Kwit ze spichlerza w Kazimierzu',
        icon: 'book',
        x: 27,
        y: 18,
        requiredQuestId: 'q3_splaw_wislany'
      },
      {
        id: 'skrzynia_przypraw',
        name: 'Złota moneta za cynamon i jedwab',
        icon: 'coin',
        x: 17,
        y: 9,
        requiredQuestId: 'q4_port_i_statuty'
      },
      {
        id: 'zwoj_statutow',
        name: 'Statuty piotrkowskie (1496 r.)',
        icon: 'crown',
        x: 28,
        y: 8,
        requiredQuestId: 'q4_port_i_statuty'
      }
    ],

    quests: [
      {
        id: 'q1_powstanie_folwarku',
        title: 'Od dworu do lamusa',
        giverNpcId: 'gospodarz_dworu',
        summary: 'Poznaj przyczyny powstania folwarków pod koniec XV w., budowę dworu i znaczenie lamusa.',
        prerequisites: [],
        offerDialogue: [
          'Witaj w moim majątku! Jestem **Pan Jan**. U schyłku średniowiecza szlachta żyła głównie z chłopskich czynszów i danin, lecz pod koniec **XV wieku** wzrosła liczba ludności w Polsce i Europie Zachodniej — a z nią popyt na **zboże**.',
          'Żeby zarobić więcej, zaczęliśmy powiększać pola: **karczowano lasy, osuszano bagna i przyłączano nieużytki**. Tak powstały wielkie gospodarstwa — **folwarki** (zwykle **60–80 hektarów** ziemi uprawnej). Zawsze jednak pamiętamy zasadę: **„Szlachcic na zagrodzie równy wojewodzie”**!',
          'Porozmawiaj tu obok z **Panią Anną z Dworku** o budowie dworu i lamusa, a spod stojącego po lewej **lamusa** przynieś mi **stary dokument**!'
        ],
        acceptChronicle: ['folwark_szlachecki'],
        steps: [
          {
            id: 'q1_talk_anna',
            type: 'talk',
            targetNpcId: 'dziedziczka_dworu',
            description: 'Porozmawiaj z Panią Anną z Dworku na dziedzińcu',
            dialogue: [
              'Dzień dobry! Nasz **dwór** to siedziba właściciela folwarku. Przed wejściem mamy **ganek**, na którym witamy gości, a w rogach wysunięte pokoiki zwane **alkierzami**.',
              'W małym budynku obok — **lamusie** — składujemy dawne zbroje, broń, dokumenty i nieużywane na co dzień sprzęty. Stąd właśnie pochodzi powiedzenie **„odejść do lamusa”**, czyli stać się przestarzałym! A z naszego **lasu** sprzedajemy drewno m.in. do budowy statków.'
            ],
            unlocksChronicle: ['dwor_i_lamus']
          },
          {
            id: 'q1_collect_lamus',
            type: 'collect',
            itemId: 'klucz_do_lamusa',
            description: 'Podnieś stary dokument spod lamusa po lewej stronie dworu'
          }
        ],
        reminderDialogue: [
          'Porozmawiaj z **Panią Anną** na dziedzińcu i podnieś **stary dokument** leżący tuż przed **lamusem** na zachodzie!'
        ],
        turnInDialogue: [
          'Dziękuję za dokument! Pamiętaj też, że nasz **las** był ważnym źródłem dochodów — sprzedawaliśmy z niego drewno na **budowę statków**. Sprawdź teraz swoją wiedzę!'
        ],
        turnInMinigameId: 'quiz_folwark',
        rewardChronicle: ['las_i_rownosc'],
        completeDialogue: [
          'Świetnie! Teraz zejdź na południe do **Pól Uprawnych i Wsi**, gdzie czeka **Gospodarz Kuba**, albo ruszaj w stronę przystani nad **Wisłą**!'
        ],
        afterDialogue: [
          'Folwarki powstały dzięki karczowaniu lasów, osuszaniu bagien i włączaniu nieużytków pod uprawę zboża.'
        ]
      },
      {
        id: 'q2_zabudowania_i_panszczyzna',
        title: 'Praca na folwarku',
        giverNpcId: 'chlop_kuba',
        summary: 'Dowiedz się, czym była pańszczyzna, i dopasuj zabudowania folwarczne z infografiki do ich funkcji.',
        prerequisites: ['q1_powstanie_folwarku'],
        offerDialogue: [
          'Szczęść Boże! Jestem **Kuba** z pobliskiej wsi. Nasze chaty mają zwykle tylko jedną izbę do spania i posiłków, a wraz ze wzrostem folwarków szlachta zaczęła zmuszać nas do odrabiania **pańszczyzny**.',
          '**Pańszczyzna** to darmowa praca na polu właściciela folwarku w zamian za możliwość użytkowania jego ziemi. Pracujemy własnymi narzędziami (**pług, sierp**, a od XVII w. także **kosa**) i zwierzętami, choć bogatsi wysyłają czasem opłacanych parobków.',
          'Przynieś proszę **złoty kłos żyta i pszenicy** z południowego pola, a opowiem Ci o wszystkich budynkach folwarku!'
        ],
        acceptChronicle: ['panszczyzna'],
        steps: [
          {
            id: 'q2_collect_zboze',
            type: 'collect',
            itemId: 'snop_zboza',
            description: 'Zbierz złoty kłos żyta i pszenicy z pola na południu'
          }
        ],
        reminderDialogue: [
          'Poszukaj na polu między **młynem** a **chatą chłopską** na południu — leży tam **złoty kłos żyta i pszenicy**.'
        ],
        turnInDialogue: [
          'Piękne zboże! W naszym folwarku każde miejsce ma swoje zadanie: **dwór**, **lamus**, **stodoła** (gdzie młócimy cepami), **spichlerz** (z małymi oknami chroniącymi ziarno przed zepsuciem), **młyn** (na wodę lub wiatr) oraz **las**. Dopasuj je w pary!'
        ],
        turnInMinigameId: 'match_folwark',
        rewardChronicle: ['zabudowania_i_pola'],
        completeDialogue: [
          'Brawo! Znasz już wszystkie zabudowania folwarku. Wyruszaj teraz na wschód nad brzeg **Wisły**, gdzie czeka **Szyper ze Szkuty**!'
        ],
        afterDialogue: [
          'Pola uprawne obsiewano przede wszystkim żytem i pszenicą, a zboże wędrowało później wodą na północ.'
        ]
      },
      {
        id: 'q3_splaw_wislany',
        title: 'Wisłą do Gdańska',
        giverNpcId: 'flisak_szypra',
        summary: 'Poznaj historię odzyskania Pomorza Gdańskiego w 1466 r., szlak spławu wiślanego i statki zwane szkutami.',
        prerequisites: ['q1_powstanie_folwarku'],
        offerDialogue: [
          'Ahoj na przystani! W **1466 roku**, po zwycięstwie nad Krzyżakami w **wojnie trzynastoletniej**, Polska odzyskała **Pomorze Gdańskie** i dostęp do morza!',
          'Od tego momentu **Wisła** stała się głównym szlakiem handlowym. **Spław rzeczny** był **tani i bezpieczny** — na rzece nie groziły napady rozbójników, a na lądzie brakowało dobrych dróg. Zboże ze spichlerzy w miastach takich jak **Kazimierz Dolny, Sandomierz, Toruń czy Grudziądz** ładujemy na płaskodenne statki zwane **szkutami**!',
          'Przynieś spod tamtejszego spichlerza **kwit z Kazimierza Dolnego**, zanim odbijemy w dół rzeki!'
        ],
        acceptChronicle: ['odzyskanie_pomorza_1466'],
        steps: [
          {
            id: 'q3_collect_kwit',
            type: 'collect',
            itemId: 'kwit_spichlerza',
            description: 'Zabierz kwit spod nadrzecznego spichlerza na południowym wschodzie'
          }
        ],
        reminderDialogue: [
          'Zajrzyj przed nadrzeczny **spichlerz** na południowym wschodzie przystani — leży tam **kwit z Kazimierza Dolnego**!'
        ],
        turnInDialogue: [
          'Świetnie! W **XVI wieku** produkcja zboża w Polsce wzrosła dwukrotnie, a Rzeczpospolita zajmowała pierwsze miejsce w Europie w jego sprzedaży — nazywano ją **„spichlerzem Europy”**. Sprawdź swoją wiedzę o spławie!'
        ],
        turnInMinigameId: 'quiz_splaw',
        rewardChronicle: ['splaw_i_szkuty'],
        completeDialogue: [
          'Znakomicie! Gdy wykonasz także misję u **Gospodarza Kuby**, przejdź przez drewniany most nad **Wisłą** do **Portu w Gdańsku**!'
        ],
        afterDialogue: [
          'Szkuty płynęły z południa Polski przez Kazimierz Dolny, Warszawę, Toruń i Grudziądz prosto do Gdańska.'
        ]
      },
      {
        id: 'q4_port_i_statuty',
        title: 'Żuraw gdański i statuty z 1496 roku',
        giverNpcId: 'kupiec_gdanski',
        summary: 'Odkryj handel w porcie gdańskim pod Żurawiem, porozmawiaj z posłem o statutach piotrkowskich i ułóż oś czasu.',
        prerequisites: ['q2_zabudowania_i_panszczyzna', 'q3_splaw_wislany'],
        lockedDialogue: [
          'Zanim zaczniemy przeładunek towarów w Gdańsku, ukończ zadania u **Gospodarza Kuby** na folwarku oraz u **Szypra ze Szkuty** nad Wisłą!'
        ],
        offerDialogue: [
          'Witaj nad Motławą w **Gdańsku**! Dzięki spławowi w **XVI wieku** staliśmy się największym i najbogatszym miastem Rzeczypospolitej. Nad brzegiem stoją gdańskie **spichlerze** oraz słynny XV-wieczny dźwig portowy — **Żuraw** — używany do przeładunku towarów i stawiania masztów.',
          'Wysyłamy na zachód Europy **zboże, mięso, skóry zwierzęce, miody i drewno**, a szlachta sprowadza z powrotem luksusowe **jedwabie, wina i cenne przyprawy**, jak **cynamon i goździki**.',
          'Zbierz na nabrzeżu **złotą monetę za przyprawy**, porozmawiaj obok z **Posłem Króla Jana Olbrachta** o ustawach z **1496 roku** i przynieś odpis **statutów piotrkowskich**!'
        ],
        acceptChronicle: ['port_gdansk_zuraw'],
        steps: [
          {
            id: 'q4_collect_przyprawy',
            type: 'collect',
            itemId: 'skrzynia_przypraw',
            description: 'Znajdź złotą monetę za cynamon i jedwab na nabrzeżu w Gdańsku'
          },
          {
            id: 'q4_talk_posel',
            type: 'talk',
            targetNpcId: 'posel_piotrkowski',
            description: 'Porozmawiaj z Posłem Króla Jana Olbrachta na wschodzie placu',
            dialogue: [
              'Pozdrawiam! Gdy w **1496 roku** król **Jan Olbracht** szykował wyprawę na Mołdawię, szlachta wymogła na sejmie w Piotrkowie **statuty piotrkowskie** (ustawy antymieszczańskie i antychłopskie).',
              'Mieszczanom zakazano kupowania dóbr ziemskich i sprawowania wysokich urzędów, a do tego płacili **cło** (szlachta była z niego zwolniona!). Chłopom zaś ograniczono prawo odejścia ze wsi — tylko **jeden chłop rocznie** mógł przenieść się do miasta, a od sądów szlacheckich nad chłopami **nie było odwołania**. A rok później, w **1497 r.**, wyprawa na Mołdawię skończyła się klęską — stąd powiedzenie: *„Za króla Olbrachta wyginęła szlachta”*!'
            ],
            unlocksChronicle: ['statuty_piotrkowskie_1496']
          },
          {
            id: 'q4_collect_statuty',
            type: 'collect',
            itemId: 'zwoj_statutow',
            description: 'Podnieś zwój statutów piotrkowskich z 1496 r. na wschodzie nabrzeża'
          }
        ],
        reminderDialogue: [
          'Zdobądź **złotą monetę** z nabrzeża, porozmawiaj z **Posłem Króla Jana Olbrachta** i podnieś **zwój statutów piotrkowskich**!'
        ],
        turnInDialogue: [
          'Wszystko gotowe na wyjście statków w morze! Sprawdźmy teraz, czy dobrze pamiętasz chronologię najważniejszych dat z obu naszych lekcji na **osi czasu**!'
        ],
        turnInMinigameId: 'timeline_renesans',
        rewardChronicle: ['handel_morski_gdansk'],
        completeDialogue: [
          'Wspaniale! Wróć teraz do **Pana Jana z Folwarku** (przejdź traktatem na zachód), aby poznać współczesne losy dworków i zdać finałowy sprawdzian!'
        ],
        afterDialogue: [
          'Polscy szlachcice często osobiście przypływali do Gdańska, by nad Motławą sprzedać kupcom swoje zboże.'
        ]
      },
      {
        id: 'q5_egzamin_folwark',
        title: 'Sprawdzian gospodarza Rzeczypospolitej',
        giverNpcId: 'gospodarz_dworu',
        isFinal: true,
        summary: 'Poznaj losy dworków szlacheckich w XXI wieku i zdaj egzamin podsumowujący lekcję o folwarku i handlu.',
        prerequisites: ['q1_powstanie_folwarku', 'q2_zabudowania_i_panszczyzna', 'q3_splaw_wislany', 'q4_port_i_statuty'],
        lockedDialogue: [
          'Zanim podejdziesz do finałowego sprawdzianu, ukończ wszystkie cztery wcześniejsze misje u mnie, Kuby, Szypra i Kupca Gdańskiego!'
        ],
        offerDialogue: [
          'Witaj z powrotem przed dworem, {młody kronikarzu|młoda kronikarko}! Zanim sprawdzimy Twoją wiedzę, posłuchaj jeszcze o **dworkach szlacheckich w XXI wieku**.',
          'Najstarsze drewniane dworki z XVI w. nie przetrwały do naszych czasów, ale zachowało się ponad **dwa tysiące** późniejszych dworków murowanych — w Polsce oraz na terenach Litwy, Białorusi, Ukrainy, Łotwy i Rosji. W wielu urządzono **muzea**, jak w zrekonstruowanym dworku rodziny **Adama Mickiewicza w Nowogródku** (na Białorusi).',
          'Czas na **finałowy egzamin** z całej lekcji o folwarku szlacheckim i handlu zbożem!'
        ],
        acceptChronicle: ['dworki_wspolczesnie'],
        steps: [],
        turnInMinigameId: 'exam_folwark',
        completeDialogue: [
          'Gratulacje! Znasz już doskonale dzieje **folwarków szlacheckich, spławu wiślanego, portu w Gdańsku oraz statutów piotrkowskich**!'
        ]
      }
    ],

    minigames: {
      quiz_folwark: {
        type: 'quiz',
        title: 'Narodziny folwarku i dworu',
        subtitle: 'Sprawdź, co zapamiętałeś o powstaniu folwarków i budowie dworu.',
        questions: [
          {
            question: 'Dlaczego pod koniec XV wieku szlachta zaczęła tworzyć folwarki i w jaki sposób powiększała pola uprawne?',
            options: [
              'Spadło zapotrzebowanie na żywność, więc zalesiano pola',
              'Rosła liczba ludności i popyt na zboże — karczowano lasy, osuszano bagna i przyłączano nieużytki',
              'Król zakazał handlu zbożem poza granicami wsi',
              'Chłopi wykupili wszystkie zamki krzyżackie'
            ],
            correctIndex: 1,
            hint: 'Sprawdź pierwszy wpis w Kronice (klawisz K): „Powstanie folwarków szlacheckich”.',
            explanation: 'Wzrost liczby ludności w Polsce i Europie Zachodniej zwiększył zapotrzebowanie na **zboże**, więc szlachta tworzyła **folwarki**, karczując lasy, osuszając bagna i zagospodarowując nieużytki.'
          },
          {
            question: 'Skąd pochodzi powiedzenie „odejść do lamusa”?',
            options: [
              'Od nazwy pokoju w rogach dworu (alkierza)',
              'Od budynku obok dworu, gdzie składowano nieużywane na co dzień rzeczy (starą broń, dokumenty, sprzęty)',
              'Od nazwy statku pływającego po Wiśle do Gdańska',
              'Od podatku płaconego przez gdańskich kupców'
            ],
            correctIndex: 1,
            hint: 'Przypomnij sobie słowa Pani Anny o budynku stojącym na zachód od dworu.',
            explanation: '**Lamus** to budynek przy dworze do przechowywania dawnych lub zbędnych przedmiotów — stąd „odejść do lamusa” znaczy wyjść z użycia.'
          }
        ]
      },

      match_folwark: {
        type: 'match',
        title: 'Budowle folwarku szlacheckiego',
        subtitle: 'Połącz każdy element folwarku z jego właściwym przeznaczeniem.',
        leftTitle: 'Element folwarku',
        rightTitle: 'Rola w gospodarstwie',
        instructions: 'Kliknij element po lewej, a następnie pasujący opis po prawej stronie.',
        wrongHint: 'To nie ta funkcja! Zajrzyj do Kroniki wiedzy lub przejdź się po folwarku.',
        successMessage: 'Świetnie! Wszystkie elementy folwarku dopasowane bezbłędnie!',
        pairs: [
          { left: 'Dwór szlachecki', right: 'Siedziba właściciela folwarku z gankiem i narożnymi alkierzami' },
          { left: 'Stodoła', right: 'Budynek, w którym młócono zboże cepami oraz składowano słomę i siano' },
          { left: 'Spichlerz', right: 'Budynek z małymi oknami do wietrzenia i magazynowania zboża' },
          { left: 'Młyn', right: 'Budynek poruszany siłą wody lub wiatru do mielenia zboża na mąkę' },
          { left: 'Pańszczyzna', right: 'Darmowa praca chłopów na polu szlachcica w zamian za użytkowanie ziemi' }
        ]
      },

      quiz_splaw: {
        type: 'quiz',
        title: 'Szlakiem wiślanym ku morzu',
        subtitle: 'Odpowiedz na pytania o odzyskaniu dostępu do morza i spławie zboża.',
        questions: [
          {
            question: 'Dlaczego po 1466 roku szlachta chętniej spławiała zboże Wisłą niż przewoziła je drogą lądową?',
            options: [
              'Spław rzeczny był tani i bezpieczny (nie groziły napady rozbójników, a brakowało dobrych dróg lądowych)',
              'Na drogach lądowych obowiązywał całkowity zakaz używania wozów',
              'Wisła płynęła wyłącznie przez Gdańsk do Krakowa',
              'Statki płynęły w górę rzeki szybciej niż konie'
            ],
            correctIndex: 0,
            hint: 'Sprawdź w Kronice wpis „Odzyskanie Pomorza Gdańskiego (1466 r.)”.',
            explanation: '**Spław rzeczny** Wisłą był **tani i bezpieczny**, bo chronił przed napadami rozbójników i zastępował słabe drogi lądowe.'
          },
          {
            question: 'Jak nazywano płaskodenne statki wiślane ze zbożem oraz jakie przydomek zyskała Rzeczpospolita w XVI wieku?',
            options: [
              'Galeony; „królestwo bursztynu”',
              'Szkuty; „spichlerz Europy”',
              'Tratwy morskie; „brama Bałtyku”',
              'Karawany; „złoty szlak”'
            ],
            correctIndex: 1,
            hint: 'Szyper ze Szkuty opowiadał o tym na przystani nad Wisłą.',
            explanation: 'Zboże spławiano na **szkutach** (m.in. przez Kazimierz Dolny, Toruń, Grudziądz), a Rzeczpospolitą nazywano **„spichlerzem Europy”**.'
          }
        ]
      },

      timeline_renesans: {
        type: 'timeline',
        title: 'Oś czasu Rzeczypospolitej (XV–XVI w.)',
        subtitle: 'Ułóż najważniejsze daty poznane w Poziomie 2 i Poziomie 3 od najwcześniejszej do najpóźniejszej.',
        instructions: 'Użyj przycisków ▲ i ▼, aby ustawić wydarzenia chronologicznie, i kliknij „Sprawdź kolejność”.',
        wrongHint: 'Zielone karty są już na dobrym miejscu! Kolejność: pokój z Krzyżakami → pierwszy sejm walny → statuty piotrkowskie → Nihil novi.',
        successMessage: 'Znakomicie! Znasz pełną chronologię od 1466 do 1505 roku!',
        events: [
          { id: 'ev_1466', title: 'Odzyskanie Pomorza Gdańskiego i dostępu do morza', year: 1466, yearLabel: '1466 r.' },
          { id: 'ev_1493', title: 'Pierwsze obrady dwuizbowego sejmu walnego', year: 1493, yearLabel: '1493 r.' },
          { id: 'ev_1496', title: 'Uchwalenie statutów piotrkowskich za Jana Olbrachta', year: 1496, yearLabel: '1496 r.' },
          { id: 'ev_1505', title: 'Uchwalenie konstytucji Nihil novi na sejmie w Radomiu', year: 1505, yearLabel: '1505 r.' }
        ]
      },

      exam_folwark: {
        type: 'quiz',
        title: 'Sprawdzian końcowy: W folwarku szlacheckim',
        subtitle: 'Odpowiedz na 5 pytań finałowych z całej lekcji!',
        questions: [
          {
            question: 'Które z poniższych towarów wywożono z portu w Gdańsku na zachód Europy, a które sprowadzano do kraju?',
            options: [
              'Wywożono zboże, mięso, skóry, miody i drewno; sprowadzano jedwabie, wina oraz przyprawy (cynamon, goździki)',
              'Wywożono wyłącznie jedwabie i wina; sprowadzano żyto i pszenicę',
              'Wywożono tylko żelazo i węgiel; sprowadzano drewno na statki',
              'Port w Gdańsku nie prowadził handlu z Europą Zachodnią'
            ],
            correctIndex: 0,
            hint: 'Sprawdź wpis „Handel w porcie gdańskim” w swojej Kronice.',
            explanation: 'Z Gdańska eksportowano m.in. **zboże, mięso, skóry, miody i drewno**, a importowano **jedwabie, wina, cynamon i goździki**.'
          },
          {
            question: 'Do czego służył Żuraw w porcie gdańskim nad Motławą?',
            options: [
              'Do mielenia pszenicy na mąkę dla kupców',
              'Do przeładunku towarów ze statków i stawiania masztów',
              'Do pilnowania granic folwarków w głębi kraju',
              'Jako miejsce obrad sejmu walnego'
            ],
            correctIndex: 1,
            hint: 'Kupiec Gdański opowiadał o XV-wiecznym dźwigu portowym.',
            explanation: '**Żuraw** był jednym z największych dźwigów portowych w Europie — przeładowywał towary i pomagał stawiać maszty na statkach.'
          },
          {
            question: 'Jakie ograniczenia wprowadziły statuty piotrkowskie z 1496 roku wobec mieszczan i chłopów?',
            options: [
              'Zwolniły mieszczan z ceł i dały chłopom prawo swobodnego wyjazdu do miast',
              'Zakazały mieszczanom kupowania ziemi i pełnienia wysokich urzędów, obciążyły ich cłem, a chłopom ograniczyły opuszczanie wsi (1 rocznie) i odwołania od sądów pana',
              'Przyznały chłopom i mieszczanom miejsca w Senacie',
              'Zlikwidowały wszystkie folwarki w Polsce'
            ],
            correctIndex: 1,
            hint: 'Sprawdź wpis „Statuty piotrkowskie (1496 r.)” w Kronice.',
            explanation: '**Statuty piotrkowskie** z **1496 r.** miały charakter antymieszczański i antychłopski — umocniły wyłączność szlachty w handlu zbożem i zatrzymały chłopów na roli.'
          },
          {
            question: 'Które wydarzenia wyjaśnia powiedzenie „Za króla Olbrachta wyginęła szlachta”?',
            options: [
              'Klęska wyprawy króla Jana Olbrachta na Mołdawię w 1497 r.',
              'Zwycięstwo pod Grunwaldem w 1410 r.',
              'Odzyskanie Pomorza Gdańskiego w 1466 r.',
              'Uchwalenie konstytucji Nihil novi w 1505 r.'
            ],
            correctIndex: 0,
            hint: 'Zajrzyj do wpisu o **statutach piotrkowskich** i wyprawie z **1497 roku**.',
            explanation: 'W **1497 roku** podczas odwrotu z nieudanej wyprawy na Mołdawię w walkach z Tatarami i Mołdawianami zginęło wielu polskich szlachciców.'
          },
          {
            question: 'Jaką funkcję pełnią dziś dawne murowane dworki szlacheckie, takie jak dworek w Nowogródku?',
            options: [
              'Wszystkie zostały rozebrane w XVII wieku',
              'Są odnowione — często nadal zamieszkane lub mieszczą muzea (np. muzeum Adama Mickiewicza w Nowogródku)',
              'Służą wyłącznie jako spichlerze rzeczne nad Motławą',
              'Są zamkami obronnymi pospolitego ruszenia'
            ],
            correctIndex: 1,
            hint: 'Sprawdź ostatni wpis w Kronice: „Dworki szlacheckie w XXI wieku”.',
            explanation: 'Zachowało się ponad dwa tysiące murowanych dworków — część jest zamieszkana, a w innych (np. w **Nowogródku**) mieszczą się muzea pielęgnujące tradycję.'
          }
        ]
      }
    },

    chronicle: [
      {
        id: 'folwark_szlachecki',
        year: 'koniec XV w.',
        title: 'Powstanie folwarków szlacheckich',
        lockedHint: 'Porozmawiaj z Panem Janem przed dworem.',
        text: 'Pod koniec **XV wieku** wzrosło zapotrzebowanie na **zboże**. Szlachta tworzyła wielkie gospodarstwa — **folwarki** (zwykle **60–80 ha** ziemi uprawnej), karczując lasy, osuszając bagna i zagospodarowując nieużytki.',
        shortRecap: 'W końcu **XV w.** szlachta zakładała **folwarki** (60–80 ha), aby zwiększyć dochody ze sprzedaży zboża.'
      },
      {
        id: 'dwor_i_lamus',
        year: 'XV–XVII w.',
        title: 'Dwór szlachecki i lamus',
        lockedHint: 'Porozmawiaj z Panią Anną z Dworku.',
        text: '**Dwór** był siedzibą właściciela folwarku — miał przed wejściem **ganek** do witania gości i wysunięte narożne **alkierze**. W pobliskim **lamusie** chowano nieużywane przedmioty, dokumenty i broń (stąd powiedzenie **„odejść do lamusa”**).',
        shortRecap: '**Dwór** (z gankiem i alkierzami) oraz **lamus** (skład starych rzeczy) były sercem majątku.'
      },
      {
        id: 'las_i_rownosc',
        year: 'XV–XVII w.',
        title: 'Las i równość szlachecka',
        lockedHint: 'Ukończ pierwsze zadanie u Pana Jana z Folwarku.',
        text: 'Do majątku szlacheckiego należał także **las**, dający dochód m.in. ze sprzedaży **drewna do budowy statków**. Szlachta podkreślała zaś równość przysłowiem: **„Szlachcic na zagrodzie równy wojewodzie”**.',
        shortRecap: 'Szlachta handlowała **drewnem z lasów** (np. na statki) i głosiła zasadę równości swego stanu.'
      },
      {
        id: 'panszczyzna',
        year: 'od XV w.',
        title: 'Pańszczyzna i życie wsi',
        lockedHint: 'Spotkaj Gospodarza Kubę na polach folwarcznych.',
        text: 'Do pracy na wielkich polach szlachta zmuszała chłopów poprzez **pańszczyznę** — darmową pracę za pomocą własnych narzędzi i zwierząt w zamian za użytkowanie ziemi. Chłopi mieszkali w należących do szlachcica wsiach, w jednoizbowych drewnianych chatach.',
        shortRecap: '**Pańszczyzna** była darmową, przymusową pracą chłopów na polu właściciela folwarku.'
      },
      {
        id: 'zabudowania_i_pola',
        year: 'XV–XVII w.',
        title: 'Pola i zabudowania folwarku',
        lockedHint: 'Ukończ zadanie u Gospodarza Kuby.',
        text: 'Pola obsiewano **żytem i pszenicą** (używając pługa, sierpa, a od XVII w. kosy). W **stodole** młócono zboże cepami, w **spichlerzu** z małymi oknami wietrzono ziarno przed zepsuciem, a w **młynie** (wodnym lub wiatraku) mielono je na mąkę.',
        shortRecap: 'W skład folwarku wchodziły pola (**żyto, pszenica**), **stodoła**, **spichlerz** oraz **młyn**.'
      },
      {
        id: 'odzyskanie_pomorza_1466',
        year: '1466 r.',
        title: 'Odzyskanie Pomorza Gdańskiego',
        lockedHint: 'Porozmawiaj z Szyprem ze Szkuty nad brzegiem Wisły.',
        text: 'W **1466 roku**, po zwycięskiej wojnie trzynastoletniej z Krzyżakami, Polska odzyskała **Pomorze Gdańskie** i dostęp do morza. **Wisła** stała się głównym szlakiem transportu towarów.',
        shortRecap: 'W **1466 r.** Polska odzyskała dostęp do morza, a **Wisła** stała się głównym szlakiem handlu.'
      },
      {
        id: 'splaw_i_szkuty',
        year: 'XV–XVII w.',
        title: 'Spław rzeczny, szkuty i „spichlerz Europy”',
        lockedHint: 'Ukończ misję u Szypra ze Szkuty.',
        text: '**Spław rzeczny** był tani i bezpieczny (chronił przed rozbójnikami). Z portów nad Wisłą (**Kazimierz Dolny, Sandomierz, Toruń, Grudziądz**) spławiano zboże na **szkutach**. W XVI w. Rzeczpospolita była 1. eksporterem zboża — **„spichlerzem Europy”**.',
        shortRecap: 'Zboże spławiano na **szkutach** do Gdańska, a Polska zyskała miano **„spichlerza Europy”**.'
      },
      {
        id: 'port_gdansk_zuraw',
        year: 'XVI w.',
        title: 'Port w Gdańsku i dźwig Żuraw',
        lockedHint: 'Odwiedź Kupca Gdańskiego nad Motławą.',
        text: 'Dzięki handlowi **Gdańsk** stał się największym i najbogatszym miastem Rzeczypospolitej. Wzdłuż Motławy stały **gdańskie spichlerze** oraz potężny XV-wieczny dźwig portowy **Żuraw** do przeładunku towarów i stawiania masztów.',
        shortRecap: '**Gdańsk** był najbogatszym miastem Polski; przy nabrzeżu Motławy działał dźwig **Żuraw**.'
      },
      {
        id: 'statuty_piotrkowskie_1496',
        year: '1496–1497 r.',
        title: 'Statuty piotrkowskie i wyprawa na Mołdawię',
        lockedHint: 'Porozmawiaj z Posłem Króla Jana Olbrachta.',
        text: 'W **1496 roku** szlachta wymogła na **Janie Olbrachcie** **statuty piotrkowskie**: mieszczanie nie mogli kupować ziemi, piastować wysokich urzędów i płacili **cło**, a wieś mógł opuścić tylko **1 chłop rocznie** bez odwołania od sądów pana. Wyprawa mołdawska (**1497 r.**) zakończyła się klęską (*„Za króla Olbrachta wyginęła szlachta”*).',
        shortRecap: '**Statuty piotrkowskie (1496 r.)** ograniczyły prawa mieszczan i chłopów na rzecz szlachty.'
      },
      {
        id: 'handel_morski_gdansk',
        year: 'XVI–XVII w.',
        title: 'Handel w porcie gdańskim',
        lockedHint: 'Ukończ zadanie u Kupca Gdańskiego.',
        text: 'Z gdańskiego portu wysyłano na zachód Europy **zboże, mięso, skóry zwierzęce, miody i drewno**. Do kraju sprowadzano zaś dobra luksusowe: **jedwabie, wina** oraz cenne przyprawy, m.in. **cynamon i goździki**.',
        shortRecap: 'Eksportowano **zboże, mięso, skóry, miody i drewno**; importowano **jedwabie, wina i przyprawy**.'
      },
      {
        id: 'dworki_wspolczesnie',
        year: 'Współcześnie',
        title: 'Dworki szlacheckie w XXI wieku',
        lockedHint: 'Wróć do Pana Jana z Folwarku na finałową rozmowę.',
        text: 'Do dziś przetrwało ponad **dwa tysiące** murowanych dworków w Polsce oraz na Litwie, Białorusi, Ukrainie, Łotwie i w Rosji. Wiele odnowiono na **muzea** — m.in. zrekonstruowany dworek **Adama Mickiewicza w Nowogródku**.',
        shortRecap: 'Dziś zachowało się ponad **2000 murowanych dworków**, w części z nich działają muzea (np. w **Nowogródku**).'
      }
    ],

    arcade: {
      theme: 'wisla',
      subtitle: 'Spichlerz nad Wisłą i spław zboża do Gdańska',
      cards: [
        { id: 'c1', cue: '1466 r.', answer: 'Odzyskanie Pomorza Gdańskiego i dostępu do Bałtyku', category: 'date' },
        { id: 'c2', cue: '1496 r.', answer: 'Statuty piotrkowskie ograniczające prawa chłopów i mieszczan', category: 'date' },
        { id: 'c3', cue: '1497 r.', answer: 'Nieudana wyprawa króla Jana Olbrachta na Mołdawię', category: 'date' },
        { id: 'c4', cue: 'Folwark', answer: 'Duże gospodarstwo szlacheckie (60–80 ha) produkujące zboże', category: 'term' },
        { id: 'c5', cue: 'Pańszczyzna', answer: 'Darmowa, przymusowa praca chłopów na polu pana', category: 'term' },
        { id: 'c6', cue: 'Szkuta', answer: 'Duży statek rzeczny do spławu zboża Wisłą do Gdańska', category: 'term' },
        { id: 'c7', cue: '„Spichlerz Europy”', answer: 'Określenie Polski jako głównego dostawcy zboża w Europie', category: 'term' },
        { id: 'c8', cue: 'Żuraw gdański', answer: 'Słynny dźwig portowy nad Motławą w Gdańsku', category: 'term' },
        { id: 'c9', cue: 'Lamus', answer: 'Budynek przy dworze do przechowywania zapasów i rzeczy', category: 'term' },
        { id: 'c10', cue: 'Eksport z Gdańska', answer: 'Wywóz zboża, drewna, skór, mięsa i miodów', category: 'term' },
        { id: 'c11', cue: 'Import do Polski', answer: 'Sprowadzanie jedwabi, win, przypraw i wyrobów luksusowych', category: 'term' },
        { id: 'c12', cue: 'Nowogródek', answer: 'Przykład zachowanego dworku-muzeum (rodzinny dom Mickiewicza)', category: 'term' }
      ]
    }
  });
})();
