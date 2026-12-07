(function () {
  'use strict';

  window.HistGame.registerLevel({
    id: 'level-01-chrzest-polski',
    order: 1,
    title: 'Poziom 1: Chrzest Polski i pierwsi królowie',
    era: '966 – 1025 r.',
    music: 'piastowie',
    description:
      'Odwiedź gród Gniezno, wyspę biskupa Jordana, trakt misyjny i plac katedralny. Poznaj decyzję Mieszka I, zjazd gnieźnieński oraz koronację Bolesława Chrobrego.',
    heroSpawn: { x: 8, y: 8 },
    introSpeakerId: 'kronikarz_start',
    introDialogue: [
      'Witaj w roku **966**, {młody kronikarzu|młoda kronikarko}! Znajdujesz się na dziedzińcu grodu w **Gnieźnie**.',
      'Twoim zadaniem jest porozmawiać z **księciem Mieszkiem I**, zbierać cenne pamiątki i zapisywać najważniejsze wydarzenia w **Kronice wiedzy**.',
      'Rozglądaj się za złotymi wykrzyknikami **!** nad głowami postaci. W każdej chwili możesz otworzyć Kronikę klawiszem **K** lub przyciskiem u góry!'
    ],

    // 32 kolumny x 24 wiersze
    map: [
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
      'TPPPPPPPPPPPPPP..TT..........TTT',
      'TP.RRRRR.RRRRRP.....AKKKKKKKA..T',
      'TP.RRRRR.RRRRRP...T..KKKKKKK..HT',
      'TP.WWDWW.WWDWWP......CCCDCCC...T',
      'TP.AX..===..XAP....AX=======XA.T',
      'TP..========,,G,,,,=========...T',
      'TP..========,,G,,,,=========...T',
      'TP.F..======..P...S,========..OT',
      'TP.....,,.....P....,,..........T',
      'TPPPPPPGGPPPPPP..H.,,..TT..A..TT',
      'T.A....,,....A.....,,...TT....TT',
      'T......,,,,,,,,,,,,,,....T.....T',
      'T..O...,,..H.......,,.........HT',
      'T~~~~~~BB~~~~~~...S,,..T.......T',
      'T~~~~~~BB~~~~~~....,,,,,,,..F..T',
      'T~~~.RRR..A.~~~...T..,...,,,,,.T',
      'T~~~.WDW.==.~~~..T......T..,,..T',
      'T~~~.===.==.~~~....H........,..T',
      'T~~~.A......~~~..T....A.....,..T',
      'T~~~~~~~~~~~~~~...O.........T..T',
      'T~~~~~~~~~~~~~~.....T...A....H.T',
      'T~~~~~~~~~~~~~~..TT...T....TT..T',
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'
    ],

    zones: [
      { id: 'grod', name: 'Gród Gniezno — siedziba Piastów', x1: 1, y1: 1, x2: 14, y2: 10 },
      { id: 'katedra', name: 'Plac Katedralny w Gnieźnie', x1: 15, y1: 1, x2: 30, y2: 10 },
      { id: 'jezioro', name: 'Jezioro i Wyspa Chrzcielna', x1: 1, y1: 14, x2: 15, y2: 22 },
      { id: 'trakt', name: 'Trakt Wschodni i Puszcza', x1: 15, y1: 11, x2: 30, y2: 22 }
    ],

    npcs: [
      {
        id: 'mieszko',
        name: 'Książę Mieszko I',
        role: 'Władca Polski',
        sprite: 'mieszko',
        x: 6,
        y: 6,
        dir: 'down',
        idleDialogue: [
          'Budujemy silne państwo Piastów! Pamiętaj o dacie **966** — to początek chrześcijańskiej Polski.'
        ]
      },
      {
        id: 'dobrawa',
        name: 'Księżna Dobrawa',
        role: 'Czeska księżniczka',
        sprite: 'dobrawa',
        x: 11,
        y: 6,
        dir: 'down',
        idleDialogue: [
          'Przybyłam z **Czech** w **965 roku**, aby połączyć nasze kraje przyjaźnią i wiarą chrześcijańską.'
        ]
      },
      {
        id: 'jordan',
        name: 'Biskup Jordan',
        role: 'Pierwszy biskup w Polsce',
        sprite: 'jordan',
        x: 9,
        y: 18,
        dir: 'up',
        idleDialogue: [
          'W **968 roku** zostałem pierwszym biskupem na ziemiach polskich. Pismo i szkoły zmienią ten kraj!'
        ]
      },
      {
        id: 'kronikarz',
        name: 'Kronikarz Radzim',
        role: 'Stróż pamięci',
        sprite: 'kronikarz',
        x: 19,
        y: 14,
        dir: 'down',
        idleDialogue: [
          'Zapisuję w księdze dzieje **św. Wojciecha** z **997 roku**, by kolejne pokolenia o nich pamiętały.'
        ]
      },
      {
        id: 'otton',
        name: 'Cesarz Otton III',
        role: 'Cesarz rzymsko-niemiecki',
        sprite: 'otton',
        x: 22,
        y: 7,
        dir: 'down',
        idleDialogue: [
          '**Zjazd gnieźnieński** w **1000 roku** pokazał całej Europie potęgę młodego państwa Piastów.'
        ]
      },
      {
        id: 'chrobry',
        name: 'Bolesław Chrobry',
        role: 'Pierwszy król Polski',
        sprite: 'chrobry',
        x: 26,
        y: 7,
        dir: 'down',
        idleDialogue: [
          'Cierpliwości, {młody kronikarzu|młoda kronikarko}! Najpierw poznaj wcześniejsze dzieje naszego rodu.'
        ]
      },
      {
        id: 'straznik',
        name: 'Wojownik grodowy',
        role: 'Strażnik bramy',
        sprite: 'rycerz',
        x: 13,
        y: 8,
        dir: 'left',
        idleDialogue: [
          'Za wschodnią bramą trakt prowadzi na **Plac Katedralny**, a przez południową dojdziesz nad **jezioro i do lasu**!'
        ]
      },
      {
        id: 'wedrowiec',
        name: 'Kupiec z traktu',
        role: 'Wędrowny kupiec',
        sprite: 'wedrowiec',
        x: 24,
        y: 16,
        dir: 'left',
        idleDialogue: [
          'Przemierzam szlak między **Gnieznem** a dalekimi Prusami. W tym lesie wciąż wspomina się wyprawę z **997 roku**!'
        ]
      }
    ],

    items: [
      {
        id: 'ksiega_chrzcielna',
        name: 'Łacińska księga',
        icon: 'book',
        x: 3,
        y: 12,
        requiredQuestId: 'q2_wyspa'
      },
      {
        id: 'krzyz_misyjny',
        name: 'Krzyż misyjny',
        icon: 'cross',
        x: 13,
        y: 12,
        requiredQuestId: 'q2_wyspa'
      },
      {
        id: 'slad_krzyz',
        name: 'Znak misjonarzy',
        icon: 'cross',
        x: 26,
        y: 13,
        requiredQuestId: 'q3_wojciech'
      },
      {
        id: 'slad_zwoj',
        name: 'Relacja z wyprawy',
        icon: 'scroll',
        x: 27,
        y: 19,
        requiredQuestId: 'q3_wojciech'
      },
      {
        id: 'slad_waga',
        name: 'Złota moneta wykupu',
        icon: 'coin',
        x: 19,
        y: 20,
        requiredQuestId: 'q3_wojciech'
      },
      {
        id: 'dar_gnieznienski',
        name: 'Płaszcz z darami',
        icon: 'relic',
        x: 10,
        y: 8,
        requiredQuestId: 'q4_zjazd'
      }
    ],

    quests: [
      {
        id: 'q1_chrzest',
        title: 'Decyzja księcia',
        giverNpcId: 'mieszko',
        summary: 'Dowiedz się od Mieszka I i Dobrawy, dlaczego w 966 roku Polska przyjęła chrzest.',
        prerequisites: [],
        offerDialogue: [
          'Witaj w **Gnieźnie**! Jestem **Mieszko I** z rodu **Piastów**. Stoję przed najważniejszą decyzją w dziejach naszego kraju.',
          'Zastanawiam się nad przyjęciem **chrztu**, który połączy Polskę z chrześcijańską Europą. Idź najpierw do mojej żony, **księżnej Dobrawy**, stojącej po prawej stronie dziedzińca!'
        ],
        acceptChronicle: ['mieszko_i'],
        steps: [
          {
            id: 'q1_talk_dobrawa',
            type: 'talk',
            targetNpcId: 'dobrawa',
            description: 'Porozmawiaj z księżną Dobrawą na dziedzińcu',
            dialogue: [
              'Witaj! Jestem **Dobrawa**, księżniczka z **Czech**. Przybyłam tu w **965 roku**, aby zawrzeć sojusz z Mieszkiem I.',
              'Namawiam księcia do przyjęcia **chrztu w 966 roku**. Dzięki temu Polska zyska silnych sojuszników, a sąsiedzi przestaną najeżdżać nasze ziemie pod pretekstem nawracania pogan!'
            ],
            unlocksChronicle: ['dobrawa']
          }
        ],
        reminderDialogue: [
          'Porozmawiaj z **księżną Dobrawą** tu na dziedzińcu, a potem wróć do mnie!'
        ],
        turnInDialogue: [
          '{Rozmawiałeś|Rozmawiałaś} z **Dobrawą**? Zdecydowałem: w **966 roku** przyjmujemy **chrzest Polski**! Sprawdź, czy {zapamiętałeś|zapamiętałaś} najważniejsze fakty.'
        ],
        turnInMinigameId: 'quiz_chrzest',
        rewardChronicle: ['chrzest_966'],
        completeDialogue: [
          'Świetnie! Wpis o **chrzcie Polski w 966 roku** trafił do Twojej Kroniki.',
          'Wyjdź teraz południową bramą grodu! Nad jeziorem czeka **biskup Jordan**, a w lesie na wschodzie **kronikarz Radzim**.'
        ],
        afterDialogue: [
          'Chrzest z **966 roku** otworzył Polsce drzwi do Europy. Ruszaj dalej ku nowym zadaniom!'
        ]
      },
      {
        id: 'q2_wyspa',
        title: 'Przygotowania na wyspie',
        giverNpcId: 'jordan',
        summary: 'Odszukaj zagubione przedmioty nad brzegiem jeziora i poznaj skutki chrztu Polski.',
        prerequisites: ['q1_chrzest'],
        offerDialogue: [
          'Szczęść Boże, {młodzieńcze|młoda kronikarko}! Jestem **biskup Jordan** — od **968 roku** pierwszy biskup w Polsce.',
          'Gdy przeprawiałem się na wyspę, zostawiłem na północnym brzegu jeziora **łacińską księgę** oraz **krzyż misyjny**. Odszukaj oba przedmioty i przynieś je tutaj!'
        ],
        acceptChronicle: ['biskup_jordan'],
        steps: [
          {
            id: 'q2_collect_book',
            type: 'collect',
            itemId: 'ksiega_chrzcielna',
            description: 'Znajdź łacińską księgę nad brzegiem jeziora'
          },
          {
            id: 'q2_collect_cross',
            type: 'collect',
            itemId: 'krzyz_misyjny',
            description: 'Znajdź krzyż misyjny nad brzegiem jeziora'
          }
        ],
        reminderDialogue: [
          'Przejdź z powrotem przez drewniany mostek i przeszukaj **północny brzeg jeziora** — leżą tam **księga** i **krzyż**.'
        ],
        turnInDialogue: [
          'Dziękuję za odnalezienie księgi i krzyża! Wraz z chrztem do Polski przybyło **pismo łacińskie**, powstawały **szkoły** i **murowane kościoły**. Odpowiedz na dwa pytania!'
        ],
        turnInMinigameId: 'quiz_skutki',
        rewardChronicle: ['skutki_chrztu'],
        completeDialogue: [
          'Doskonale! {Zrozumiałeś|Zrozumiałaś}, jak ważne dla kultury i rozwoju Polski były **skutki chrztu z 966 roku**.'
        ],
        afterDialogue: [
          'Księgi uczą nas historii i wiary. Powodzenia w dalszej podróży!'
        ]
      },
      {
        id: 'q3_wojciech',
        title: 'Śladami św. Wojciecha',
        giverNpcId: 'kronikarz',
        summary: 'Zbierz trzy ślady wyprawy z 997 roku w lesie i dopasuj historyczne postacie.',
        prerequisites: ['q1_chrzest'],
        offerDialogue: [
          'Witaj na trakcie, {kolego|koleżanko} po piórze! Jestem **kronikarz Radzim**.',
          'W **997 roku** biskup **św. Wojciech** wyruszył z misją do pogańskich Prusów i oddał tam życie za wiarę. W pobliskim lesie odnaleziono **trzy pamiątki** z tamtych wydarzeń — zbierz je wszystkie!'
        ],
        steps: [
          {
            id: 'q3_collect_1',
            type: 'collect',
            itemId: 'slad_krzyz',
            description: 'Znajdź znak misjonarzy na skraju lasu'
          },
          {
            id: 'q3_collect_2',
            type: 'collect',
            itemId: 'slad_zwoj',
            description: 'Znajdź relację z wyprawy w głębi puszczy'
          },
          {
            id: 'q3_collect_3',
            type: 'collect',
            itemId: 'slad_waga',
            description: 'Znajdź złotą monetę wykupu na polanie'
          }
        ],
        reminderDialogue: [
          'Poszukaj w **lesie na wschodzie i południu** od naszego miejsca — potrzebuję wszystkich **trzech pamiątek**!'
        ],
        turnInDialogue: [
          'Masz wszystkie pamiątki! Po śmierci **św. Wojciecha** w **997 r.** książę Bolesław Chrobry wykupił jego ciało na wagę złota i pochował w Gnieźnie. Połącz teraz postacie z ich rolą!'
        ],
        turnInMinigameId: 'match_postacie',
        rewardChronicle: ['sw_wojciech_997'],
        completeDialogue: [
          'Znakomicie! Grób **św. Wojciecha** sprawił, że do Gniezna przybył sam **cesarz Otton III**. Idź na **Plac Katedralny** na północy wschodu!'
        ],
        afterDialogue: [
          'Na **Placu Katedralnym** czeka już na Ciebie cesarz **Otton III**!'
        ]
      },
      {
        id: 'q4_zjazd',
        title: 'Wielki zjazd w Gnieźnie',
        giverNpcId: 'otton',
        summary: 'Przynieś dar dla cesarza Ottona III i ułóż wydarzenia z dziejów Piastów na osi czasu.',
        prerequisites: ['q3_wojciech'],
        offerDialogue: [
          'Pozdrawiam Cię w imieniu cesarstwa! Jestem **Otton III**. Przybyłem do Gniezna w **1000 roku** jako pielgrzym do grobu **św. Wojciecha**.',
          'W podziwie dla władcy Polski ogłosiłem utworzenie **arcybiskupstwa w Gnieźnie**, a na głowę Bolesława włożyłem swój cesarski diadem. Przynieś z dziedzińca grodu **płaszcz z darami**, aby uczcić nasze spotkanie!'
        ],
        acceptChronicle: ['otton_iii'],
        steps: [
          {
            id: 'q4_collect_gift',
            type: 'collect',
            itemId: 'dar_gnieznienski',
            description: 'Przynieś płaszcz z darami z dziedzińca grodu Gniezno'
          }
        ],
        reminderDialogue: [
          'Wróć na moment na **dziedziniec grodu Gniezno** — leży tam **płaszcz z darami** na zjazd w **1000 roku**!'
        ],
        turnInDialogue: [
          'Wspaniały dar! Zapamiętaj też, że ćwierć wieku po naszym zjeździe — w **1025 roku** — Bolesław Chrobry jako pierwszy władca Polski sięgnie po **królewską koronę**!',
          'Sprawdźmy teraz, czy potrafisz ustawić te cztery ważne wydarzenia na **osi czasu**!'
        ],
        turnInMinigameId: 'timeline_piastowie',
        rewardChronicle: ['zjazd_1000'],
        completeDialogue: [
          'Brawo! Zjazd gnieźnieński w **1000 roku** pokazał siłę Polski. Podejdź teraz obok do **Bolesława Chrobrego** na wielki finał!'
        ],
        afterDialogue: [
          'Niech przyjaźń i mądrość prowadzą króla Bolesława!'
        ]
      },
      {
        id: 'q5_korona',
        title: 'Korona pierwszego króla',
        giverNpcId: 'chrobry',
        isFinal: true,
        summary: 'Poznaj koronację Bolesława Chrobrego z 1025 roku i zdaj końcowy egzamin z całej lekcji.',
        prerequisites: ['q1_chrzest', 'q2_wyspa', 'q3_wojciech', 'q4_zjazd'],
        lockedDialogue: [
          'Witaj przed katedrą! Jestem **Bolesław Chrobry**. Zanim opowiem Ci o mojej koronacji na króla, ukończ wszystkie cztery wcześniejsze misje w Gnieźnie, na wyspie i w lesie!'
        ],
        offerDialogue: [
          'Nadszedł wielki dzień — rok **1025**! Jestem **Bolesław Chrobry**, syn Mieszka I i Dobrawy.',
          'Jako pierwszy władca Polski przyjąłem **koronę królewską**. Koronacja potwierdziła, że Polska jest silnym, niepodległym królestwem, a po mnie koronę nosili kolejni Piastowie, jak mój syn **Mieszko II** czy **Bolesław Śmiały**.',
          'Zanim wpiszę Twoje imię do królewskiej księgi, zdaj **finałowy sprawdzian wiedzy** z całej lekcji!'
        ],
        acceptChronicle: ['boleslaw_chrobry_1025', 'pierwsi_krolowie'],
        steps: [],
        turnInMinigameId: 'exam_final',
        completeDialogue: [
          'Wspaniale, {królewski kronikarzu|królewska kronikarko}! {Opanowałeś|Opanowałaś} cały rozdział o **chrzcie Polski i pierwszych królach**!'
        ]
      }
    ],

    minigames: {
      quiz_chrzest: {
        type: 'quiz',
        title: 'Próba księcia Mieszka I',
        subtitle: 'Sprawdź, co zapamiętałeś o początku chrześcijańskiej Polski.',
        questions: [
          {
            question: 'W którym roku Mieszko I przyjął chrzest Polski?',
            options: ['966 r.', '1000 r.', '1025 r.', '997 r.'],
            correctIndex: 0,
            hint: 'Sprawdź datę w pierwszym wpisie Kroniki lub przypomnij sobie słowa Dobrawy — to rok po jej przybyciu w 965 r.',
            explanation: 'Chrzest Polski odbył się w **966 roku**. To jedna z najważniejszych dat w dziejach naszego kraju!'
          },
          {
            question: 'Kim była księżna Dobrawa, która wpłynęła na decyzję Mieszka I?',
            options: [
              'Królową Węgier',
              'Czeską księżniczką i żoną Mieszka I',
              'Siostrą cesarza Ottona III',
              'Władczynią Prusów'
            ],
            correctIndex: 1,
            hint: 'Przypomnij sobie, skąd przybyła Dobrawa w 965 roku, aby zawrzeć sojusz z Polską.',
            explanation: '**Dobrawa** była czeską księżniczką. Małżeństwo z nią umocniło sojusz Polski z Czechami.'
          }
        ]
      },

      quiz_skutki: {
        type: 'quiz',
        title: 'Nauki biskupa Jordana',
        subtitle: 'Odpowiedz na pytania o skutkach przyjęcia chrztu.',
        questions: [
          {
            question: 'Kto został pierwszym biskupem na ziemiach polskich (w 968 r.)?',
            options: ['Św. Wojciech', 'Biskup Jordan', 'Gall Anonim', 'Cesarz Otton III'],
            correctIndex: 1,
            hint: 'Właśnie z nim rozmawiasz na Wyspie Chrzcielnej!',
            explanation: 'Pierwszym biskupem w Polsce był **Jordan**, a pierwsze biskupstwo powstało w Poznaniu.'
          },
          {
            question: 'Co zmieniło się w Polsce po przyjęciu chrztu?',
            options: [
              'Zamknięto wszystkie grody',
              'Pojawili się duchowni znający pismo, zakładano szkoły i murowane kościoły',
              'Polska straciła kontakt z Europą',
              'Przestano używać pieniędzy'
            ],
            correctIndex: 1,
            hint: 'Biskup Jordan wspomniał o księgach, łacinie i nowych budowlach w kraju.',
            explanation: 'Dzięki chrztowi do Polski dotarło **pismo łacińskie**, rozwijała się nauka, powstawały szkoły oraz murowane budowle.'
          }
        ]
      },

      match_postacie: {
        type: 'match',
        title: 'Kto jest kim w początkach Polski?',
        subtitle: 'Połącz każdą postać z jej właściwą rolą w historii.',
        leftTitle: 'Postać historyczna',
        rightTitle: 'Rola i wydarzenie',
        instructions: 'Kliknij postać po lewej, a następnie pasujący opis po prawej stronie.',
        wrongHint: 'To nie ta para! Zajrzyj do Kroniki wiedzy (przycisk u góry), żeby porównać fakty.',
        successMessage: 'Świetnie! Wszystkie cztery postacie dopasowane bezbłędnie!',
        pairs: [
          { left: 'Mieszko I', right: 'Pierwszy historyczny władca Polski, przyjął chrzest w 966 r.' },
          { left: 'Dobrawa', right: 'Czeska księżniczka, która przekonała Mieszka I do chrztu' },
          { left: 'Biskup Jordan', right: 'Pierwszy biskup na ziemiach polskich od 968 roku' },
          { left: 'Św. Wojciech', right: 'Biskup i męczennik z wyprawy misyjnej do Prusów (997 r.)' }
        ]
      },

      timeline_piastowie: {
        type: 'timeline',
        title: 'Oś czasu pierwszych Piastów',
        subtitle: 'Ustaw wydarzenia od najwcześniejszego (na górze) do najpóźniejszego (na dole).',
        instructions: 'Użyj przycisków ▲ i ▼, aby ułożyć wydarzenia w kolejności chronologicznej, a potem kliknij „Sprawdź kolejność”.',
        wrongHint: 'Zielone karty są już na dobrym miejscu! Przypomnij sobie kolejność: chrzest → misja do Prusów → zjazd → korona.',
        successMessage: 'Znakomicie! Znasz pełną kolejność wydarzeń od 966 do 1025 roku!',
        events: [
          { id: 'ev_966', title: 'Chrzest Polski za panowania Mieszka I', year: 966, yearLabel: '966 r.' },
          { id: 'ev_997', title: 'Męczeńska śmierć św. Wojciecha podczas misji', year: 997, yearLabel: '997 r.' },
          { id: 'ev_1000', title: 'Zjazd gnieźnieński i spotkanie z cesarzem Ottonem III', year: 1000, yearLabel: '1000 r.' },
          { id: 'ev_1025', title: 'Koronacja Bolesława Chrobrego na pierwszego króla', year: 1025, yearLabel: '1025 r.' }
        ]
      },

      exam_final: {
        type: 'quiz',
        title: 'Sprawdzian królewski: Chrzest Polski i pierwsi królowie',
        subtitle: 'Odpowiedz na 5 pytań finałowych, aby zdobyć koronę wiedzy!',
        questions: [
          {
            question: 'Dlaczego przyjęcie chrztu w 966 r. było korzystne dla państwa Mieszka I?',
            options: [
              'Polska dołączyła do chrześcijańskiej Europy i zyskała równą pozycję z sąsiadami',
              'Mieszko I przestał być księciem',
              'Zniknęła potrzeba obrony granic',
              'Wszystkie grody przeniesiono nad morze'
            ],
            correctIndex: 0,
            hint: 'Zajrzyj w Kronice do wpisu „Chrzest Polski (966 r.)”.',
            explanation: 'Chrzest wzmocnił pozycję Polski w Europie i odebrał sąsiadom pretekst do podbojów pod hasłem nawracania.'
          },
          {
            question: 'W którym roku odbyła się misja św. Wojciecha do Prusów?',
            options: ['966 r.', '997 r.', '1000 r.', '1025 r.'],
            correctIndex: 1,
            hint: 'Wydarzyło się to trzy lata przed wielkim zjazdem gnieźnieńskim w 1000 roku.',
            explanation: 'Św. Wojciech wyruszył z misją w **997 roku**, a po jego śmierci został ogłoszony świętym.'
          },
          {
            question: 'Co ważnego ustanowiono podczas zjazdu gnieźnieńskiego w 1000 roku?',
            options: [
              'Przeniesiono stolicę do Krakowa',
              'Utworzono arcybiskupstwo w Gnieźnie i niezależne biskupstwa w Polsce',
              'Podpisano pokój z Prusami',
              'Koronowano Mieszka I'
            ],
            correctIndex: 1,
            hint: 'Sprawdź w Kronice wpis „Zjazd gnieźnieński (1000 r.)”.',
            explanation: 'Podczas zjazdu w **1000 r.** utworzono polskie arcybiskupstwo w **Gnieźnie**, co uniezależniło polski Kościół.'
          },
          {
            question: 'Kto i w którym roku został pierwszym koronowanym królem Polski?',
            options: [
              'Mieszko I w 966 r.',
              'Otton III w 1000 r.',
              'Bolesław Chrobry w 1025 r.',
              'Mieszko II w 997 r.'
            ],
            correctIndex: 2,
            hint: 'Rozmawiasz z tym władcą właśnie na Placu Katedralnym!',
            explanation: '**Bolesław Chrobry** koronował się w **1025 roku**, stając się pierwszym królem Polski.'
          },
          {
            question: 'Co oznaczała koronacja królewska dla państwa pierwszych Piastów?',
            options: [
              'Podział kraju między sąsiadów',
              'Potwierdzenie pełnej niezależności (suwerenności) i wysokiej rangi Polski',
              'Koniec budowy kościołów',
              'Zakaz handlu na traktach'
            ],
            correctIndex: 1,
            hint: 'Sprawdź wpis „Pierwsi królowie Polski” w swojej Kronice.',
            explanation: 'Korona oznaczała, że król Polski nie podlega żadnemu innemu władcy i rządzi suwerennym królestwem.'
          }
        ]
      }
    },

    chronicle: [
      {
        id: 'mieszko_i',
        year: 'ok. 960–992 r.',
        title: 'Mieszko I',
        lockedHint: 'Porozmawiaj z księciem Mieszkiem I w grodzie Gniezno.',
        text: 'Pierwszy historyczny władca Polski z dynastii **Piastów**. Zjednoczył wiele plemion, budował obronne grody i dążył do wzmocnienia młodego państwa.',
        shortRecap: 'Pierwszy historyczny władca Polski z rodu **Piastów**.'
      },
      {
        id: 'dobrawa',
        year: '965 r.',
        title: 'Księżna Dobrawa',
        lockedHint: 'Porozmawiaj z księżną Dobrawą na dziedzińcu grodu.',
        text: '**Czeska księżniczka**, żona Mieszka I. Ślub z nią w **965 r.** umocnił sojusz z Czechami, a sama Dobrawa zachęciła księcia do przyjęcia chrześcijaństwa.',
        shortRecap: 'Czeska księżniczka, która w **965 r.** poślubiła Mieszka I i wsparła chrzest.'
      },
      {
        id: 'chrzest_966',
        year: '966 r.',
        title: 'Chrzest Polski',
        lockedHint: 'Ukończ pierwszą misję u Mieszka I.',
        text: 'W **966 roku** Mieszko I przyjął chrzest w obrządku łacińskim. Dzięki temu Polska weszła do rodziny państw **chrześcijańskiej Europy** i stała się równoprawnym sąsiadem innych krajów.',
        shortRecap: 'W **966 r.** Mieszko I przyjął chrzest, włączając Polskę do chrześcijańskiej Europy.'
      },
      {
        id: 'biskup_jordan',
        year: '968 r.',
        title: 'Biskup Jordan',
        lockedHint: 'Odwiedź Wyspę Chrzcielną i porozmawiaj z biskupem Jordanem.',
        text: 'Pierwszy biskup na ziemiach polskich (od **968 r.**), którego siedzibą był **Poznań**. Pomagał budować pierwsze kościoły i nauczał nowej wiary.',
        shortRecap: 'Od **968 r.** pierwszy biskup misyjny na ziemiach polskich.'
      },
      {
        id: 'skutki_chrztu',
        year: 'po 966 r.',
        title: 'Skutki chrztu Polski',
        lockedHint: 'Pomóż biskupowi Jordanowi odnaleźć jego pamiątki.',
        text: 'Do Polski przybyli wykształceni duchowni znający **łacinę i pismo**. Zaczęto zakładać szkoły, spisywać kroniki oraz wznosić trwałe **murowane kościoły** i palatia.',
        shortRecap: 'Rozwój **pisma łacińskiego**, szkół, murowanego budownictwa i wzrost prestiżu państwa.'
      },
      {
        id: 'sw_wojciech_997',
        year: '997 r.',
        title: 'Misja św. Wojciecha',
        lockedHint: 'Ukończ misję kronikarza Radzima w lesie.',
        text: 'W **997 roku** biskup **św. Wojciech** wyruszył do Prusów, gdzie poniósł śmierć męczeńską. Bolesław Chrobry wykupił jego ciało i złożył w **Gnieźnie**, które stało się celem pielgrzymek.',
        shortRecap: 'Śmierć męczeńska **św. Wojciecha** w Prusach w **997 r.** rozsławiła Gniezno.'
      },
      {
        id: 'otton_iii',
        year: '1000 r.',
        title: 'Cesarz Otton III',
        lockedHint: 'Spotkaj cesarza Ottona III na Placu Katedralnym.',
        text: 'Niemiecki cesarz **Otton III**, który w **1000 r.** odbył pielgrzymkę do grobu św. Wojciecha. Uznał Bolesława Chrobrego za przyjaciela i na znak szacunku włożył mu na skronie swój diadem.',
        shortRecap: 'Cesarz, który pielgrzymował do Gniezna i docenił potęgę władcy Polski.'
      },
      {
        id: 'zjazd_1000',
        year: '1000 r.',
        title: 'Zjazd gnieźnieński',
        lockedHint: 'Ukończ zadanie u cesarza Ottona III.',
        text: 'Uroczyste spotkanie z **1000 roku**, podczas którego utworzono polskie **arcybiskupstwo w Gnieźnie** oraz nowe biskupstwa (w Krakowie, Wrocławiu i Kołobrzegu).',
        shortRecap: 'W **1000 r.** powstało polskie **arcybiskupstwo w Gnieźnie**, niezależne od obcych biskupów.'
      },
      {
        id: 'boleslaw_chrobry_1025',
        year: '1025 r.',
        title: 'Koronacja Bolesława Chrobrego',
        lockedHint: 'Porozmawiaj z Bolesławem Chrobrym na finał lekcji.',
        text: 'Syn Mieszka I i Dobrawy, w **1025 roku** został **pierwszym królem Polski**. Koronacja potwierdziła niezależność i siłę młodego królestwa.',
        shortRecap: 'W **1025 r.** **Bolesław Chrobry** jako pierwszy władca Polski włożył królewską koronę.'
      },
      {
        id: 'pierwsi_krolowie',
        year: 'XI wiek',
        title: 'Pierwsi królowie z dynastii Piastów',
        lockedHint: 'Odblokuj podczas rozmowy finałowej u Bolesława Chrobrego.',
        text: 'Po śmierci Chrobrego jeszcze w **1025 r.** koronował się jego syn **Mieszko II**, a później także **Bolesław Śmiały**. Korona symbolizowała suwerenność Polski — brak podległości innym władcom.',
        shortRecap: 'Po Chrobrym koronę nosili m.in. **Mieszko II** i **Bolesław Śmiały** — symbol niezależności Polski.'
      }
    ],

    arcade: {
      theme: 'gniezno',
      subtitle: 'Mury grodu Gniezno i pierwsze daty Piastów',
      cards: [
        { id: 'c1', cue: '965 r.', answer: 'Przybycie czeskiej księżniczki Dobrawy do Polski', category: 'date' },
        { id: 'c2', cue: '966 r.', answer: 'Chrzest Polski za panowania Mieszka I', category: 'date' },
        { id: 'c3', cue: '968 r.', answer: 'Powstanie pierwszego biskupstwa w Poznaniu', category: 'date' },
        { id: 'c4', cue: '997 r.', answer: 'Męczeńska misja św. Wojciecha do Prusów', category: 'date' },
        { id: 'c5', cue: '1000 r.', answer: 'Zjazd gnieźnieński i arcybiskupstwo w Gnieźnie', category: 'date' },
        { id: 'c6', cue: '1025 r.', answer: 'Koronacja Bolesława Chrobrego na pierwszego króla', category: 'date' },
        { id: 'c7', cue: 'Mieszko I', answer: 'Pierwszy historyczny władca Polski z rodu Piastów', category: 'person' },
        { id: 'c8', cue: 'Księżna Dobrawa', answer: 'Żona Mieszka I, która wsparła przyjęcie chrztu', category: 'person' },
        { id: 'c9', cue: 'Biskup Jordan', answer: 'Pierwszy biskup misyjny na ziemiach polskich', category: 'person' },
        { id: 'c10', cue: 'Św. Wojciech', answer: 'Biskup i męczennik pochowany w Gnieźnie', category: 'person' },
        { id: 'c11', cue: 'Cesarz Otton III', answer: 'Władca, który pielgrzymował do Gniezna w 1000 r.', category: 'person' },
        { id: 'c12', cue: 'Skutki chrztu', answer: 'Pismo łacińskie, szkoły, murowane kościoły i prestiż', category: 'term' }
      ]
    }
  });
})();
