(function () {
  'use strict';

  window.HistGame.registerLevel({
    id: 'level-06-rzeczpospolita-obojga-narodow',
    order: 6,
    title: 'Poziom 6: Rzeczpospolita Obojga Narodów',
    era: '1569 r. (XVI – XVII w.)',
    music: 'rzeczypospolita',
    description:
      'Odwiedź Zamek w Lublinie z 1569 roku, galerię obrazu Jana Matejki, obóz szlachty polskiej i litewskiej oraz wielonarodowe miasteczko i Plac Litewski.',
    heroSpawn: { x: 7, y: 7 },
    introSpeakerId: 'kronikarz_start',
    introDialogue: [
      'Witaj w **Lublinie** w roku **1569**, {młody kronikarzu|młoda kronikarko}! Zaraz staniesz się świadkiem powstania **Rzeczypospolitej Obojga Narodów**.',
      'Poznasz różnicę między **unią personalną** a **unią realną**, spotkasz uczestników sejmu lubelskiego oraz zobaczysz, jak wielokulturowe było państwo polsko-litewskie.',
      'Rozpocznij od rozmowy z **Królem Zygmuntem II Augustem** na dziedzińcu zamku!'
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
      'TP....,,....TP...RRRRR,,..RRRR.T',
      'TP.RRR,,RRR.TP...RRRRR,,..RRRR.T',
      'TP.WDW,,WDW.TP...WWDWW,,..WWDW.T',
      'TP.===,,===,,,,..=======,,====.T',
      'TP.=======,,,,,..=======,,====.T',
      'TP.F..====..TP...=======,,====.T',
      'TP....==..O.TP....,,..O...,,...T',
      'TP.A....H...TP~~~~~~BBB~~~~~~~~T',
      'TP..===.....TP~~~~~~BBB~~~~~~~~T',
      'TPPPPPPPPPPPPP...A..===....H...T',
      'T....T...........O..........T..T',
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'
    ],

    zones: [
      { id: 'zamek_lubelski', name: 'Zamek w Lublinie — Sala Sejmu Walnego (1569 r.)', x1: 1, y1: 1, x2: 14, y2: 10 },
      { id: 'plac_obrazu_matejki', name: 'Galeria Obrazu „Unia lubelska” i Skarbiec Akt', x1: 15, y1: 1, x2: 30, y2: 10 },
      { id: 'oboz_szlachty', name: 'Obóz Szlachty Polskiej i Litewskiej', x1: 1, y1: 11, x2: 15, y2: 22 },
      { id: 'miasteczko_wielokulturowe', name: 'Miasteczko Wielu Narodów i Plac Litewski', x1: 16, y1: 11, x2: 30, y2: 22 }
    ],

    npcs: [
      {
        id: 'zygmunt_august_lublin',
        name: 'Król Zygmunt II August',
        role: 'Król Polski i wielki książę litewski (1548–1572)',
        sprite: 'chrobry',
        x: 6,
        y: 5,
        dir: 'down',
        idleDialogue: [
          'Dążyłem do trwałego połączenia Polski i Litwy w jedno państwo — **1 lipca 1569 roku** podpisaliśmy w Lublinie akt **unii realnej**!'
        ]
      },
      {
        id: 'prymas_uchanski',
        name: 'Prymas Jakub Uchański',
        role: 'Najwyższy zwierzchnik Kościoła katolickiego w kraju',
        sprite: 'jordan',
        x: 10,
        y: 5,
        dir: 'down',
        idleDialogue: [
          'Podczas zawarcia **unii lubelskiej** trzymałem bogato zdobioną Biblię, na którą przysięgali polscy i litewscy posłowie oraz senatorowie.'
        ]
      },
      {
        id: 'jan_matejko_lublin',
        name: 'Mistrz Jan Matejko',
        role: 'Autor obrazu „Unia lubelska” (1869 r.)',
        sprite: 'kronikarz',
        x: 22,
        y: 6,
        dir: 'left',
        idleDialogue: [
          'Mój obraz **„Unia lubelska”** z **1869 roku** ma ponad 5 metrów szerokości — dziś można go oglądać w Muzeum Lubelskim na zamku!'
        ]
      },
      {
        id: 'kustosz_akt',
        name: 'Strażnik Archiwum Akt',
        role: 'Opiekun dokumentu z 78 pieczęciami',
        sprite: 'otton',
        x: 27,
        y: 6,
        dir: 'left',
        idleDialogue: [
          'Bezcenny **akt unii lubelskiej** potwierdzono **78 pieczęciami** możnych — dziś spoczywa w Archiwum Głównym Akt Dawnych w Warszawie!'
        ]
      },
      {
        id: 'szlachcic_litewski',
        name: 'Szlachcic Litewski',
        role: 'Przedstawiciel średniej szlachty z Litwy',
        sprite: 'rycerz',
        x: 10,
        y: 16,
        dir: 'up',
        idleDialogue: [
          'Średnia szlachta litewska popierała ścisłą unię z Polską — liczyliśmy na takie same przywileje, jakie miała szlachta koronna!'
        ]
      },
      {
        id: 'radziwill_rudy',
        name: 'Mikołaj „Rudy” Radziwiłł',
        role: 'Litewski magnat — przeciwnik unii',
        sprite: 'mieszko',
        x: 5,
        y: 16,
        dir: 'down',
        idleDialogue: [
          'Sprzeciwiałem się połączeniu z Polską w obawie o pozycję litewskich rodów magnackich. Jako jedyny senator z Litwy nie podpisałem unii!'
        ]
      },
      {
        id: 'stanislaw_staszic_przewodnik',
        name: 'Kronikarz z Placu Litewskiego',
        role: 'Badacz narodów Rzeczypospolitej',
        sprite: 'wedrowiec',
        x: 22,
        y: 15,
        dir: 'down',
        idleDialogue: [
          'Na placu Litewskim w Lublinie w **1826 roku** z inicjatywy **Stanisława Staszica** wzniesiono obelisk upamiętniający unię z 1569 r.!'
        ]
      }
    ],

    items: [
      {
        id: 'przywilej_ziemski',
        name: 'Księga przywilejów szlacheckich',
        icon: 'book',
        x: 4,
        y: 20,
        requiredQuestId: 'q1_przyczyny_unii'
      },
      {
        id: 'akt_unii_lubelskiej',
        name: 'Akt unii lubelskiej (78 pieczęci)',
        icon: 'scroll',
        x: 28,
        y: 8,
        requiredQuestId: 'q2_sejm_lubelski_1569'
      },
      {
        id: 'herb_rzeczpospolitej',
        name: 'Herb Orła i Pogoni',
        icon: 'shield',
        x: 19,
        y: 8,
        requiredQuestId: 'q2_sejm_lubelski_1569'
      },
      {
        id: 'mapa_prowincji',
        name: 'Mapa Korony i Litwy (800 tys. km²)',
        icon: 'relic',
        x: 28,
        y: 16,
        requiredQuestId: 'q4_wielonarodowa_rzeczpospolita'
      },
      {
        id: 'moneta_wspolna',
        name: 'Wspólna moneta Rzeczypospolitej',
        icon: 'coin',
        x: 23,
        y: 21,
        requiredQuestId: 'q4_wielonarodowa_rzeczpospolita'
      }
    ],

    quests: [
      {
        id: 'q1_przyczyny_unii',
        title: 'Droga do unii w Lublinie',
        giverNpcId: 'zygmunt_august_lublin',
        summary: 'Poznaj przyczyny zawarcia unii lubelskiej, stanowiska szlachty polskiej i litewskiej oraz przynieś księgę przywilejów.',
        prerequisites: [],
        offerDialogue: [
          'Witaj na zamku! Od unii w **Krewie w 1385 roku** Polskę i Litwę łączyła jedynie **unia personalna** — wspólny władca z rodu Jagiellonów, ale osobne państwa. W **1501 roku** za króla Aleksandra zawiązano projekt ścisłej **unii mielnickiej**, ale nie wszedł on w życie.',
          'Teraz mamy rok **1569**: Litwa bez pomocy Korony nie radzi sobie z rosnącym **Wielkim Księstwem Moskiewskim**, a ja — **Zygmunt II August** — nie mam męskiego potomka, więc po mojej śmierci związek Polski i Litwy może się rozpaść!',
          'Zejdź na południe do **Obozu Szlachty**: zapytaj **Szlachcica Litewskiego** i magnata **Mikołaja „Rudego” Radziwiłła** o ich zdanie na temat unii oraz przynieś stamtąd **księgę przywilejów szlacheckich**!'
        ],
        acceptChronicle: ['krew_1385_i_mielnik_1501'],
        steps: [
          {
            id: 'q1_talk_szlachcic',
            type: 'talk',
            targetNpcId: 'szlachcic_litewski',
            description: 'Zapytaj Szlachcica Litewskiego o stanowisko średniej szlachty i polskich magnatów',
            dialogue: [
              'My, **średnia szlachta litewska**, gorąco popieramy ścisłą unię! Liczymy, że uzyskamy te same prawa i przywileje, jakimi cieszy się szlachta w Koronie.',
              'Zwolennikami ścisłego połączenia są również **polscy magnaci**, bo liczą na powiększenie swoich majątków o słabo zaludnione ziemie na wschodzie!'
            ]
          },
          {
            id: 'q1_talk_radziwill',
            type: 'talk',
            targetNpcId: 'radziwill_rudy',
            description: 'Porozmawiaj z magnatem Mikołajem „Rudym” Radziwiłłem w obozie',
            dialogue: [
              'Wielkie **rody magnackie na Litwie** sprzeciwiały się ścisłemu połączeniu z Polską w obawie o utratę swojej uprzywilejowanej pozycji! Gdy obrady w Lublinie w **1569 r.** stały się burzliwe, część z nas opuściła miasto.',
              'Wtedy jednak król włączył do Korony Polskiej należące dotąd do Litwy: **Podlasie, Wołyń i Ukrainę**! Zmusiło nas to do powrotu na obrady — choć ja jeden nie złożyłem podpisu pod unią!'
            ],
            unlocksChronicle: ['stanowiska_szlachty']
          },
          {
            id: 'q1_collect_przywilej',
            type: 'collect',
            itemId: 'przywilej_ziemski',
            description: 'Podnieś księgę przywilejów szlacheckich na południu obozu'
          }
        ],
        reminderDialogue: [
          'Odwiedź **Obóz Szlachty** na południowym zachodzie: porozmawiaj ze **Szlachcicem Litewskim** i **Mikołajem Radziwiłłem** oraz przynieś **księgę przywilejów**!'
        ],
        turnInDialogue: [
          'Dziękuję! Poznałeś już wszystkie przyczyny zawarcia ściślejszego związku Polski i Litwy. Sprawdź teraz swoją wiedzę!'
        ],
        turnInMinigameId: 'quiz_przyczyny_unii',
        rewardChronicle: ['zagrozenie_i_kryzys'],
        completeDialogue: [
          'Znakomicie! Porozmawiaj teraz z **Prymasem Jakubem Uchańskim** tu na dziedzińcu albo odwiedź **Jana Matejkę** w Galerii na wschodzie!'
        ],
        afterDialogue: [
          'Włączenie Podlasia, Wołynia i Ukrainy do Polski przyspieszyło porozumienie w Lublinie.'
        ]
      },
      {
        id: 'q2_sejm_lubelski_1569',
        title: 'Akt z 1 lipca 1569 roku',
        giverNpcId: 'prymas_uchanski',
        summary: 'Zdobądź akt unii lubelskiej oraz herb Orła i Pogoni i poznaj ustrój Rzeczypospolitej Obojga Narodów.',
        prerequisites: ['q1_przyczyny_unii'],
        offerDialogue: [
          'Szczęść Boże! **1 lipca 1569 roku** podpisano w Lublinie uroczystą **unię lubelską**. W przeciwieństwie do dawnej unii personalnej była to **unia realna**, tworząca jedno wspólne państwo — **Rzeczpospolitą Obojga Narodów**!',
          'Wspólne odtąd stały się: **władca, sejm i senat, polityka zagraniczna oraz moneta**, natomiast odrębne pozostały: **wojsko, skarb, sądy i urzędy**. A w herbie połączonego państwa obok polskiego **Orła** znalazła się litewska **Pogoń**!',
          'Idź do **Galerii na wschodzie** i przynieś **herb Orła i Pogoni** oraz **akt unii lubelskiej**!'
        ],
        acceptChronicle: ['unia_lubelska_1569'],
        steps: [
          {
            id: 'q2_collect_herb',
            type: 'collect',
            itemId: 'herb_rzeczpospolitej',
            description: 'Podnieś herb Orła i Pogoni w Galerii na wschodzie'
          },
          {
            id: 'q2_collect_akt',
            type: 'collect',
            itemId: 'akt_unii_lubelskiej',
            description: 'Podnieś akt unii lubelskiej (78 pieczęci) na wschodzie placu'
          }
        ],
        reminderDialogue: [
          'Na placu po wschodniej stronie zamku czekają **herb Orła i Pogoni** oraz **akt unii lubelskiej**!'
        ],
        turnInDialogue: [
          'Wspaniale! Połącz teraz pojęcia ustrojowe unii lubelskiej — co było wspólne, a co pozostało odrębne w Koronie i Wielkim Księstwie Litewskim!'
        ],
        turnInMinigameId: 'match_unia_instytucje',
        rewardChronicle: ['instytucje_i_herb'],
        completeDialogue: [
          'Świetnie! Porozmawiaj teraz w Galerii na wschodzie z malarzem **Janem Matejką**!'
        ],
        afterDialogue: [
          'Unia lubelska połączyła Polskę i Litwę jako jedno państwo pod wspólnym królem i sejmem.'
        ]
      },
      {
        id: 'q3_akt_i_obraz_matejki',
        title: 'Obraz „Unia lubelska” i 78 pieczęci',
        giverNpcId: 'jan_matejko_lublin',
        summary: 'Poznaj dzieło Jana Matejki z 1869 r. oraz zapisy źródłowego aktu unii z 78 pieczęciami.',
        prerequisites: ['q1_przyczyny_unii'],
        offerDialogue: [
          'Witaj w mojej pracowni! W **1869 roku** — dokładnie w **300. rocznicę** unii — namalowałem wielki, ponad pięciometrowy obraz **„Unia lubelska”** (dziś w Muzeum Lubelskim na zamku).',
          'W centrum stoi król **Zygmunt II August** z krzyżem, obok prymas **Jakub Uchański** z Biblią, a po prawej główny przeciwnik unii — **Mikołaj „Rudy” Radziwiłł** z wyciągniętym mieczem symbolizującym wrogą postawę.',
          'Porozmawiaj tu obok ze **Strażnikiem Archiwum Akt**, aby poznać treść samego dokumentu z 1569 roku!'
        ],
        acceptChronicle: ['obraz_matejki_1869'],
        steps: [
          {
            id: 'q3_talk_kustosz',
            type: 'talk',
            targetNpcId: 'kustosz_akt',
            description: 'Porozmawiaj ze Strażnikiem Archiwum Akt w Galerii',
            dialogue: [
              'Akt unii lubelskiej potwierdzono **78 pieczęciami** z herbami świadków i przechowuje się go dziś w **Archiwum Głównym Akt Dawnych w Warszawie**.',
              'W dokumencie zapisano, że Polacy i Litwini będą wspólnie wybierać jednego króla, który zostanie namaszczony i **koronowany w Krakowie**, a przy koronacji ma on obowiązek zaprzysiąc na jednym dokumencie wszystkie prawa, przywileje i wolności obojga narodów!'
            ],
            unlocksChronicle: ['akt_78_piezeci']
          }
        ],
        reminderDialogue: [
          'Podejdź kilka kroków w prawo do **Strażnika Archiwum Akt** i wypytaj go o zapisy dokumentu z **78 pieczęciami**!'
        ],
        turnInDialogue: [
          'Znakomicie! Sprawdźmy, co zapamiętałeś o moim obrazie oraz źródłowym akcie unii lubelskiej!'
        ],
        turnInMinigameId: 'quiz_matejko_i_akt',
        rewardChronicle: ['obowiazki_krola_1569'],
        completeDialogue: [
          'Brawo! Gdy ukończysz także zadanie u **Prymasa Jakuba Uchańskiego**, zejdź na południe do **Miasteczka Wielu Narodów**!'
        ],
        afterDialogue: [
          'Obraz „Unia lubelska” Jana Matejki upamiętnia najważniejsze osoby z sejmu w 1569 roku.'
        ]
      },
      {
        id: 'q4_wielonarodowa_rzeczpospolita',
        title: 'Wielonarodowa Rzeczpospolita i pamięć o unii',
        giverNpcId: 'stanislaw_staszic_przewodnik',
        summary: 'Poznaj narody i obszar Rzeczypospolitej Obojga Narodów oraz współczesne pomniki unii i ułóż oś czasu.',
        prerequisites: ['q2_sejm_lubelski_1569', 'q3_akt_i_obraz_matejki'],
        lockedDialogue: [
          'Zanim zwiedzisz Miasteczko Wielu Narodów i Plac Litewski, ukończ zadania u **Prymasa Jakuba Uchańskiego** oraz u **Jana Matejki**!'
        ],
        offerDialogue: [
          'Witaj na **Placu Litewskim**! W skład Rzeczypospolitej Obojga Narodów wchodziły **Korona** (Królestwo Polskie) i **Wielkie Księstwo Litewskie**. Państwo zajmowało blisko **800 tysięcy km²** i liczyło ponad **7 milionów mieszkańców**!',
          'Była to Rzeczpospolita **wielonarodowościowa i wielowyznaniowa**: obok **Polaków** (którzy stanowili mniej niż połowę ludności) mieszkali tu **Rusini** (przodkowie Białorusinów i Ukraińców), **Litwini, Żydzi, Niemcy, Ormianie i Tatarzy**. Uczyło to wzajemnego szacunku i tolerancji!',
          'Przynieś ze wschodu miasteczka **mapę Korony i Litwy** oraz przejdź mostkiem po **wspólną monetę Rzeczypospolitej**!'
        ],
        acceptChronicle: ['wielonarodowe_panstwo'],
        steps: [
          {
            id: 'q4_collect_mapa',
            type: 'collect',
            itemId: 'mapa_prowincji',
            description: 'Podnieś mapę Korony i Litwy na wschodzie miasteczka'
          },
          {
            id: 'q4_collect_moneta',
            type: 'collect',
            itemId: 'moneta_wspolna',
            description: 'Przejdź mostkiem na południe i podnieś wspólną monetę Rzeczypospolitej'
          }
        ],
        reminderDialogue: [
          'Odszukaj **mapę Korony i Litwy** na wschodzie miasteczka oraz **wspólną monetę** za mostkiem na południu!'
        ],
        turnInDialogue: [
          'Pamięć o unii trwa do dziś! W Lublinie na placu Litewskim w **1826 r.** z inicjatywy **Stanisława Staszica** postawiono pomnik unii (w miejscu dawnego obelisku z czasów Zygmunta Augusta), a we **Lwowie** w **1869 r.** usypano **kopiec Unii Lubelskiej** na Wysokim Zamku. Ułóż teraz wydarzenia na **osi czasu**!'
        ],
        turnInMinigameId: 'timeline_unia',
        rewardChronicle: ['pamiec_o_unii'],
        completeDialogue: [
          'Doskonale! Wróć teraz na zamek w Lublinie do **Króla Zygmunta II Augusta** na finałowy sprawdzian wiedzy!'
        ],
        afterDialogue: [
          'Wielokulturowość Rzeczypospolitej była źródłem inspiracji dla sztuki, nauki i kultury.'
        ]
      },
      {
        id: 'q5_egzamin_unia_lubelska',
        title: 'Egzamin Rzeczypospolitej Obojga Narodów',
        giverNpcId: 'zygmunt_august_lublin',
        isFinal: true,
        summary: 'Zdaj końcowy egzamin ze wszystkich zagadnień dotyczących unii lubelskiej z 1569 roku.',
        prerequisites: ['q1_przyczyny_unii', 'q2_sejm_lubelski_1569', 'q3_akt_i_obraz_matejki', 'q4_wielonarodowa_rzeczpospolita'],
        lockedDialogue: [
          'Nim przystąpisz do egzaminu końcowego, wykonaj zadania u Prymasa Uchańskiego, Jana Matejki oraz Kronikarza z Placu Litewskiego!'
        ],
        offerDialogue: [
          'Świetnie się spisałeś, {młody kronikarzu|młoda kronikarko}! Wszystkie wpisy o **unii lubelskiej z 1569 roku** i **Rzeczypospolitej Obojga Narodów** czekają już w Twojej Kronice.',
          'Sprawdźmy teraz Twoją wiedzę w finałowym egzaminie z całego rozdziału!'
        ],
        acceptChronicle: [],
        steps: [],
        turnInMinigameId: 'exam_unia_lubelska',
        completeDialogue: [
          'Brawo, {królewski kronikarzu|królewska kronikarko}! {Opanowałeś|Opanowałaś} cały temat **Rzeczypospolitej Obojga Narodów**!'
        ]
      }
    ],

    minigames: {
      quiz_przyczyny_unii: {
        type: 'quiz',
        title: 'Dlaczego zawarto unię lubelską?',
        subtitle: 'Sprawdź, czy pamiętasz przyczyny połączenia Polski i Litwy w 1569 r.',
        questions: [
          {
            question: 'Dlaczego pod koniec rządów Zygmunta II Augusta sprawa ścisłej unii Polski z Litwą stała się tak pilna?',
            options: [
              'Król nie miał męskiego potomka (groził rozpad związku po wygaśnięciu Jagiellonów), a Litwa potrzebowała pomocy przeciwko Moskwie',
              'Litwa chciała odłączyć się od Europy i zlikwidować szlachtę',
              'Zakon krzyżacki zaatakował Lublin i Kraków w 1569 roku',
              'W Krakowie zabrakło miejsca na obrady sejmu walnego'
            ],
            correctIndex: 0,
            hint: 'Sprawdź wpis „Zagrożenie ze wschodu i kryzys dynastii” w Kronice (klawisz K).',
            explanation: 'Brak syna Zygmunta II Augusta oraz zagrożenie ze strony **Wielkiego Księstwa Moskiewskiego** skłoniły oba państwa do zawarcia trwałej unii realnej.'
          },
          {
            question: 'Które ziemie należące wcześniej do Litwy król Zygmunt II August włączył do Polski w 1569 r., aby skłonić litewskich magnatów do powrotu na sejm?',
            options: [
              'Inflanty, Estonię i Prusy Książęce',
              'Podlasie, Wołyń i Ukrainę',
              'Mazowsze, Pomorze i Warmię',
              'Smoleńsk, Nowogródek i Mińsk'
            ],
            correctIndex: 1,
            hint: 'Przypomnij sobie rozmowę z Mikołajem „Rudym” Radziwiłłem w obozie.',
            explanation: 'Włączenie do Korony **Podlasia, Wołynia i Ukrainy** skłoniło litewskich magnatów do powrotu na obrady w Lublinie.'
          }
        ]
      },

      match_unia_instytucje: {
        type: 'match',
        title: 'Ustrój Rzeczypospolitej Obojga Narodów',
        subtitle: 'Połącz pojęcia związane z unią lubelską i budową nowego państwa.',
        leftTitle: 'Pojęcie',
        rightTitle: 'Znaczenie po 1569 r.',
        instructions: 'Kliknij element po lewej, a następnie pasujący opis po prawej.',
        wrongHint: 'Sprawdź w Kronice wpis „Instytucje i herb Rzeczypospolitej”.',
        successMessage: 'Doskonale! Wiesz już dokładnie, na czym polegała unia realna z 1569 roku!',
        pairs: [
          { left: 'Unia personalna (1385 r.)', right: 'Dwa osobne państwa połączone jedynie osobą tego samego władcy' },
          { left: 'Unia realna (1 VII 1569 r.)', right: 'Trwałe połączenie Polski i Litwy w jedno wspólne państwo' },
          { left: 'Instytucje wspólne', right: 'Władca, sejm i senat, polityka zagraniczna oraz moneta' },
          { left: 'Instytucje odrębne', right: 'Wojsko, skarb, sądy oraz urzędy dla Korony i dla Litwy' },
          { left: 'Herb Rzeczypospolitej', right: 'Polski Orzeł Korony połączony z litewską Pogonią' }
        ]
      },

      quiz_matejko_i_akt: {
        type: 'quiz',
        title: 'Obraz Matejki i źródłowy akt unii',
        subtitle: 'Odpowiedz na pytania o „Unię lubelską” i zapisy aktu z 1569 roku.',
        questions: [
          {
            question: 'Kto na obrazie Jana Matejki „Unia lubelska” symbolizuje przeciwnika porozumienia i trzyma w ręku wyciągnięty miecz?',
            options: [
              'Prymas Jakub Uchański',
              'Litewski magnat Mikołaj „Rudy” Radziwiłł',
              'Król Zygmunt II August',
              'Stanisław Staszic'
            ],
            correctIndex: 1,
            hint: 'Sprawdź wpis „Obraz Jana Matejki »Unia lubelska«”.',
            explanation: '**Mikołaj „Rudy” Radziwiłł** jako jedyny senator z Litwy nie podpisał aktu unii — na obrazie trzyma wyciągnięty miecz.'
          },
          {
            question: 'Gdzie według aktu unii lubelskiej miał być koronowany nowo wybrany król i jaki miał obowiązek podczas koronacji?',
            options: [
              'W Lublinie; musiał odwołać przywileje szlachty litewskiej',
              'W Krakowie; musiał zaprzysiąc i potwierdzić na jednym dokumencie prawa i przywileje obojga narodów',
              'W Wilnie; musiał oddać Podlasie Krzyżakom',
              'W Warszawie; nie musiał składać żadnej przysięgi'
            ],
            correctIndex: 1,
            hint: 'Sprawdź w Kronice wpis „Akt unii i obowiązki monarchy”.',
            explanation: 'Akt stanowił, że król wybierany wspólnie będzie **koronowany w Krakowie** i zaprzysięgnie prawa, przywileje i wolności **obojga narodów**.'
          }
        ]
      },

      timeline_unia: {
        type: 'timeline',
        title: 'Oś czasu unii polsko-litewskich',
        subtitle: 'Ułóż daty związane z dziejami unii od najwcześniejszej do najpóźniejszej.',
        instructions: 'Użyj przycisków ▲ i ▼, aby ułożyć wydarzenia w kolejności chronologicznej.',
        wrongHint: 'Zielone karty są na dobrym miejscu! Kolejność: Krewo → Mielnik → Lublin → 300-lecie unii (obraz Matejki i Kopiec we Lwowie).',
        successMessage: 'Brawo! Znasz pełną chronologię dziejów unii polsko-litewskiej!',
        events: [
          { id: 'ev_1385', title: 'Podpisanie pierwszej unii personalnej w Krewie', year: 1385, yearLabel: '1385 r.' },
          { id: 'ev_1501', title: 'Projekt unii mielnickiej (niezatwierdzony przez Aleksandra)', year: 1501, yearLabel: '1501 r.' },
          { id: 'ev_1569', title: 'Zawarcie unii realnej w Lublinie — Rzeczpospolita Obojga Narodów', year: 1569, yearLabel: '1569 r.' },
          { id: 'ev_1869', title: '300. rocznica: obraz Matejki i Kopiec Unii Lubelskiej we Lwowie', year: 1869, yearLabel: '1869 r.' }
        ]
      },

      exam_unia_lubelska: {
        type: 'quiz',
        title: 'Sprawdzian końcowy: Rzeczpospolita Obojga Narodów',
        subtitle: 'Odpowiedz na 5 pytań przekrojowych z całego rozdziału!',
        questions: [
          {
            question: 'Kiedy i gdzie podpisano akt tworzący Rzeczpospolitą Obojga Narodów oraz jak nazywamy ten rodzaj unii?',
            options: [
              '1 lipca 1569 r. w Lublinie; unia realna',
              '14 sierpnia 1385 r. w Krewie; unia personalna',
              '10 kwietnia 1525 r. w Krakowie; unia lenna',
              '3 maja 1501 r. w Mielniku; unia celna'
            ],
            correctIndex: 0,
            hint: 'Sprawdź wpis „Unia lubelska (1 lipca 1569 r.)”.',
            explanation: '**Unia lubelska** zawarta **1 lipca 1569 r.** była **unią realną** — oba kraje stały się jednym wspólnym państwem.'
          },
          {
            question: 'Które z wymienionych elementów pozostały ODRĘBNE dla Korony i Wielkiego Księstwa Litewskiego po 1569 r.?',
            options: [
              'Władca i polityka zagraniczna',
              'Sejm, senat i moneta',
              'Wojsko, skarb, sądy i urzędy',
              'Herb Rzeczypospolitej i stolica koronacji'
            ],
            correctIndex: 2,
            hint: 'Sprawdź w Kronice wpis „Instytucje i herb Rzeczypospolitej”.',
            explanation: 'Wspólny był władca, sejm i senat, polityka zagraniczna i moneta, natomiast **wojsko, skarb, sądy i urzędy** pozostały odrębne.'
          },
          {
            question: 'Jaką powierzchnię i liczbę ludności miała Rzeczpospolita Obojga Narodów i jakie grupy narodowościowe ją zamieszkiwały?',
            options: [
              'Blisko 800 tys. km² i ponad 7 mln mieszkańców; obok Polaków (poniżej połowy) m.in. Rusini, Litwini, Żydzi, Niemcy, Ormianie i Tatarzy',
              'Około 100 tys. km² i 1 milion mieszkańców; wyłącznie Polacy i Litwini',
              'Około 50 tys. km²; sami mieszkańcy Krakowa i Lublina',
              'Blisko 300 tys. km²; Polacy stanowili ponad 95 procent ludności'
            ],
            correctIndex: 0,
            hint: 'Zajrzyj do wpisu „Wielonarodowa Rzeczpospolita”.',
            explanation: 'Rzeczpospolita liczyła blisko **800 tys. km²** i ponad **7 mln ludzi** wielu narodów — uczyło to szacunku i tolerancji.'
          },
          {
            question: 'Kto był autorem projektu unii mielnickiej z 1501 roku i dlaczego nie weszła ona w życie?',
            options: [
              'Powstała po śmierci Jana Olbrachta po wyborze Aleksandra, lecz po koronacji Aleksander nie zatwierdził jej warunków',
              'Odrzucili ją gdańscy kupcy nad Motławą',
              'Zygmunt Stary przeniósł ją do Wiednia',
              'Nie zgodzili się na nią Szwedzi podczas wojny o Inflanty'
            ],
            correctIndex: 0,
            hint: 'Sprawdź pierwszy wpis Kroniki: „Unie w Krewie (1385) i w Mielniku (1501)”.',
            explanation: 'Po śmierci Jana Olbrachta w **1501 r.** zawiązano **unię mielnicką**, ale po koronacji król **Aleksander** nie zatwierdził jej warunków.'
          },
          {
            question: 'W jakich dwóch miastach znajdują się słynne pomniki upamiętniające unię lubelską (obelisk Staszica oraz usypany kopiec)?',
            options: [
              'Obelisk z 1826 r. w Lublinie (plac Litewski) oraz Kopiec Unii Lubelskiej z 1869 r. we Lwowie',
              'Obelisk w Gdańsku oraz kopiec w Toruniu',
              'Obelisk w Gnieźnie oraz kopiec w Kruszynianach',
              'Obelisk w Piotrkowie oraz kopiec w Smoleńsku'
            ],
            correctIndex: 0,
            hint: 'Zajrzyj do ostatniego wpisu Kroniki: „Pamięć o unii lubelskiej”.',
            explanation: 'W **Lublinie** na placu Litewskim stoi pomnik z inicjatywy Stanisława Staszica (1826 r.), a we **Lwowie** w 300. rocznicę (1869 r.) usypano **kopiec Unii Lubelskiej**.'
          }
        ]
      }
    },

    chronicle: [
      {
        id: 'krew_1385_i_mielnik_1501',
        year: '1385 i 1501',
        title: 'Unie w Krewie (1385) i w Mielniku (1501)',
        lockedHint: 'Porozmawiaj z królem Zygmuntem II Augustem na zamku w Lublinie.',
        text: 'Od unii w **Krewie (1385 r.)** Polskę i Litwę łączyła **unia personalna** (wspólny monarcha, ale dwa odrębne państwa). W **1501 roku** po wyborze wielkiego księcia Aleksandra na tron Polski zawarto projekt ścisłej **unii mielnickiej**, lecz król po koronacji go nie zatwierdził.',
        shortRecap: 'Od **1385 r.** istniała **unia personalna**; wcześniejsza próba ścisłej unii w Mielniku (**1501 r.**) nie weszła w życie.'
      },
      {
        id: 'stanowiska_szlachty',
        year: 'XVI w.',
        title: 'Stanowiska szlachty polskiej i litewskiej',
        lockedHint: 'Porozmawiaj ze Szlachcicem Litewskim i Mikołajem Radziwiłłem w obozie.',
        text: 'Litewscy **magnaci** (m.in. Mikołaj „Rudy” Radziwiłł) sprzeciwiali się ścisłej unii z obawy o utratę wpływów. Natomiast **średnia szlachta litewska** chciała polskich przywilejów, a **polscy magnaci** liczyli na majątki na wschodzie. W 1569 r. król włączył do Polski **Podlasie, Wołyń i Ukrainę**.',
        shortRecap: 'Unię popierała średnia szlachta litewska i magnaci polscy; opór litewskich możnych złamało włączenie Podlasia, Wołynia i Ukrainy.'
      },
      {
        id: 'zagrozenie_i_kryzys',
        year: '1548–1569',
        title: 'Zagrożenie ze wschodu i kryzys dynastii',
        lockedHint: 'Ukończ pierwszą misję u Zygmunta II Augusta.',
        text: 'Litwa bez pomocy wojsk Korony nie mogła powstrzymać rosnącego w siłę **Wielkiego Księstwa Moskiewskiego**. Jednocześnie bezdzietność ostatniego Jagiellona — **Zygmunta II Augusta** — groziła rozpadem związku Polski i Litwy po jego śmierci.',
        shortRecap: 'Wojny z **Moskwą** i brak męskiego następcy Zygmunta II Augusta przyspieszyły zawarcie trwałej unii.'
      },
      {
        id: 'unia_lubelska_1569',
        year: '1 VII 1569',
        title: 'Unia lubelska — unia realna',
        lockedHint: 'Porozmawiaj z Prymasem Jakubem Uchańskim na zamku.',
        text: '**1 lipca 1569 roku** podpisano w Lublinie **unię lubelską**, zwaną **unią realną**. Polska i Litwa zaczęły tworzyć jedno państwo — **Rzeczpospolitą Obojga Narodów** (złożoną z dwu prowincji: Korony oraz Wielkiego Księstwa Litewskiego).',
        shortRecap: '**1 lipca 1569 r.** zawarto **unię lubelską** (realną), tworząc **Rzeczpospolitą Obojga Narodów**.'
      },
      {
        id: 'instytucje_i_herb',
        year: 'od 1569 r.',
        title: 'Instytucje i herb Rzeczypospolitej',
        lockedHint: 'Ukończ zadanie u Prymasa Jakuba Uchańskiego.',
        text: 'W Rzeczypospolitej Obojga Narodów wspólne były: **władca, sejm i senat, polityka zagraniczna oraz moneta**. Odrębne pozostały: **wojsko, skarb, sądy i urzędy**. Szlachta litewska i ruska otrzymała polskie przywileje, a herb połączył **Orła** i **Pogoń**.',
        shortRecap: 'Wspólne: **król, sejm, polityka zagraniczna, moneta**; odrębne: **wojsko, skarb, sądy, urzędy**; herb: **Orzeł i Pogoń**.'
      },
      {
        id: 'obraz_matejki_1869',
        year: '1869 r.',
        title: 'Obraz Jana Matejki „Unia lubelska”',
        lockedHint: 'Odwiedź malarza Jana Matejkę w Galerii.',
        text: 'W 300. rocznicę unii (**1869 r.**) **Jan Matejko** namalował ponad pięciometrowy obraz *Unia lubelska* (dziś w Muzeum Lubelskim na zamku). Widać na nim **Zygmunta II Augusta** z krzyżem, prymasa **Jakuba Uchańskiego** z Biblią oraz **Mikołaja „Rudego” Radziwiłła** z mieczem.',
        shortRecap: 'Jan Matejko uwiecznił zawarcie unii w 1869 r., pokazując m.in. króla, prymasa Uchańskiego i przeciwnika unii Radziwiłła.'
      },
      {
        id: 'akt_78_piezeci',
        year: '1569 r.',
        title: 'Akt unii lubelskiej (78 pieczęci)',
        lockedHint: 'Porozmawiaj ze Strażnikiem Archiwum Akt w Galerii.',
        text: 'Dokument unii realnej z **1569 r.** potwierdziło **78 pieczęci** dostojników — oryginał znajduje się dziś w **Archiwum Głównym Akt Dawnych w Warszawie**.',
        shortRecap: 'Oryginalny akt unii lubelskiej nosi **78 pieczęci** świadków i przetrwał w archiwum w Warszawie.'
      },
      {
        id: 'obowiazki_krola_1569',
        year: 'od 1569 r.',
        title: 'Zasady wyboru i koronacji króla',
        lockedHint: 'Ukończ zadanie u Jana Matejki.',
        text: 'Zgodnie z aktem unii lubelskiej wspólny król miał być **obierany wspólnymi głosami Polaków i Litwinów** w Polsce, a namaszczany i **koronowany w Krakowie**. Przy koronacji musiał zaprzysiąc prawa, przywileje i wolności obojga narodów.',
        shortRecap: 'Król miał być wspólnie wybierany, **koronowany w Krakowie** i zobowiązany zaprzysiąc prawa obu narodów.'
      },
      {
        id: 'wielonarodowe_panstwo',
        year: 'XVI–XVII w.',
        title: 'Wielonarodowa Rzeczpospolita',
        lockedHint: 'Porozmawiaj z Kronikarzem z Placu Litewskiego.',
        text: 'Rzeczpospolita zajmowała blisko **800 tys. km²** i liczyła ponad **7 mln mieszkańców**. Obok **Polaków** (poniżej połowy ludności) mieszkali tu **Rusini** (przodkowie Białorusinów i Ukraińców), **Litwini, Żydzi, Niemcy, Ormianie i Tatarzy**. Sprzyjało to tolerancji i rozwojowi kultury.',
        shortRecap: 'Blisko **800 tys. km²** i ponad **7 mln ludzi**: Polacy, Rusini, Litwini, Żydzi, Niemcy, Ormianie i Tatarzy.'
      },
      {
        id: 'pamiec_o_unii',
        year: 'Współcześnie',
        title: 'Pamięć o unii lubelskiej',
        lockedHint: 'Ukończ zadanie na Placu Litewskim.',
        text: 'Na placu Litewskim w **Lublinie** stoi obelisk z **1826 roku** wzniesiony z inicjatywy **Stanisława Staszica** (w miejscu wcześniejszego pomnika z czasów Zygmunta Augusta). W **1869 r.** we **Lwowie** usypano zaś **kopiec Unii Lubelskiej** na wzgórzu zwanym też Wysokim Zamkiem.',
        shortRecap: 'Unię upamiętnia pomnik **Stanisława Staszica** w **Lublinie (1826 r.)** oraz kopiec we **Lwowie (1869 r.)**.'
      }
    ],

    arcade: {
      theme: 'lublin',
      subtitle: 'Zamek w Lublinie, pieczęcie i herb Orła z Pogonią',
      cards: [
        { id: 'c1', cue: '1385 r.', answer: 'Unia personalna Polski i Litwy w Krewie', category: 'date' },
        { id: 'c2', cue: '1501 r.', answer: 'Projekt ściślejszej unii w Mielniku (niewprowadzony)', category: 'date' },
        { id: 'c3', cue: '1 VII 1569 r.', answer: 'Zawarcie unii lubelskiej (unii realnej)', category: 'date' },
        { id: 'c4', cue: '1826 r.', answer: 'Odsłonięcie pomnika unii w Lublinie z inicjatywy Staszica', category: 'date' },
        { id: 'c5', cue: '1869 r.', answer: 'Obraz Matejki „Unia lubelska” i Kopiec Unii we Lwowie', category: 'date' },
        { id: 'c6', cue: 'Unia realna', answer: 'Trwały związek państw ze wspólnym sejmem i polityką', category: 'term' },
        { id: 'c7', cue: 'Wspólne w unii 1569', answer: 'Król, sejm, polityka zagraniczna i moneta', category: 'term' },
        { id: 'c8', cue: 'Odrębne w unii 1569', answer: 'Wojsko, skarb, sądy, urzędy i język urzędowy', category: 'term' },
        { id: 'c9', cue: 'Orzeł i Pogoń', answer: 'Połączony herb Korony Polskiej i Wielkiego Księstwa Litewskiego', category: 'term' },
        { id: 'c10', cue: '78 pieczęci', answer: 'Liczba pieczęci na oryginalnym akcie unii lubelskiej', category: 'term' },
        { id: 'c11', cue: 'Prymas Jakub Uchański', answer: 'Duchowny wspierający zawarcie unii w Lublinie', category: 'person' },
        { id: 'c12', cue: 'M. „Rudy” Radziwiłł', answer: 'Litewski magnat sprzeciwiający się unii lubelskiej', category: 'person' }
      ]
    }
  });
})();
