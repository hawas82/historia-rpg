(function () {
  'use strict';

  window.HistGame.registerLevel({
    id: 'level-02-demokracja-szlachecka',
    order: 2,
    title: 'Poziom 2: Demokracja szlachecka',
    era: 'XV – XVI w. (1493 – 1505 r.)',
    music: 'rzeczypospolita',
    description:
      'Odwiedź zagrodę szlachecką, plac sejmiku ziemskiego, obóz pospolitego ruszenia i salę sejmu walnego. Poznaj warstwy szlachty, trzy stany sejmujące oraz konstytucję Nihil novi z 1505 roku.',
    heroSpawn: { x: 7, y: 7 },
    introSpeakerId: 'kronikarz_start',
    introDialogue: [
      'Witaj w czasach **Rzeczypospolitej szlacheckiej**, {młody kronikarzu|młoda kronikarko}! Jesteśmy na przełomie **XV i XVI wieku**.',
      'Poznasz tu ustrój zwany **demokracją szlachecką**, dowiesz się, kim byli magnaci i gołota, jak obradowały **sejmiki ziemskie** i **sejm walny** oraz co zmieniła konstytucja **Nihil novi** z **1505 roku**.',
      'Podejdź najpierw do **Bartosza z Zagrody** tu na dziedzińcu — ma nad sobą złoty wykrzyknik **!**.'
    ],

    // 32 kolumny x 24 wiersze
    map: [
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
      'TPPPPPPPPPPPPPP..TT.KKKKKKKK..TT',
      'TP..RRRRRRR...P..TT.KKKKKKKK...T',
      'TP..RRRRRRR...P.....KKKKKKKK...T',
      'TP..WWWDWWW...P.....CCCDCCCC...T',
      'TP.A=======A..P....X========X..T',
      'TP..=======,,,G,,,,==========..T',
      'TP.F=======,,,G,,,,==========..T',
      'TP..===.===...P..S.====,,====.HT',
      'TP..A..,,.....P........,,......T',
      'TPPPPPPGGPPPPPP...T....,,...T..T',
      'T......,,.........T....,,......T',
      'T..RRRRR,,,.....H......,,..TT..T',
      'T..RRRRR,,,..S.........,,......T',
      'T..WWDWW,,,....,,,,,,,,,,,,,,,.T',
      'T..=======,,,..,,,,,,,,,,,,,,,.T',
      'T.A=======,,,......===.=======.T',
      'T..=======,,,..T...===F=======.T',
      'T..A.....A,,.......===.=======.T',
      'T..~~~~~..,,,....H..RRR...RRR..T',
      'T..~~~~~....,,,.....WDW...WDW..T',
      'T.H.....A....,,,,...X.......X..T',
      'T....O......T....,,,,......O...T',
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'
    ],

    zones: [
      { id: 'zagroda', name: 'Zagroda i Dziedziniec Szlachecki', x1: 1, y1: 1, x2: 14, y2: 10 },
      { id: 'sejm_walny', name: 'Zamek Sejmowy w Piotrkowie', x1: 15, y1: 1, x2: 30, y2: 10 },
      { id: 'sejmik', name: 'Plac Sejmiku Ziemskiego', x1: 1, y1: 11, x2: 15, y2: 22 },
      { id: 'oboz', name: 'Obóz Pospolitego Ruszenia', x1: 16, y1: 11, x2: 30, y2: 22 }
    ],

    npcs: [
      {
        id: 'szlachcic_zagrodowy',
        name: 'Bartosz z Zagrody',
        role: 'Szlachcic zagrodowy',
        sprite: 'wedrowiec',
        x: 6,
        y: 5,
        dir: 'down',
        idleDialogue: [
          'Choć moje gospodarstwo jest niewielkie, noszę **szablę** i mam **herb Nałęcz** nad progiem — wszyscy szlachcice są sobie równi!'
        ]
      },
      {
        id: 'szlachcic_golota',
        name: 'Maciej Gołota',
        role: 'Uboższy szlachcic',
        sprite: 'kronikarz',
        x: 10,
        y: 8,
        dir: 'left',
        idleDialogue: [
          'Nie mam własnej ziemi, więc zaciągam się do wojska lub służę u **magnata**. O moim pochodzeniu świadczy **szabla** u boku!'
        ]
      },
      {
        id: 'marszalek_sejmiku',
        name: 'Starosta na Sejmiku',
        role: 'Przewodniczący sejmiku ziemskiego',
        sprite: 'mieszko',
        x: 7,
        y: 16,
        dir: 'up',
        idleDialogue: [
          'Na **sejmiku ziemskim** załatwiamy sprawy naszego regionu, wybieramy posłów i dajemy im **instrukcje** na sejm walny.'
        ]
      },
      {
        id: 'rotmistrz',
        name: 'Hetman Pospolitego Ruszenia',
        role: 'Dowódca wojsk szlacheckich',
        sprite: 'rycerz',
        x: 21,
        y: 16,
        dir: 'left',
        idleDialogue: [
          'Gdy król wzywa **pospolite ruszenie**, każdy szlachcic musi stawić się do obrony kraju z własnym uzbrojeniem!'
        ]
      },
      {
        id: 'posel_ziemski',
        name: 'Poseł z Izby Poselskiej',
        role: 'Przedstawiciel średniej szlachty',
        sprite: 'otton',
        x: 27,
        y: 16,
        dir: 'left',
        idleDialogue: [
          'W **izbie poselskiej** zasiada od **140 do 170 posłów**. Na sejmie walnym musimy głosować zgodnie z instrukcją naszego sejmiku!'
        ]
      },
      {
        id: 'senator',
        name: 'Biskup — Senator',
        role: 'Członek Senatu (rady królewskiej)',
        sprite: 'jordan',
        x: 21,
        y: 6,
        dir: 'down',
        idleDialogue: [
          'W **Senacie** zasiadają najwyżsi urzędnicy, **biskupi, wojewodowie i kasztelanowie** — razem z królem i posłami tworzymy **trzy stany sejmujące**.'
        ]
      },
      {
        id: 'krol_aleksander',
        name: 'Król Aleksander Jagiellończyk',
        role: 'Władca Polski (1505 r.)',
        sprite: 'chrobry',
        x: 26,
        y: 6,
        dir: 'down',
        idleDialogue: [
          'Nim porozmawiasz ze mną o konstytucji **Nihil novi** z **1505 roku**, poznaj szlachtę, sejmiki, obóz rycerski oraz Senat!'
        ]
      }
    ],

    items: [
      {
        id: 'tarcza_nalecz',
        name: 'Tarcza z herbem Nałęcz',
        icon: 'shield',
        x: 3,
        y: 8,
        requiredQuestId: 'q1_szlachta'
      },
      {
        id: 'szabla_szlachecka',
        name: 'Szabla szlachecka',
        icon: 'sword',
        x: 12,
        y: 8,
        requiredQuestId: 'q1_szlachta'
      },
      {
        id: 'instrukcja_poselska',
        name: 'Instrukcja poselska',
        icon: 'scroll',
        x: 4,
        y: 18,
        requiredQuestId: 'q3_sejmik'
      },
      {
        id: 'akt_krolewszczyzny',
        name: 'Nadanie królewszczyzny',
        icon: 'coin',
        x: 14,
        y: 18,
        requiredQuestId: 'q3_sejmik'
      },
      {
        id: 'ksiega_nihil_novi',
        name: 'Księga ustaw sejmowych',
        icon: 'book',
        x: 24,
        y: 21,
        requiredQuestId: 'q4_sejm_walny'
      }
    ],

    quests: [
      {
        id: 'q1_szlachta',
        title: 'Szabla i herb Nałęcz',
        giverNpcId: 'szlachcic_zagrodowy',
        summary: 'Poznaj pochodzenie stanu szlacheckiego i przynieś Bartoszowi tarczę z herbem Nałęcz oraz szablę.',
        prerequisites: [],
        offerDialogue: [
          'Czołem, {młody kronikarzu|młoda kronikarko}! Jestem **Bartosz**, szlachcic z tej zagrody. Wywodzimy się od dawnego **rycerstwa**, które pod koniec **XV wieku** zaczęło zarządzać majątkami ziemskimi.',
          'Stanowimy tylko **6–10 procent** społeczeństwa Rzeczypospolitej, lecz uważamy się za równych sobie i pełnoprawnych obywateli. Mieszczanie i chłopi zwracają się do nas z szacunkiem: **„jaśnie panie”**.',
          'Zanieś mi proszę dwie rodzinne pamiątki z dziedzińca: **tarczę z herbem Nałęcz** (używało go ponad 900 rodów!) oraz **szablę**.'
        ],
        acceptChronicle: ['stan_szlachecki'],
        steps: [
          {
            id: 'q1_collect_shield',
            type: 'collect',
            itemId: 'tarcza_nalecz',
            description: 'Podnieś tarczę z herbem Nałęcz na zachodzie dziedzińca'
          },
          {
            id: 'q1_collect_sword',
            type: 'collect',
            itemId: 'szabla_szlachecka',
            description: 'Podnieś szablę szlachecką na wschodzie dziedzińca'
          }
        ],
        reminderDialogue: [
          'Rozejrzyj się po dolnych rogach naszego dziedzińca — leżą tam **tarcza z herbem Nałęcz** oraz **szabla**!'
        ],
        turnInDialogue: [
          'Wspaniale! W czerwonym polu herbu **Nałęcz** widnieje srebrna chustka zwana **nałęczką**, a **szabla** była oznaką szlachectwa (choć z czasem mogli ją nosić także mieszczanie np. z Krakowa). Sprawdź swoją wiedzę!'
        ],
        turnInMinigameId: 'quiz_szlachta',
        rewardChronicle: ['herb_i_szabla'],
        completeDialogue: [
          'Znakomicie! Wpis o **szabli i herbie Nałęcz** trafił do Kroniki.',
          'Podejdź teraz obok do **Macieja Gołoty** lub ruszaj południową bramą na **Plac Sejmiku Ziemskiego**!'
        ],
        afterDialogue: [
          'Wszystkich szlachciców — od bogacza po właściciela małej zagrody — łączyło poczucie równości stanu szlacheckiego.'
        ]
      },
      {
        id: 'q2_warstwy',
        title: 'Od magnata do gołoty',
        giverNpcId: 'szlachcic_golota',
        summary: 'Dowiedz się, jak bardzo różniła się szlachta pod względem majątku, i dopasuj grupy do opisów.',
        prerequisites: ['q1_szlachta'],
        offerDialogue: [
          'Witaj! Jestem **Maciej Gołota**. Choć wszyscy szlachcice mają równe prawa, bardzo różnimy się bogactwem!',
          'Na samym szczycie stoi **magnateria** (najbogatsi panowie o ogromnych majątkach), niżej jest **szlachta średnia** zasiadająca w izbie poselskiej, potem **szlachta zagrodowa**, a na końcu **gołota** — bez własnej ziemi, służąca u magnatów lub w wojsku.',
          'Porozmawiaj jeszcze raz z **Bartoszem z Zagrody**, jak żyje szlachta zagrodowa, i wróć do mnie na zadanie!'
        ],
        steps: [
          {
            id: 'q2_talk_bartosz',
            type: 'talk',
            targetNpcId: 'szlachcic_zagrodowy',
            description: 'Zapytaj Bartosza z Zagrody o życie szlachty zagrodowej',
            dialogue: [
              'Pytasz o **szlachtę zagrodową**? Mamy niewielkie gospodarstwa — **zagrody** — i podobnie jak chłopi sami pracujemy fizycznie w polu.',
              'Mimo skromnego majątku bardzo podkreślamy swoje pochodzenie: umieszczamy **herby rodowe** nad wejściem do domów, a w kościele zajmujemy osobne ławki!'
            ]
          }
        ],
        reminderDialogue: [
          'Zapytaj **Bartosza z Zagrody** na północy dziedzińca, jak mieszka i pracuje szlachta zagrodowa, a potem wróć do mnie!'
        ],
        turnInDialogue: [
          'Teraz znasz już wszystkie cztery warstwy stanu szlacheckiego! Połącz każdą grupę z jej opisem.'
        ],
        turnInMinigameId: 'match_warstwy',
        rewardChronicle: ['zroznicowanie_szlachty'],
        completeDialogue: [
          'Brawo! Pamiętasz też przysłowie: **„Szlachcic na zagrodzie równy wojewodzie”** — bogactwo nie zmieniało praw szlachcica wobec państwa.',
          'Jeśli jeszcze nie {odwiedziłeś|odwiedziłaś} **Placu Sejmiku** na południu, ruszaj tam przez bramę!'
        ],
        afterDialogue: [
          'Nawet najbiedniejsza gołota nosiła szablę przy boku jako znak rycerskiego pochodzenia.'
        ]
      },
      {
        id: 'q3_sejmik',
        title: 'Głos sejmiku ziemskiego',
        giverNpcId: 'marszalek_sejmiku',
        summary: 'Zdobądź instrukcję poselską oraz akt nadania królewszczyzny i poznaj działanie sejmików ziemskich.',
        prerequisites: ['q1_szlachta'],
        offerDialogue: [
          'Witaj na **sejmiku ziemskim**! To tu szlachta z danego regionu podejmuje decyzje w sprawach lokalnych i wybiera swoich posłów na **sejm walny**.',
          'Posłowie muszą potem głosować ściśle według naszych **instrukcji**. A wiesz, jak król zabiegał o poparcie dostojników? Nadawał im dochodowe ziemie władcy zwane **królewszczyznami**!',
          'Odszukaj na placu **instrukcję poselską** oraz **nadanie królewszczyzny**, aby przygotować obrady.'
        ],
        acceptChronicle: ['sejmiki_ziemskie'],
        steps: [
          {
            id: 'q3_collect_instrukcja',
            type: 'collect',
            itemId: 'instrukcja_poselska',
            description: 'Znajdź instrukcję poselską po lewej stronie placu sejmiku'
          },
          {
            id: 'q3_collect_krolewszczyzna',
            type: 'collect',
            itemId: 'akt_krolewszczyzny',
            description: 'Znajdź nadanie królewszczyzny po prawej stronie placu'
          }
        ],
        reminderDialogue: [
          'Na placu sejmiku wciąż leżą **instrukcja poselska** (na zachodzie) i **nadanie królewszczyzny** (na wschodzie).'
        ],
        turnInDialogue: [
          'Świetnie! Sejmiki ziemskie były fundamentem ustroju zwanego **demokracją szlachecką**, w którym szlachta współrządziła państwem wraz z królem. Odpowiedz na dwa pytania!'
        ],
        turnInMinigameId: 'quiz_sejmik',
        rewardChronicle: ['demokracja_i_krolewszczyzny'],
        completeDialogue: [
          'Doskonale! Gdy ukończysz także zadanie u **Macieja Gołoty**, udaj się na północny wschód do **Zamku Sejmowego** i porozmawiaj z **Biskupem — Senatorem**!'
        ],
        afterDialogue: [
          'Instrukcje poselskie wiązały posłów na sejmie walnym — nie wolno im było głosować wbrew woli swojego sejmiku.'
        ]
      },
      {
        id: 'q4_sejm_walny',
        title: 'Trzy stany i obrońcy kraju',
        giverNpcId: 'senator',
        summary: 'Poznaj sejm walny z 1493 r., pospolite ruszenie oraz najważniejszych urzędników Rzeczypospolitej.',
        prerequisites: ['q2_warstwy', 'q3_sejmik'],
        lockedDialogue: [
          'Zanim przystąpimy do obrad sejmu walnego, ukończ zadania u **Macieja Gołoty** w zagrodzie oraz u **Starosty na Sejmiku**!'
        ],
        offerDialogue: [
          'Szczęść Boże przed Zamkiem Sejmowym! Pierwszy dwuizbowy **sejm walny** odbył się w **1493 roku**. Zbieramy się co dwa lata — najpierw w **Piotrkowie**, a od połowy XVI w. w **Warszawie lub Grodnie**.',
          'Na sejmie walnym ustanawiamy prawa, podatki i traktaty, a decyzje wymagają **jednomyślności**. Obradują tu **trzy stany sejmujące**: **król**, **Senat** oraz **izba poselska** (140–170 posłów).',
          'Zejdź teraz na południe do **Obozu Pospolitego Ruszenia**: porozmawiaj z **Hetmanem** o prawach i obowiązkach szlachty oraz przynieś z obozu **księgę ustaw sejmowych**!'
        ],
        acceptChronicle: ['sejm_walny_1493'],
        steps: [
          {
            id: 'q4_talk_rotmistrz',
            type: 'talk',
            targetNpcId: 'rotmistrz',
            description: 'Porozmawiaj z Hetmanem w Obozie Pospolitego Ruszenia na południu',
            dialogue: [
              'Baczność, {młody kronikarzu|młoda kronikarko}! Królowie nadali szlachcie liczne **przywileje** — nie płaci większości podatków, a władca nie może bez jej zgody nałożyć nowych obciążeń ani zwołać jej pod broń.',
              'W zamian szlachta ma obowiązek bronić kraju w ramach **pospolitego ruszenia** — każdy z własnych funduszy kupuje uzbrojenie! A w państwie pomagają najważniejsi urzędnicy: **hetman** dowodzi wojskiem, **kanclerz** kieruje polityką zagraniczną i kancelarią, a **podskarbi** zarządza skarbem.'
            ],
            unlocksChronicle: ['przywileje_i_pospolite_ruszenie']
          },
          {
            id: 'q4_collect_nihil',
            type: 'collect',
            itemId: 'ksiega_nihil_novi',
            description: 'Zabierz księgę ustaw sejmowych spomiędzy namiotów w obozie'
          }
        ],
        reminderDialogue: [
          'Zejdź do **Obozu Pospolitego Ruszenia** na południe od Zamku — porozmawiaj z **Hetmanem** i przynieś **księgę ustaw sejmowych**.'
        ],
        turnInDialogue: [
          'Znasz już budowę sejmu walnego, obowiązki wojskowe szlachty i role głównych urzędników! Dopasuj teraz stany sejmujące i urzędy do ich zadań.'
        ],
        turnInMinigameId: 'match_sejm_i_urzedy',
        rewardChronicle: ['trzy_stany_i_urzedy'],
        completeDialogue: [
          'Znakomicie! Teraz podejdź tuż obok do **Króla Aleksandra Jagiellończyka**, który ogłosi słynną konstytucję **Nihil novi** z **1505 roku**!'
        ],
        afterDialogue: [
          'W Senacie zasiadali dostojnicy państwowi: biskupi, wojewodowie i kasztelanowie.'
        ]
      },
      {
        id: 'q5_nihil_novi',
        title: 'Nic nowego bez naszej zgody!',
        giverNpcId: 'krol_aleksander',
        isFinal: true,
        summary: 'Poznaj konstytucję Nihil novi z 1505 r., porównaj dawny sejm z polskim parlamentem dzisiaj i zdaj egzamin końcowy.',
        prerequisites: ['q1_szlachta', 'q2_warstwy', 'q3_sejmik', 'q4_sejm_walny'],
        lockedDialogue: [
          'Cierpliwości, {młody kronikarzu|młoda kronikarko}! Najpierw ukończ wszystkie cztery wcześniejsze misje: w zagrodzie, na sejmiku, w obozie i u Senatora.'
        ],
        offerDialogue: [
          'Witaj przed majestatem królewskim w roku **1505**! Jako król **Aleksander Jagiellończyk** zatwierdziłem na sejmie w Radomiu uchwałę zwaną konstytucją **Nihil novi** — co po łacinie znaczy **„nic nowego”**.',
          'Od tej pory nic nowego nie może być ustanowione przez króla bez wspólnej zgody **panów rady (senatu)** i **posłów ziemskich (izby poselskiej)**. Uchwałę sejmową nazywamy tu właśnie **konstytucją**.',
          'Pamiętaj też, jak wygląda **polski parlament dzisiaj**: dziś również ma dwie izby — **Sejm i Senat**, lecz posłem (od **21 lat**) lub senatorem (od **30 lat**) może zostać każdy niekaralny obywatel, a wspólne obrady obu izb to **Zgromadzenie Narodowe**! Czas na wielki sprawdzian!'
        ],
        acceptChronicle: ['nihil_novi_1505', 'parlament_dzis'],
        steps: [],
        turnInMinigameId: 'exam_demokracja',
        completeDialogue: [
          'Wspaniale, {królewski kronikarzu|królewska kronikarko}! {Opanowałeś|Opanowałaś} całą lekcję o **demokracji szlacheckiej**!'
        ]
      }
    ],

    minigames: {
      quiz_szlachta: {
        type: 'quiz',
        title: 'Próba herbu i szabli',
        subtitle: 'Sprawdź, co zapamiętałeś o stanie szlacheckim w Rzeczypospolitej.',
        questions: [
          {
            question: 'Jaki procent społeczeństwa Rzeczypospolitej stanowiła szlachta i jak zwracali się do niej chłopi oraz mieszczanie?',
            options: [
              '6–10 procent społeczeństwa; mówiono do nich „jaśnie panie”',
              'Około 60 procent społeczeństwa; mówiono do nich „obywatelu”',
              'Mniej niż 1 procent; mówiono wyłącznie „wasza wysokość”',
              'Połowę społeczeństwa; nie wolno było używać tytułów'
            ],
            correctIndex: 0,
            hint: 'Zajrzyj do wpisu „Stan szlachecki” w swojej Kronice (klawisz K).',
            explanation: 'Szlachta stanowiła zaledwie **6–10%** ludności, uważała się za jedynych pełnoprawnych obywateli i oczekiwano wobec niej zwrotu **„jaśnie panie”**.'
          },
          {
            question: 'Co znajduje się w czerwonym polu tarczy herbu Nałęcz i co było oznaką przynależności do stanu szlacheckiego?',
            options: [
              'Złoty lew; korona królewska',
              'Srebrna chustka (nałęczka); szabla noszona przy boku',
              'Biały orzeł; berło rycerskie',
              'Złota podkowa; buława hetmańska'
            ],
            correctIndex: 1,
            hint: 'Przypomnij sobie opis herbu Nałęcz i pamiątki znalezione na dziedzińcu.',
            explanation: 'W herbie **Nałęcz** (używanym przez ponad 900 rodów) jest srebrna chustka — nałęczka, a oznaką stanu szlacheckiego była **szabla**.'
          }
        ]
      },

      match_warstwy: {
        type: 'match',
        title: 'Zróżnicowanie majątkowe szlachty',
        subtitle: 'Połącz każdą grupę szlachty z właściwym opisem jej położenia.',
        leftTitle: 'Grupa szlachty',
        rightTitle: 'Charakterystyka',
        instructions: 'Kliknij nazwę grupy po lewej, a następnie pasujący opis po prawej.',
        wrongHint: 'To nie ta grupa! Przypomnij sobie rozmowy z Maciejem Gołotą i Bartoszem z Zagrody.',
        successMessage: 'Świetnie! Wszystkie cztery warstwy szlachty dopasowane bezbłędnie!',
        pairs: [
          { left: 'Magnateria', right: 'Najbogatsi szlachcice posiadający ogromne majątki i wpływy' },
          { left: 'Szlachta średnia', right: 'Właściciele jednej lub kilku wsi; zasiadali w izbie poselskiej' },
          { left: 'Szlachta zagrodowa', right: 'Posiadacze małych gospodarstw (zagród); sami pracowali na roli' },
          { left: 'Gołota', right: 'Najbiedniejsza szlachta bez ziemi; służyła u magnatów lub w wojsku' }
        ]
      },

      quiz_sejmik: {
        type: 'quiz',
        title: 'Obrady sejmiku ziemskiego',
        subtitle: 'Odpowiedz na pytania o sejmikach, instrukcjach i królewszczyznach.',
        questions: [
          {
            question: 'Jaką rolę pełniły sejmiki ziemskie wobec sejmu walnego?',
            options: [
              'Prowadziły sądy nad królami sąsiednich państw',
              'Decydowały w sprawach lokalnych, wybierały posłów i ustalały dla nich instrukcje',
              'Zajmowały się wyłącznie budową portów morskich',
              'Zbierały podatki od samego króla'
            ],
            correctIndex: 1,
            hint: 'Sprawdź w Kronice wpis „Sejmiki ziemskie”.',
            explanation: '**Sejmiki ziemskie** załatwiały sprawy lokalne, wybierały posłów i dawały im **instrukcje**, według których posłowie musieli głosować.'
          },
          {
            question: 'Czym były królewszczyzny nadawane przez monarchę dostojnikom?',
            options: [
              'Ziemiami należącymi do władcy, przekazywanymi w użytkowanie w zamian za poparcie',
              'Rodzajem zbroi rycerskiej na pospolite ruszenie',
              'Nazwą szabel noszonych przez mieszkańców Krakowa',
              'Specjalną ławką dla szlachty w kościele'
            ],
            correctIndex: 0,
            hint: 'Starosta wspomniał o źródle dużych dochodów nadawanym przez króla za poparcie jego planów.',
            explanation: '**Królewszczyzny** to ziemie królewskie oddawane dostojnikom w użytkowanie w zamian za poparcie polityki króla.'
          }
        ]
      },

      match_sejm_i_urzedy: {
        type: 'match',
        title: 'Trzy stany sejmujące i urzędnicy',
        subtitle: 'Połącz organy sejmu walnego i dawne urzędy z ich zadaniami.',
        leftTitle: 'Stan lub urząd',
        rightTitle: 'Rola w Rzeczypospolitej',
        instructions: 'Wybierz element po lewej, a następnie dopasuj właściwą funkcję po prawej.',
        wrongHint: 'Sprawdź wpisy w Kronice dotyczące sejmu walnego oraz urzędników państwowych!',
        successMessage: 'Brawo! Znasz już dokładnie budowę sejmu walnego i najważniejsze urzędy!',
        pairs: [
          { left: 'Król', right: 'Jednoosobowy stan sejmujący zwołujący sejm i współrządzący krajem' },
          { left: 'Senat', right: 'Wyższa izba sejmu (biskupi, wojewodowie i kasztelanowie)' },
          { left: 'Izba poselska', right: 'Niższa izba sejmu walnego licząca 140–170 posłów szlachty średniej' },
          { left: 'Hetman', right: 'Najwyższy dowódca wojsk w dawnej Rzeczypospolitej' },
          { left: 'Kanclerz i podskarbi', right: 'Kierowanie polityką zagraniczną oraz zarządzanie skarbem państwa' }
        ]
      },

      exam_demokracja: {
        type: 'quiz',
        title: 'Sprawdzian królewski: Demokracja szlachecka',
        subtitle: 'Odpowiedz na 5 pytań końcowych, aby opanować cały rozdział!',
        questions: [
          {
            question: 'W którym roku uchwalono konstytucję Nihil novi i co ona oznaczała?',
            options: [
              'W 1493 r. — wprowadzała podatek dla całej szlachty',
              'W 1505 r. — król nie mógł stanowić nowego prawa bez zgody senatu i izby poselskiej',
              'W 1466 r. — nakazywała budowę zamków nad Wisłą',
              'W 1550 r. — znosiła wszystkie sejmiki ziemskie'
            ],
            correctIndex: 1,
            hint: 'Sprawdź wpis „Konstytucja Nihil novi (1505 r.)” w Kronice wiedzy.',
            explanation: 'Konstytucja **Nihil novi** z **1505 roku** („nic nowego”) zakazywała królowi stanowienia praw bez wspólnej zgody obu izb sejmu.'
          },
          {
            question: 'Kiedy odbyły się pierwsze obrady dwuizbowego sejmu walnego i jaka zasada w nim obowiązywała?',
            options: [
              'W 1493 r.; obowiązywała jednomyślność (zgoda wszystkich sejmujących)',
              'W 1505 r.; wystarczała zwykła większość głosów',
              'W 1000 r.; głosowali wyłącznie wojewodowie',
              'W 1410 r.; decydował wyłącznie hetman'
            ],
            correctIndex: 0,
            hint: 'Zajrzyj do wpisu o sejmie walnym z **1493 roku**.',
            explanation: 'Pierwszy dwuizbowy **sejm walny** zebrał się w **1493 roku** (w Piotrkowie), a do podjęcia decyzji wymagano **jednomyślności**.'
          },
          {
            question: 'Jak nazywano wojsko szlacheckie zwoływane przez króla w razie zagrożenia kraju?',
            options: [
              'Drużyna grodowa',
              'Pospolite ruszenie (szlachta sama kupowała uzbrojenie)',
              'Gwardia mieszczańska',
              'Zakon krzyżacki'
            ],
            correctIndex: 1,
            hint: 'O tym obowiązku obrony kraju opowiadał Hetman w południowo-wschodnim obozie.',
            explanation: '**Pospolite ruszenie** to wojsko szlacheckie powoływane przez króla w razie wojny; każdy szlachcic sam finansował swoje wyposażenie.'
          },
          {
            question: 'Czym w dawnej Polsce była „konstytucja sejmowa”?',
            options: [
              'Uchwałą sejmową — prawem ustanawianym przez sejm',
              'Nazwą szlacheckiego herbu rodowego',
              'Podatkiem płaconym przez kupców gdańskich',
              'Miejscem spotkań wojewodów w Warszawie'
            ],
            correctIndex: 0,
            hint: 'Sprawdź znaczenie słowa „konstytucja” we wpisie o konstytucji Nihil novi.',
            explanation: 'W dawnej Rzeczypospolitej słowo **konstytucja** oznaczało uchwałę sejmową — prawo przyjęte przez sejm.'
          },
          {
            question: 'Czym współczesny polski parlament różni się od sejmu dawnej Rzeczypospolitej?',
            options: [
              'Dzisiaj w parlamencie nadal mogą zasiadać wyłącznie szlachcice',
              'Dzisiaj nie ma w Polsce Senatu',
              'Dzisiaj o miejsce w Sejmie (od 21 lat) i Senacie (od 30 lat) może ubiegać się każdy niekaralny obywatel',
              'Zgromadzenie Narodowe wybiera się wyłącznie w Piotrkowie'
            ],
            correctIndex: 2,
            hint: 'Zajrzyj do ostatniego wpisu Kroniki: „Polski parlament dzisiaj”.',
            explanation: 'Współcześnie w **wyborach powszechnych** startować może każdy niekaralny obywatel (21 lat do Sejmu, 30 lat do Senatu), a wspólne obrady izb to **Zgromadzenie Narodowe**.'
          }
        ]
      }
    },

    chronicle: [
      {
        id: 'stan_szlachecki',
        year: 'XV–XVI w.',
        title: 'Stan szlachecki i równość',
        lockedHint: 'Porozmawiaj z Bartoszem z Zagrody na dziedzińcu.',
        text: 'Szlachta wywodziła się z dawnego rycerstwa i stanowiła **6–10% społeczeństwa**. Wszyscy szlachcice uważali się za **równych sobie** i „dobrze urodzonych”, a chłopi i mieszczanie zwracali się do nich **„jaśnie panie”**.',
        shortRecap: 'Szlachta stanowiła **6–10%** ludności i uznawała się za jedynych pełnoprawnych obywateli.'
      },
      {
        id: 'herb_i_szabla',
        year: 'XV–XVI w.',
        title: 'Szabla i herb Nałęcz',
        lockedHint: 'Przynieś tarczę z herbem Nałęcz i szablę Bartoszowi.',
        text: 'Oznaką szlachectwa była **szabla** (z czasem noszona też w niektórych miastach, np. w Krakowie) oraz **herb rodowy**. Jeden z najstarszych polskich herbów — **Nałęcz** (srebrna chustka w czerwonym polu) — używało ponad **900 rodów**.',
        shortRecap: '**Szabla** i **herb** (np. Nałęcz) były znakami przynależności do stanu szlacheckiego.'
      },
      {
        id: 'zroznicowanie_szlachty',
        year: 'XV–XVII w.',
        title: 'Warstwy stanu szlacheckiego',
        lockedHint: 'Ukończ zadanie u Macieja Gołoty.',
        text: 'Szlachta różniła się majątkiem: najbogatsi byli **magnaci**, poniżej stała **szlachta średnia** (w izbie poselskiej), następnie **szlachta zagrodowa** (pracująca na małych zagrodach, podkreślająca herbem pochodzenie) i bezrolna **gołota**.',
        shortRecap: 'Szlachtę dzielił majątek (**magnaci, średnia, zagrodowa, gołota**), ale łączyły wspólne prawa.'
      },
      {
        id: 'sejmiki_ziemskie',
        year: 'od XV w.',
        title: 'Sejmiki ziemskie i instrukcje',
        lockedHint: 'Porozmawiaj ze Starostą na Placu Sejmiku Ziemskiego.',
        text: '**Sejmiki ziemskie** to zgromadzenia szlachty z danego regionu. Podejmowały decyzje lokalne, wybierały **posłów na sejm walny** i spisywały dla nich **instrukcje**, według których posłowie musieli głosować.',
        shortRecap: '**Sejmiki ziemskie** decydowały lokalnie, wybierały posłów i dawały im **instrukcje**.'
      },
      {
        id: 'demokracja_i_krolewszczyzny',
        year: 'od XV w.',
        title: 'Demokracja szlachecka i królewszczyzny',
        lockedHint: 'Ukończ misję u Starosty na Sejmiku.',
        text: '**Demokracja szlachecka** to ustrój, w którym szlachta wraz z królem rządziła państwem. Aby zyskać poparcie dostojników, władca nadawał im **królewszczyzny** — dochodowe ziemie należące do króla.',
        shortRecap: 'W **demokracji szlacheckiej** szlachta współrządziła krajem, a król nadawał **królewszczyzny**.'
      },
      {
        id: 'sejm_walny_1493',
        year: '1493 r.',
        title: 'Sejm walny i jednomyślność',
        lockedHint: 'Porozmawiaj z Biskupem — Senatorem przed Zamkiem Sejmowym.',
        text: 'Pierwsze obrady dwuizbowego **sejmu walnego** odbyły się w **1493 roku**. Zbierano się co dwa lata (w **Piotrkowie**, później w **Warszawie lub Grodnie**), uchwalano prawa, podatki i traktaty przy zasadzie **jednomyślności**.',
        shortRecap: 'Od **1493 r.** działał **sejm walny**, na którym obowiązywała zasada **jednomyślności**.'
      },
      {
        id: 'przywileje_i_pospolite_ruszenie',
        year: 'XV–XVI w.',
        title: 'Przywileje i pospolite ruszenie',
        lockedHint: 'Spotkaj Hetmana w Obozie Pospolitego Ruszenia.',
        text: 'Dzięki **przywilejom** szlachta nie płaciła większości podatków, a król bez jej zgody nie mógł nakładać nowych obciążeń ani zwoływać pod broń. Obowiązkiem szlachty była obrona kraju w **pospolitym ruszeniu** z własnym uzbrojeniem.',
        shortRecap: 'Szlachta miała **przywileje** podatkowe i obowiązek obrony kraju w **pospolitym ruszeniu**.'
      },
      {
        id: 'trzy_stany_i_urzedy',
        year: 'XV–XVIII w.',
        title: 'Trzy stany sejmujące i urzędnicy',
        lockedHint: 'Ukończ zadanie u Biskupa — Senatora.',
        text: 'Sejm walny tworzyły **trzy stany sejmujące**: **król**, **Senat** (biskupi, wojewodowie, kasztelanowie) i **izba poselska** (140–170 posłów). Najwyższymi urzędnikami byli: **kanclerz** (polityka zagraniczna), **hetman** (wojsko) i **podskarbi** (skarb).',
        shortRecap: 'Sejm tworzyły **król, Senat i izba poselska**, a rządy wspierali **kanclerz, hetman i podskarbi**.'
      },
      {
        id: 'nihil_novi_1505',
        year: '1505 r.',
        title: 'Konstytucja Nihil novi',
        lockedHint: 'Porozmawiaj z Królem Aleksandrem Jagiellończykiem na finał lekcji.',
        text: 'Uchwalona w **1505 roku** konstytucja **Nihil novi** („nic nowego”) stanowiła, że król nie może wydawać nowych praw bez zgody **senatu** i **izby poselskiej**. Słowo **konstytucja** oznaczało wówczas uchwałę sejmową.',
        shortRecap: 'W **1505 r.** **Nihil novi** uzależniła nowe prawa od wspólnej zgody króla, Senatu i posłów.'
      },
      {
        id: 'parlament_dzis',
        year: 'Współcześnie',
        title: 'Polski parlament dzisiaj',
        lockedHint: 'Odblokuj podczas rozmowy finałowej u Króla Aleksandra.',
        text: 'Obecnie polski parlament składa się z **Sejmu i Senatu** wybieranych w wyborach powszechnych. Kandydować może każdy niekaralny obywatel (do Sejmu od **21 lat**, do Senatu od **30 lat**). Wspólne obrady obu izb to **Zgromadzenie Narodowe**.',
        shortRecap: 'Dziś w **Sejmie** (21 lat) i **Senacie** (30 lat) zasiadać może każdy obywatel; razem tworzą **Zgromadzenie Narodowe**.'
      }
    ],

    arcade: {
      theme: 'sejm',
      subtitle: 'Izba sejmowa, herby i konstytucje szlacheckie',
      cards: [
        { id: 'c1', cue: '1493 r.', answer: 'Ukształtowanie się dwuizbowego sejmu walnego', category: 'date' },
        { id: 'c2', cue: '1505 r.', answer: 'Uchwalenie konstytucji Nihil novi w Radomiu', category: 'date' },
        { id: 'c3', cue: 'Nihil novi', answer: '„Nic nowego bez zgody Senatu i izby poselskiej”', category: 'term' },
        { id: 'c4', cue: 'Magnateria', answer: 'Najbogatsza warstwa szlachty z wielkimi majątkami', category: 'term' },
        { id: 'c5', cue: 'Gołota', answer: 'Szlachta nieposiadająca własnej ziemi', category: 'term' },
        { id: 'c6', cue: 'Szlachta zagrodowa', answer: 'Drobna szlachta samodzielnie uprawiająca swoje pole', category: 'term' },
        { id: 'c7', cue: 'Sejmik ziemski', answer: 'Lokalny zjazd szlachty wybierający posłów z instrukcjami', category: 'term' },
        { id: 'c8', cue: 'Pospolite ruszenie', answer: 'Obowiązek obrony kraju przez całą szlachtę na wezwanie', category: 'term' },
        { id: 'c9', cue: 'Królewszczyzny', answer: 'Majątki państwowe nadawane przez króla w dzierżawę', category: 'term' },
        { id: 'c10', cue: 'Hetman', answer: 'Naczelny dowódca wojsk Rzeczypospolitej', category: 'person' },
        { id: 'c11', cue: 'Kanclerz', answer: 'Urzędnik kierujący kancelarią i polityką zagraniczną', category: 'person' },
        { id: 'c12', cue: 'Podskarbi', answer: 'Urzędnik zarządzający skarbem i finansami państwa', category: 'person' }
      ]
    }
  });
})();
