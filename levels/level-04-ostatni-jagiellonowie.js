(function () {
  'use strict';

  window.HistGame.registerLevel({
    id: 'level-04-ostatni-jagiellonowie',
    order: 4,
    title: 'Poziom 4: W czasach ostatnich Jagiellonów',
    era: '1506 – 1570 r.',
    music: 'grunwald',
    description:
      'Odwiedź dwór Zygmunta Starego i królowej Bony, krakowski rynek podczas hołdu pruskiego z 1525 r., pole bitwy pod Orszą oraz wybrzeże Inflant za Zygmunta II Augusta.',
    heroSpawn: { x: 7, y: 7 },
    introSpeakerId: 'kronikarz_start',
    introDialogue: [
      'Witaj w **XVI wieku**, {młody kronikarzu|młoda kronikarko}! Przed Tobą dzieje **ostatnich władców z dynastii Jagiellonów**.',
      'Zobaczysz, jak Polska i Litwa walczyły o bezpieczeństwo swoich granic — z zakonem krzyżackim w Prusach (**1525 r.**), z Moskwą pod **Smoleńskiem i Orszą** (**1514 r.**) oraz o **Inflanty** nad Bałtykiem (**1563–1570**).',
      'Podejdź do **Króla Zygmunta I Starego** na dziedzińcu, by rozpocząć pierwszą misję!'
    ],

    // 32 kolumny x 24 wiersze
    map: [
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
      'T..KKKKKKK..T..TT.KKKKKKKKK...TT',
      'T..KKKKKKK........KKKKKKKKK....T',
      'T..CCCDCCC........CCCCDCCCC....T',
      'T.A=======A......X=========X...T',
      'T..=======,,,..,,,===========..T',
      'T..=======,,,,,,,,===========..T',
      'T.F=======...S....===========.HT',
      'T..===,,===......S===,,====....T',
      'T.....,,.............,,........T',
      'T..T..,,....TT..T....,,....T...T',
      'TPPPPPGGPPPPPP.......,,........T',
      'TP....,,....TP...RRRRR,,.......T',
      'TP.KKKK,,...TP...RRRRR,,..S....T',
      'TP.KKKK,,...TP...WWDWW,,.......T',
      'TP.CCDC,,,,,,,...=======.......T',
      'TP.====,,,,,,,...=======..===..T',
      'TP.X======X.TP..T=======..===..T',
      'TP.F..==..O.TP....,,..O...,,...T',
      'TP....==....TP~~~~~~BBB~~~~~~~~T',
      'TP..A....H..TP~~~~~~BBB~~~~~~~~T',
      'TPPPPPPPPPPPPP...A..===....H...T',
      'T....T...........O..........T..T',
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'
    ],

    zones: [
      { id: 'dwor_jagiellonow', name: 'Dwór Jagiellonów i Mazowsze', x1: 1, y1: 1, x2: 14, y2: 10 },
      { id: 'rynek_krakowski', name: 'Rynek w Krakowie — Hołd Pruski', x1: 15, y1: 1, x2: 30, y2: 10 },
      { id: 'twierdza_orsza', name: 'Smoleńsk i Pole Bitwy pod Orszą', x1: 1, y1: 11, x2: 15, y2: 22 },
      { id: 'port_inflanty', name: 'Wybrzeże Inflant i Port w Rydze', x1: 16, y1: 11, x2: 30, y2: 22 }
    ],

    npcs: [
      {
        id: 'zygmunt_stary',
        name: 'Król Zygmunt I Stary',
        role: 'Król Polski (1506–1548)',
        sprite: 'chrobry',
        x: 6,
        y: 5,
        dir: 'down',
        idleDialogue: [
          'Objąłem tron w **1506 roku**. Dzięki dyplomacji przyłączyłem do Polski **Mazowsze**, należące wcześniej do książąt piastowskich.'
        ]
      },
      {
        id: 'krolowa_bona',
        name: 'Królowa Bona Sforza',
        role: 'Włoska królowa Polski i mecenaska sztuki',
        sprite: 'dobrawa',
        x: 9,
        y: 5,
        dir: 'down',
        idleDialogue: [
          'Przybyłam z **Włoch** jako druga żona Zygmunta Starego. Opłacałam zagraniczne studia polskim studentom i wspierałam rozwój sztuki!'
        ]
      },
      {
        id: 'albrecht_hohenzollern',
        name: 'Książę Albrecht Hohenzollern',
        role: 'Ostatni wielki mistrz i pierwszy książę pruski',
        sprite: 'otton',
        x: 23,
        y: 6,
        dir: 'left',
        idleDialogue: [
          'W **1525 roku** złożyłem królowi Zygmuntowi I Staremu uroczysty **hołd lenny** na krakowskim rynku — stąd nazwa **hołd pruski**.'
        ]
      },
      {
        id: 'stanczyk_blazen',
        name: 'Stańczyk',
        role: 'Królewski błazen na dworze Zygmunta Starego',
        sprite: 'kronikarz',
        x: 27,
        y: 7,
        dir: 'left',
        idleDialogue: [
          'Na słynnym obrazie Jana Matejki **„Hołd pruski”** wszyscy cieszą się z pokoju, a tylko ja siedzę zatroskany o przyszłość Polski...'
        ]
      },
      {
        id: 'hetman_orsza',
        name: 'Dowódca spod Orszy',
        role: 'Wódz wojsk polsko-litewskich (1514 r.)',
        sprite: 'rycerz',
        x: 10,
        y: 16,
        dir: 'up',
        idleDialogue: [
          'W **1514 roku** wojska moskiewskie zdobyły **Smoleńsk**, ale jeszcze w tym samym roku rozbiliśmy je w wielkiej **bitwie pod Orszą**!'
        ]
      },
      {
        id: 'zygmunt_august',
        name: 'Król Zygmunt II August',
        role: 'Ostatni władca z dynastii Jagiellonów (1548–1572)',
        sprite: 'mieszko',
        x: 27,
        y: 16,
        dir: 'left',
        idleDialogue: [
          'Po śmierci mojego ojca w **1548 roku** broniłem dostępu do Bałtyku przed carem **Iwanem IV Groźnym** podczas wojny o **Inflanty**.'
        ]
      }
    ],

    items: [
      {
        id: 'traktat_mazowsze',
        name: 'Akt przyłączenia Mazowsza',
        icon: 'scroll',
        x: 3,
        y: 8,
        requiredQuestId: 'q1_zygmunt_stary'
      },
      {
        id: 'sztandar_prus',
        name: 'Sztandar Prus Książęcych',
        icon: 'shield',
        x: 19,
        y: 8,
        requiredQuestId: 'q2_hold_pruski'
      },
      {
        id: 'akt_lenny_1525',
        name: 'Dokument hołdu lennego (1525 r.)',
        icon: 'book',
        x: 28,
        y: 8,
        requiredQuestId: 'q2_hold_pruski'
      },
      {
        id: 'dzialo_orsza',
        name: 'Raport spod Orszy (1514 r.)',
        icon: 'sword',
        x: 6,
        y: 20,
        requiredQuestId: 'q3_wojna_z_moskwa'
      },
      {
        id: 'traktat_ryga',
        name: 'Traktat o podziale Inflant',
        icon: 'crown',
        x: 21,
        y: 21,
        requiredQuestId: 'q4_wojna_o_inflanty'
      }
    ],

    quests: [
      {
        id: 'q1_zygmunt_stary',
        title: 'Początek rządów Zygmunta Starego',
        giverNpcId: 'zygmunt_stary',
        summary: 'Poznaj rządy Zygmunta I Starego od 1506 r., spór z Krzyżakami i ruch egzekucyjny oraz przynieś akt Mazowsza.',
        prerequisites: [],
        offerDialogue: [
          'Witaj na moim dworze! Jestem **Zygmunt I Stary** — władzę w Polsce objąłem w **1506 roku**. Rządzimy w unii z **Wielkim Księstwem Litewskim**, a Jagiellonowie zasiadają też na tronach **Węgier i Czech**.',
          'Jestem zwolennikiem pokojowej polityki — dzięki dyplomacji przyłączyłem do Polski **Mazowsze**. Niestety **zakon krzyżacki** nie godził się z **drugim pokojem toruńskim z 1466 roku**, na mocy którego Polska odzyskała **Pomorze Gdańskie i ziemię chełmińską** oraz otrzymała **Warmię**, i szukał sojuszników nawet u księcia moskiewskiego!',
          'Porozmawiaj obok z moją żoną, **królową Boną Sforzą**, i przynieś z dziedzińca **akt przyłączenia Mazowsza**!'
        ],
        acceptChronicle: ['zygmunt_stary_i_mazowsze'],
        steps: [
          {
            id: 'q1_talk_bona',
            type: 'talk',
            targetNpcId: 'krolowa_bona',
            description: 'Porozmawiaj z królową Boną Sforzą obok króla',
            dialogue: [
              'Dzień dobry! Pochodzę z **Włoch** — wspieram artystów i opłacam polskim studentom zagraniczne studia.',
              'W naszym królestwie narodził się też ważny **ruch egzekucyjny**! Średnia szlachta z niepokojem patrzyła, jak magnaci bogacą się na bezprawnie trzymanych **królewszczyznach**, i zażądała ich zwrotu, by przeznaczyć dochody na **cele wojskowe**.'
            ],
            unlocksChronicle: ['ruch_egzekucyjny']
          },
          {
            id: 'q1_collect_mazowsze',
            type: 'collect',
            itemId: 'traktat_mazowsze',
            description: 'Podnieś akt przyłączenia Mazowsza po lewej stronie dziedzińca'
          }
        ],
        reminderDialogue: [
          'Porozmawiaj z **królową Boną** i podnieś **akt przyłączenia Mazowsza** na zachodzie dziedzińca!'
        ],
        turnInDialogue: [
          'Dziękuję! Sprawdźmy teraz, czy pamiętasz, o jakie ziemie spierał się z nami zakon krzyżacki oraz czym był ruch egzekucyjny.'
        ],
        turnInMinigameId: 'quiz_zygmunt',
        rewardChronicle: ['spor_z_krzyzakami'],
        completeDialogue: [
          'Świetnie! Teraz przejdź na wschód na **Rynek w Krakowie** do **Albrechta Hohenzollerna** albo na południe do **Dowódcy spod Orszy**!'
        ],
        afterDialogue: [
          'Pokojowa dyplomacja pozwoliła bezpiecznie przyłączyć Mazowsze do Korony Polskiej.'
        ]
      },
      {
        id: 'q2_hold_pruski',
        title: 'Hołd pruski na krakowskim rynku',
        giverNpcId: 'albrecht_hohenzollern',
        summary: 'Poznaj losy ostatniej wojny z Krzyżakami (1519–1521), powstanie Prus Książęcych oraz hołd pruski z 1525 roku.',
        prerequisites: ['q1_zygmunt_stary'],
        offerDialogue: [
          'Witaj na **rynku w Krakowie**! Jako wielki mistrz krzyżacki żądałem zwrotu Pomorza Gdańskiego i Warmii, co w **1519 roku** wywołało ostatnią wojnę z Polską. Polskie wojsko dzięki **artylerii** zajęło niemal całe państwo zakonne.',
          'Po czteroletnim **rozejmie z 1521 roku** przeszedłem na **luteranizm** i zostałem świeckim księciem. Dawne państwo zakonne stało się świeckimi **Prusami Książęcymi** ze stolicą w **Królewcu**, a w **1525 roku** złożyłem polskiemu królowi **hołd pruski**!',
          'Porozmawiaj po prawej ze **Stańczykiem** oraz zbierz na placu **sztandar Prus Książęcych** (symbol lenna) i **dokument hołdu lennego z 1525 roku**!'
        ],
        acceptChronicle: ['wojna_1519_1521'],
        steps: [
          {
            id: 'q2_talk_stanczyk',
            type: 'talk',
            targetNpcId: 'stanczyk_blazen',
            description: 'Porozmawiaj z błaznem Stańczykiem na wschodzie rynku',
            dialogue: [
              'Na XIX-wiecznym obrazie Jana Matejki **„Hołd pruski”** wszyscy cieszą się, gdy król nadaje Albrechtowi **sztandar z herbem Prus Książęcych** jako symbol lenna, lecz ja jeden patrzę w przyszłość z niepokojem...',
              'A czy wiesz, że **zakon krzyżacki istnieje nieprzerwanie do dziś**? Liczy ok. **1200 członków** (braci, sióstr i osób świeckich), prowadzi działalność duszpasterską, charytatywną i nauczanie, a siedziba wielkiego mistrza mieści się w **Wiedniu**!'
            ],
            unlocksChronicle: ['zakon_dzis']
          },
          {
            id: 'q2_collect_sztandar',
            type: 'collect',
            itemId: 'sztandar_prus',
            description: 'Podnieś sztandar Prus Książęcych na południowym skraju rynku'
          },
          {
            id: 'q2_collect_akt',
            type: 'collect',
            itemId: 'akt_lenny_1525',
            description: 'Podnieś dokument hołdu lennego z 1525 r. na wschodzie rynku'
          }
        ],
        reminderDialogue: [
          'Porozmawiaj ze **Stańczykiem** i przynieś z rynku **sztandar Prus Książęcych** oraz **dokument hołdu lennego**!'
        ],
        turnInDialogue: [
          'Znakomicie! W akcie z **1525 roku** ja i moi następcy — książęta pruscy — zobowiązaliśmy się wspierać króla Polski z całą siłą w razie wrogiego ataku. Dopasuj teraz pojęcia związane z hołdem pruskim!'
        ],
        turnInMinigameId: 'match_hold_pruski',
        rewardChronicle: ['hold_pruski_1525'],
        completeDialogue: [
          'Brawo! Jeśli jeszcze nie {byłeś|byłaś} na południu u **Dowódcy spod Orszy**, wyruszaj bronić wschodnich granic!'
        ],
        afterDialogue: [
          'W 1525 r. zlikwidowano państwo zakonne w Prusach, a Prusy Książęce stały się lennem Polski.'
        ]
      },
      {
        id: 'q3_wojna_z_moskwa',
        title: 'Smoleńsk i bitwa pod Orszą',
        giverNpcId: 'hetman_orsza',
        summary: 'Poznaj przebieg wojny z Wielkim Księstwem Moskiewskim w latach 1514–1522 i zdobądź raport spod Orszy.',
        prerequisites: ['q1_zygmunt_stary'],
        offerDialogue: [
          'Czołem na wschodniej rubieży! Na początku **XVI wieku** na wschód od Litwy groźnym rywalem stało się **Wielkie Księstwo Moskiewskie**, które zagarnęło znaczną część ziem ruskich.',
          'W **1514 roku** wojska moskiewskie zdobyły ważną litewską twierdzę — **Smoleńsk**, ale jeszcze w tym samym roku połączone wojska polskie i litewskie zwyciężyły w **bitwie pod Orszą**, zatrzymując dalszy pochód wroga!',
          'Odszukaj w obozie na południu **raport spod Orszy (1514 r.)**, zanim omówimy skutki tej wojny!'
        ],
        acceptChronicle: ['smolensk_i_orsza_1514'],
        steps: [
          {
            id: 'q3_collect_rozkaz',
            type: 'collect',
            itemId: 'dzialo_orsza',
            description: 'Znajdź raport spod Orszy na południu warownego obozu'
          }
        ],
        reminderDialogue: [
          'W południowej części warownego obozu leży **raport spod Orszy z 1514 roku** — przynieś go tutaj!'
        ],
        turnInDialogue: [
          'Dziękuję za raport! Wojna trwała w latach **1514–1522** i zakończyła się podpisaniem **rozejmu w 1522 roku**, na mocy którego Moskwa zachowała jednak zdobyty wcześniej Smoleńsk. Odpowiedz na dwa pytania!'
        ],
        turnInMinigameId: 'quiz_moskwa',
        rewardChronicle: ['rozejm_1522'],
        completeDialogue: [
          'Świetnie! Gdy ukończysz także zadanie u **Albrechta Hohenzollerna**, ruszaj na wschód do **Portu w Rydze**, gdzie czeka **Król Zygmunt II August**!'
        ],
        afterDialogue: [
          'Mimo świetnego zwycięstwa pod Orszą w 1514 r. Smoleńsk pozostał po rozejmie w rękach Moskwy.'
        ]
      },
      {
        id: 'q4_wojna_o_inflanty',
        title: 'Rywalizacja o Inflanty',
        giverNpcId: 'zygmunt_august',
        summary: 'Dowiedz się o wojnie o Inflanty (1563–1570) za Zygmunta II Augusta i ułóż wydarzenia na osi czasu.',
        prerequisites: ['q2_hold_pruski', 'q3_wojna_z_moskwa'],
        lockedDialogue: [
          'Nim zajmiemy się sprawą Inflant nad Bałtykiem, ukończ misje na **Rynku w Krakowie** (hołd pruski) oraz pod **Orszą**!'
        ],
        offerDialogue: [
          'Witaj nad Morzem Bałtyckim! W **1548 roku** zmarł mój ojciec Zygmunt Stary, a rządy przejąłem ja — **Zygmunt II August**, ostatni król z rodu Jagiellonów.',
          'Władca Moskwy **Iwan IV Groźny** przyjął tytuł **cara** Rosji i chciał zdobyć dostęp do Bałtyku, atakując podległe Rzeczypospolitej **Inflanty** (dzisiejsza Łotwa i Estonia). W **1563 roku** wybuchła trwająca **siedem lat wojna o Inflanty (1563–1570)** z udziałem **Rzeczypospolitej, Szwecji, Danii i Rosji**!',
          'Przynieś zza drewnianego mostku nad zatoką **traktat o podziale Inflant**, aby zakończyć rokowania!'
        ],
        acceptChronicle: ['zygmunt_ii_august_i_car'],
        steps: [
          {
            id: 'q4_collect_traktat',
            type: 'collect',
            itemId: 'traktat_ryga',
            description: 'Przejdź mostkiem na wybrzeże i podnieś traktat o podziale Inflant'
          }
        ],
        reminderDialogue: [
          'Przejdź przez mostek na południe przystani w Rydze — leży tam **traktat o podziale Inflant**!'
        ],
        turnInDialogue: [
          'Znakomicie! Po siedmiu latach wojny Inflanty podzielono: największą część z portem w **Rydze** otrzymała **Polska**, **Estonia** przypadła Szwecji, a wyspy na Bałtyku — Danii (Rosja nie uzyskała dostępu do morza). Ustaw teraz cztery daty z naszych dziejów na **osi czasu**!'
        ],
        turnInMinigameId: 'timeline_jagiellonowie',
        rewardChronicle: ['wojna_o_inflanty_1563_1570'],
        completeDialogue: [
          'Doskonale! Wróć teraz na północny zachód do **Króla Zygmunta I Starego**, aby podsumować całą epokę ostatnich Jagiellonów!'
        ],
        afterDialogue: [
          'Podział Inflant był niekorzystny dla Rosji, co w przyszłości doprowadziło do kolejnych wojen.'
        ]
      },
      {
        id: 'q5_egzamin_jagiellonowie',
        title: 'Dziedzictwo ostatnich Jagiellonów',
        giverNpcId: 'zygmunt_stary',
        isFinal: true,
        summary: 'Podsumuj czasy ostatnich Jagiellonów, warunki aktu z 1525 r. oraz zdaj egzamin końcowy z całego rozdziału.',
        prerequisites: ['q1_zygmunt_stary', 'q2_hold_pruski', 'q3_wojna_z_moskwa', 'q4_wojna_o_inflanty'],
        lockedDialogue: [
          'Zanim przystąpisz do końcowego sprawdzianu, ukończ wszystkie cztery zadania: u mnie na dworze, na krakowskim rynku, pod Orszą oraz u Zygmunta II Augusta!'
        ],
        offerDialogue: [
          'Witaj ponownie, {młody kronikarzu|młoda kronikarko}! Przemierzyłeś całą Rzeczpospolitą doby ostatnich Jagiellonów.',
          'Zapamiętaj też z aktu powstania Prus Książęcych z **1525 roku**, że książę **Albrecht** oraz jego następcy zobowiązali się przybyć z pomocą zbrojną na każde wezwanie króla Polski, a Polska miała chronić księstwo w razie napaści.',
          'Czas na **egzamin końcowy** z całego rozdziału — sprawdź, ile zapamiętałeś!'
        ],
        acceptChronicle: ['podsumowanie_jagiellonowie'],
        steps: [],
        turnInMinigameId: 'exam_jagiellonowie',
        completeDialogue: [
          'Gratulacje! {Opanowałeś|Opanowałaś} bezbłędnie dzieje **ostatnich Jagiellonów** od **1506 do 1570 roku**!'
        ]
      }
    ],

    minigames: {
      quiz_zygmunt: {
        type: 'quiz',
        title: 'Polityka Zygmunta Starego',
        subtitle: 'Sprawdź wiedzę o początkach panowania Zygmunta I Starego i ruchu egzekucyjnym.',
        questions: [
          {
            question: 'Które ziemie odzyskała lub otrzymała Polska w 1466 r. na mocy drugiego pokoju toruńskiego, czego zwrotu domagali się Krzyżacy za Zygmunta Starego?',
            options: [
              'Pomorze Gdańskie, ziemię chełmińską oraz Warmię',
              'Inflanty, Estonię oraz Smoleńsk',
              'Śląsk, Czechy oraz Węgry',
              'Mazowsze, Kijów oraz Psków'
            ],
            correctIndex: 0,
            hint: 'Sprawdź wpis „Spór z zakonem krzyżackim” w Kronice (klawisz K).',
            explanation: 'Na mocy drugiego pokoju toruńskiego (1466 r.) Polska odzyskała **Pomorze Gdańskie i ziemię chełmińską** oraz otrzymała **Warmię**.'
          },
          {
            question: 'Czego domagał się ruch egzekucyjny średniej szlachty w XVI wieku?',
            options: [
              'Likwidacji wszystkich miast nad Bałtykiem',
              'Zwrotu bezprawnie trzymanych przez magnatów królewszczyzn i przeznaczenia dochodów z nich na wojsko',
              'Oddania Mazowsza zakonowi krzyżackiemu',
              'Przeniesienia stolicy Polski do Królewca'
            ],
            correctIndex: 1,
            hint: 'Królowa Bona wyjaśniła, dlaczego średnia szlachta niepokoiła się bogaceniem magnatów na królewszczyznach.',
            explanation: '**Ruch egzekucyjny** doprowadził do odzyskania przez państwo części dóbr królewskich (królewszczyzn) i przeznaczenia dochodów na cele wojskowe.'
          }
        ]
      },

      match_hold_pruski: {
        type: 'match',
        title: 'Hołd pruski 1525 i zakon dziś',
        subtitle: 'Połącz postacie oraz pojęcia z właściwym znaczeniem historycznym.',
        leftTitle: 'Pojęcie / postać',
        rightTitle: 'Znaczenie w historii',
        instructions: 'Kliknij element po lewej, a następnie pasujący opis po prawej stronie.',
        wrongHint: 'To nie ta para! Zajrzyj do Kroniki wiedzy — sprawdź wpisy o hołdzie pruskim i zakonie.',
        successMessage: 'Świetnie! Wszystkie pięć par dotyczących hołdu pruskiego dopasowane bezbłędnie!',
        pairs: [
          { left: 'Albrecht Hohenzollern', right: 'Ostatni wielki mistrz krzyżacki; przeszedł na luteranizm i został księciem pruskim' },
          { left: 'Prusy Książęce', right: 'Świeckie państwo ze stolicą w Królewcu powstałe po likwidacji państwa zakonnego' },
          { left: 'Hołd pruski (1525 r.)', right: 'Uroczyste złożenie hołdu lennego królowi Zygmuntowi I Staremu w Krakowie' },
          { left: 'Stańczyk', right: 'Słynny błazen królewski uwieczniony przez Jana Matejkę z zatroskaną miną' },
          { left: 'Zakon krzyżacki dzisiaj', right: 'Działa charytatywnie i duszpastersko (ok. 1200 członków), z siedzibą w Wiedniu' }
        ]
      },

      quiz_moskwa: {
        type: 'quiz',
        title: 'Wojna z Moskwą (1514–1522)',
        subtitle: 'Sprawdź, co zapamiętałeś o zmaganiach na wschodzie.',
        questions: [
          {
            question: 'Jak zakończyły się zmagania polsko-litewsko-moskiewskie w 1514 roku?',
            options: [
              'Polska odzyskała Moskwę bez walki',
              'Moskwa zdobyła Smoleńsk, ale połączone wojska polskie i litewskie zwyciężyły w bitwie pod Orszą',
              'Wyprawę przerwano przed rozpoczęciem walk',
              'Krzyżacy zdobyli Kraków'
            ],
            correctIndex: 1,
            hint: 'Sprawdź wpis „Smoleńsk i bitwa pod Orszą (1514 r.)” w swojej Kronice.',
            explanation: 'W **1514 r.** Moskwa zajęła ważną litewską twierdzę **Smoleńsk**, lecz wojska polsko-litewskie pokonały ją pod **Orszą**, powstrzymując dalszy pochód.'
          },
          {
            question: 'Co postanowiono w rozejmie podpisanym z Moskwą w 1522 roku?',
            options: [
              'Wielkie Księstwo Moskiewskie musiało oddać Smoleńsk',
              'Wielkie Księstwo Moskiewskie utrzymało zdobyte wcześniej ziemie (ze Smoleńskiem)',
              'Litwa przyłączyła się do państwa moskiewskiego',
              'Utworzono wspólny port w Rydze'
            ],
            correctIndex: 1,
            hint: 'Dowódca spod Orszy wspomniał o warunkach rozejmu z 1522 roku.',
            explanation: 'Na mocy rozejmu z **1522 roku** Wielkie Księstwo Moskiewskie zatrzymało zdobyte wcześniej ziemie ze **Smoleńskiem**.'
          }
        ]
      },

      timeline_jagiellonowie: {
        type: 'timeline',
        title: 'Oś czasu ostatnich Jagiellonów',
        subtitle: 'Ustaw wydarzenia z lat 1506–1570 od najwcześniejszego do najpóźniejszego.',
        instructions: 'Użyj przycisków ▲ i ▼, aby ułożyć wydarzenia w kolejności chronologicznej, i kliknij „Sprawdź kolejność”.',
        wrongHint: 'Zielone karty są na dobrym miejscu! Kolejność: objęcie tronu przez Zygmunta Starego → Orsza → hołd pruski → wojna o Inflanty.',
        successMessage: 'Brawo! Wszystkie wydarzenia od 1506 do 1563 roku ułożone bezbłędnie!',
        events: [
          { id: 'ev_1506', title: 'Zygmunt I Stary obejmuje tron w Polsce', year: 1506, yearLabel: '1506 r.' },
          { id: 'ev_1514', title: 'Utrata Smoleńska i zwycięska bitwa pod Orszą', year: 1514, yearLabel: '1514 r.' },
          { id: 'ev_1525', title: 'Hołd pruski Albrechta Hohenzollerna w Krakowie', year: 1525, yearLabel: '1525 r.' },
          { id: 'ev_1563', title: 'Wybuch siedmioletniej wojny o Inflanty', year: 1563, yearLabel: '1563 r.' }
        ]
      },

      exam_jagiellonowie: {
        type: 'quiz',
        title: 'Sprawdzian końcowy: Ostatni Jagiellonowie',
        subtitle: 'Odpowiedz na 5 pytań przekrojowych z całej lekcji!',
        questions: [
          {
            question: 'Które ziemie i w jaki sposób przyłączył Zygmunt I Stary do Polski dzięki swojej dyplomacji?',
            options: [
              'Mazowsze, należące wcześniej do książąt piastowskich',
              'Królewiec, po pokonaniu Szwecji',
              'Estonię, po pokoju w Toruniu',
              'Mołdawię, po wyprawie morskiej'
            ],
            correctIndex: 0,
            hint: 'Sprawdź pierwszy wpis Kroniki: „Zygmunt I Stary i Mazowsze”.',
            explanation: '**Zygmunt I Stary** był zwolennikiem pokojowej polityki i dzięki dyplomacji przyłączył do Polski **Mazowsze**.'
          },
          {
            question: 'Jaki symbol zależności lennej otrzymał Albrecht Hohenzollern w 1525 roku i co wynikało z aktu lennego?',
            options: [
              'Złotą koronę; brak jakichkolwiek obowiązków wobec Polski',
              'Sztandar z herbem Prus Książęcych; książę i jego następcy mieli pomagać zbrojnie polskiemu królowi',
              'Klucze do Gdańska; prawo bicia polskich monet',
              'Berło papieskie; zakaz wprowadzania luteranizmu'
            ],
            correctIndex: 1,
            hint: 'Zajrzyj do wpisów „Hołd pruski (1525 r.)” oraz „Dziedzictwo ostatnich Jagiellonów”.',
            explanation: 'Król wręczył Albrechtowi **sztandar z herbem Prus Książęcych**, a umowa lenna zobowiązywała zarówno Albrechta, jak i jego następców do pomocy zbrojnej dla Polski.'
          },
          {
            question: 'Kto był ostatnim władcą z dynastii Jagiellonów na polskim tronie i jaki tytuł przyjął władca Moskwy za jego rządów?',
            options: [
              'Zygmunt II August; władca Moskwy Iwan IV Groźny przyjął tytuł cara',
              'Aleksander Jagiellończyk; tytuł księcia kurlandzkiego',
              'Jan Olbracht; tytuł cesarza rzymskiego',
              'Kazimierz Jagiellończyk; tytuł wielkiego mistrza'
            ],
            correctIndex: 0,
            hint: 'Sprawdź wpis „Zygmunt II August i car Rosji”.',
            explanation: 'Po śmierci Zygmunta Starego (1548 r.) rządził jego syn **Zygmunt II August**, a w Moskwie **Iwan IV Groźny** przyjął tytuł **cara**.'
          },
          {
            question: 'Jakie cztery państwa walczyły w siedmioletniej wojnie o Inflanty (1563–1570) i jak podzielono te ziemie?',
            options: [
              'Polska, Francja, Turcja i Prusy; wszystko przypadło Rosji',
              'Rzeczpospolita, Szwecja, Dania i Rosja; największą część (z Rygą) otrzymała Polska, Estonię Szwecja, a wyspy Dania',
              'Polska, Czechy, Węgry i Zakon; Inflanty pozostały niepodległe',
              'Litwa, Moskwa, Austria i Anglia; podzielono je między Danię i Rosję'
            ],
            correctIndex: 1,
            hint: 'Sprawdź w Kronice wpis „Wojna o Inflanty (1563–1570)”.',
            explanation: 'W wojnie walczyły **Rzeczpospolita, Szwecja, Dania i Rosja** — największą część Inflant (z portem w **Rydze**) otrzymała Polska, **Estonię** Szwecja, a wyspy Dania.'
          },
          {
            question: 'Czym współcześnie zajmuje się zakon krzyżacki i gdzie znajduje się siedziba jego wielkiego mistrza?',
            options: [
              'Zakon został całkowicie rozwiązany przez papieża w XVI wieku',
              'Zajmuje się działalnością duszpasterską, charytatywną, kulturalną i nauczaniem; siedziba wielkiego mistrza jest w Wiedniu',
              'Prowadzi wyłącznie kopalnie w Prusach Książęcych',
              'Zarządza zamkiem na Wawelu w Krakowie'
            ],
            correctIndex: 1,
            hint: 'Sprawdź wpis „Dzisiejsza działalność zakonu krzyżackiego”.',
            explanation: 'Zakon krzyżacki nigdy nie został rozwiązany — liczy dziś ok. 1200 członków, pomaga potrzebującym, uczy, a siedziba wielkiego mistrza mieści się w **Wiedniu**.'
          }
        ]
      }
    },

    chronicle: [
      {
        id: 'zygmunt_stary_i_mazowsze',
        year: '1506–1548',
        title: 'Zygmunt I Stary i Mazowsze',
        lockedHint: 'Porozmawiaj z królem Zygmuntem I Starym na dziedzińcu.',
        text: 'W **1506 roku** rządy objął **Zygmunt I Stary** (syn Kazimierza Jagiellończyka). Polska była w unii z Litwą, a Jagiellonowie rządzili też w Czechach i na Węgrzech. Dzięki pokojowej dyplomacji król przyłączył do Polski **Mazowsze**, a jego żona **Bona Sforza** wspierała sztukę i studentów.',
        shortRecap: '**Zygmunt I Stary** (1506–1548) przyłączył **Mazowsze**, a królowa **Bona** była mecenaską nauki i sztuki.'
      },
      {
        id: 'ruch_egzekucyjny',
        year: 'XVI w.',
        title: 'Ruch egzekucyjny szlachty',
        lockedHint: 'Porozmawiaj z królową Boną Sforzą na dworze.',
        text: 'Średnia szlachta niepokoiła się bogaceniem magnatów dzięki bezprawnemu trzymaniu **królewszczyzn**. Powstał **ruch egzekucyjny**, który wywalczył zwrot części dóbr królewskich państwu i przeznaczenie płynących z nich dochodów na **cele wojskowe**.',
        shortRecap: '**Ruch egzekucyjny** odzyskał część królewszczyzn od magnatów i przeznaczył dochody na wojsko.'
      },
      {
        id: 'spor_z_krzyzakami',
        year: '1466–1519',
        title: 'Spór z zakonem krzyżackim',
        lockedHint: 'Ukończ pierwszą misję u Zygmunta I Starego.',
        text: 'Krzyżacy nie godzili się z **drugim pokojem toruńskim (1466 r.)**, na mocy którego Polska odzyskała **Pomorze Gdańskie i ziemię chełmińską** oraz otrzymała **Warmię**. Rycerze zakonni szukali przeciwko Polsce sojuszników — w tym księcia moskiewskiego.',
        shortRecap: 'Zakon żądał zwrotu ziem utraconych w **1466 r.** i szukał sojuszników przeciwko Polsce.'
      },
      {
        id: 'wojna_1519_1521',
        year: '1519–1521',
        title: 'Ostatnia wojna z Krzyżakami i Prusy Książęce',
        lockedHint: 'Spotkaj Albrechta Hohenzollerna na Rynku w Krakowie.',
        text: 'Gdy wielkim mistrzem został **Albrecht Hohenzollern**, wybuchła ostatnia wojna (**1519–1521**). Dzięki **artylerii** Polacy opanowali niemal całe państwo zakonne i zawarli **rozejm (1521 r.)**. Albrecht przeszedł na **luteranizm** i utworzył świeckie **Prusy Książęce** ze stolicą w **Królewcu**.',
        shortRecap: 'Po wojnie **1519–1521** Albrecht przeszedł na luteranizm i założył świeckie **Prusy Książęce**.'
      },
      {
        id: 'zakon_dzis',
        year: 'Współcześnie',
        title: 'Dzisiejsza działalność zakonu krzyżackiego',
        lockedHint: 'Porozmawiaj ze Stańczykiem na Rynku w Krakowie.',
        text: 'Mimo likwidacji państwa w Prusach zakon krzyżacki nigdy nie został rozwiązany. Istnieje do dziś w kilku krajach Europy, liczy ok. **1200 członków** i zajmuje się działalnością **duszpasterską, charytatywną, kulturalną i nauczaniem**. Wielki mistrz urzęduje w **Wiedniu**.',
        shortRecap: 'Zakon krzyżacki działa do dziś (siedziba w **Wiedniu**) jako zgromadzenie charytatywne i duszpasterskie.'
      },
      {
        id: 'hold_pruski_1525',
        year: '1525 r.',
        title: 'Hołd pruski w Krakowie',
        lockedHint: 'Ukończ zadanie u Albrechta Hohenzollerna.',
        text: 'W **1525 roku** na krakowskim rynku **Albrecht Hohenzollern** złożył królowi Zygmuntowi I Staremu uroczysty **hołd lenny** (**hołd pruski**), otrzymując sztandar Prus Książęcych. Zobowiązał się wspierać Polskę zbrojnie. Scenę tę (z zatroskanym **Stańczykiem**) namalował **Jan Matejko**.',
        shortRecap: 'W **1525 r.** w Krakowie Albrecht Hohenzollern złożył **hołd pruski** Zygmuntowi I Staremu.'
      },
      {
        id: 'smolensk_i_orsza_1514',
        year: '1514 r.',
        title: 'Smoleńsk i bitwa pod Orszą',
        lockedHint: 'Porozmawiaj z Dowódcą spod Orszy w warownym obozie.',
        text: 'Wielkie Księstwo Moskiewskie zagarnęło wiele ziem ruskich Litwy, a w **1514 roku** zdobyło twierdzę **Smoleńsk**. Jeszcze w tym samym roku połączone wojska polskie i litewskie pokonały armię moskiewską w **bitwie pod Orszą**, zatrzymując dalsze podboje.',
        shortRecap: 'W **1514 r.** Moskwa zajęła **Smoleńsk**, ale przegrała z Polską i Litwą w **bitwie pod Orszą**.'
      },
      {
        id: 'rozejm_1522',
        year: '1514–1522',
        title: 'Rozejm z Moskwą w 1522 roku',
        lockedHint: 'Ukończ zadanie u Dowódcy spod Orszy.',
        text: 'Wojna polsko-litewsko-moskiewska trwała od **1514 do 1522 roku**. Podpisany w **1522 r.** rozejm powstrzymał kolejne ataki, ale Wielkie Księstwo Moskiewskie zatrzymało zdobyte wcześniej ziemie ze Smoleńskiem.',
        shortRecap: 'Rozejm z **1522 r.** zakończył wojnę, pozostawiając Smoleńsk w rękach Moskwy.'
      },
      {
        id: 'zygmunt_ii_august_i_car',
        year: '1548 r.',
        title: 'Zygmunt II August i car Rosji',
        lockedHint: 'Spotkaj króla Zygmunta II Augusta w Porcie w Rydze.',
        text: 'Po śmierci Zygmunta Starego w **1548 roku** rządy przejął jego syn **Zygmunt II August** — ostatni Jagiellon na polskim tronie. W tym samym czasie władca Moskwy **Iwan IV Groźny** przyjął tytuł **cara** i zapragnął dostępu do Bałtyku przez **Inflanty**.',
        shortRecap: 'Od **1548 r.** rządził **Zygmunt II August**, broniąc Inflant przed carem **Iwanem IV Groźnym**.'
      },
      {
        id: 'wojna_o_inflanty_1563_1570',
        year: '1563–1570',
        title: 'Wojna o Inflanty i ich podział',
        lockedHint: 'Ukończ zadanie u Zygmunta II Augusta w Rydze.',
        text: 'W **1563 roku** wybuchła siedmioletnia **wojna o Inflanty** z udziałem **Rzeczypospolitej, Szwecji, Danii i Rosji**. Pokój z **1570 r.** podzielił Inflanty: największą część (z portem w **Rydze**) otrzymała Polska, **Estonię** — Szwecja, a wyspy — Dania.',
        shortRecap: 'W **1563–1570** Rzeczpospolita, Szwecja, Dania i Rosja walczyły o **Inflanty** — Polska zdobyła ich większą część z **Rygą**.'
      },
      {
        id: 'podsumowanie_jagiellonowie',
        year: '1506–1572',
        title: 'Dziedzictwo ostatnich Jagiellonów',
        lockedHint: 'Wróć do króla Zygmunta I Starego na finał lekcji.',
        text: 'Ostatnimi Jagiellonami na polskim tronie byli **Zygmunt I Stary** i **Zygmunt II August**. Zlikwidowano państwo krzyżackie w Prusach (**1525 r.**), a akt powstania Prus Książęcych trwale zobowiązywał Albrechta i jego następców do wspierania króla Polski w razie wojny.',
        shortRecap: 'Ostatni Jagiellonowie umocnili pozycję Polski nad Bałtykiem i przekształcili Prusy Zakonne w polskie lenno.'
      }
    ],

    arcade: {
      theme: 'krakow',
      subtitle: 'Krakowski Rynek, hołd pruski i walka o Inflanty',
      cards: [
        { id: 'c1', cue: '1506–1548', answer: 'Lata panowania króla Zygmunta I Starego', category: 'date' },
        { id: 'c2', cue: '1514 r.', answer: 'Zwycięska bitwa pod Orszą i utrata Smoleńska', category: 'date' },
        { id: 'c3', cue: '1519–1521', answer: 'Ostatnia wojna Polski z zakonem krzyżackim', category: 'date' },
        { id: 'c4', cue: '1522 r.', answer: 'Rozejm kończący wojnę z Moskwą (Smoleńsk dla Moskwy)', category: 'date' },
        { id: 'c5', cue: '1525 r.', answer: 'Hołd pruski Albrechta Hohenzollerna w Krakowie', category: 'date' },
        { id: 'c6', cue: '1548 r.', answer: 'Początek rządów ostatniego Jagiellona — Zygmunta II Augusta', category: 'date' },
        { id: 'c7', cue: '1563–1570', answer: 'Wojna o Inflanty z udziałem Rosji, Szwecji i Danii', category: 'date' },
        { id: 'c8', cue: 'Albrecht Hohenzollern', answer: 'Ostatni wielki mistrz, pierwszy świecki książę Prus', category: 'person' },
        { id: 'c9', cue: 'Iwan IV Groźny', answer: 'Car Rosji walczący z Polską i Litwą o dostęp do Inflant', category: 'person' },
        { id: 'c10', cue: 'Ruch egzekucyjny', answer: 'Dążenie szlachty do zwrotu bezprawnie zajętych królewszczyzn', category: 'term' },
        { id: 'c11', cue: 'Prusy Książęce', answer: 'Świeckie państwo luterańskie będące lennem Polski', category: 'term' },
        { id: 'c12', cue: 'Przyłączenie Mazowsza', answer: 'Włączenie ziem wokół Warszawy do Korony za Zygmunta Starego', category: 'term' }
      ]
    }
  });
})();
