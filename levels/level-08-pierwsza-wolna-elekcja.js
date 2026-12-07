(function () {
  'use strict';

  window.HistGame.registerLevel({
    id: 'level-08-pierwsza-wolna-elekcja',
    order: 8,
    title: 'Poziom 8: Pierwsza wolna elekcja',
    era: '1572 – 1575 r.',
    music: 'niepodleglosc',
    description:
      'Odwiedź pole elekcyjne na Woli pod Warszawą z 1573 r., szopę senatorską z Artykułami henrykowskimi, zamek po ucieczce Henryka Walezego oraz trakt porównujący elekcje ze współczesnymi wyborami prezydenckimi.',
    heroSpawn: { x: 7, y: 7 },
    introSpeakerId: 'kronikarz_start',
    introDialogue: [
      'Witaj na **polu elekcyjnym we wsi Wola** pod Warszawą w roku **1573**, {młody kronikarzu|młoda kronikarko}!',
      'Po bezpotomnej śmierci ostatniego Jagiellona w **1572 r.** nastąpiło **pierwsze bezkrólewie**. Poznasz tu zasady **wolnej elekcji**, **Artykuły henrykowskie**, **pacta conventa**, losy **Henryka Walezego** i **Anny Jagiellonki** oraz porównasz dawne elekcje z dzisiejszymi **wyborami prezydenckimi**.',
      'Rozpocznij od rozmowy z **Prymasem Polski (interrexem)** na placu!'
    ],

    // 32 kolumny x 24 wiersze
    map: [
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
      'T..KKKKKKK..T..TT.RRRRRRRRR...TT',
      'T..KKKKKKK........RRRRRRRRR....T',
      'T..CCCDCCC........WWWWDDWWW....T',
      'T.A=======A......X=========X...T',
      'T..=======,,,..,,,===========..T',
      'T..=======,,,,,,,,===========..T',
      'T.F=======...S....===========.HT',
      'T..===,,===......S===,,====....T',
      'T.....,,.............,,........T',
      'T..T..,,....TT..T....,,....T...T',
      'T.....,,.............,,........T',
      'T..KKKKKK,,......H.RRRRR,,.....T',
      'T..KKKKKK,,........RRRRR,,S....T',
      'T..CCCDCC,,........WWDWW,,.....T',
      'T..=======,,,,,,,,,======......T',
      'T.A=======,,,,,,,,,======..==..T',
      'T..=======..A...T..======..==..T',
      'T..===,,==.........======.F....T',
      'T.....,,...T..H.....~~~~BBB~~~~T',
      'T..A..===..O........~~~~BBB~~~~T',
      'T.....===..A...O....A...===..H.T',
      'T....T...........T..........T..T',
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'
    ],

    zones: [
      { id: 'pole_wola', name: 'Pole Elekcyjne na Woli pod Warszawą (1573 r.)', x1: 1, y1: 1, x2: 14, y2: 10 },
      { id: 'namiot_kandydatow', name: 'Szopa Senatorska i Dokumenty Elekcyjne', x1: 15, y1: 1, x2: 30, y2: 10 },
      { id: 'wawel_ucieczka', name: 'Wawel — Ucieczka Walezego i Król Anna Jagiellonka', x1: 1, y1: 11, x2: 15, y2: 22 },
      { id: 'trakt_skutkow', name: 'Trakt Mazowiecki i Wybory Prezydenckie Dziś', x1: 16, y1: 11, x2: 30, y2: 22 }
    ],

    npcs: [
      {
        id: 'prymas_interrex',
        name: 'Prymas Polski — Interrex',
        role: 'Arcybiskup gnieźnieński zastępujący króla w bezkrólewiu',
        sprite: 'jordan',
        x: 6,
        y: 5,
        dir: 'down',
        idleDialogue: [
          'Od **1573 roku** podczas każdego **bezkrólewia** prymas Polski pełnił funkcję **interrexa** („międzykróla”) i ogłaszał wynik wolnej elekcji!'
        ]
      },
      {
        id: 'szlachcic_elektor',
        name: 'Szlachcic z Pola Elekcyjnego',
        role: 'Uczestnik sejmu elekcyjnego na Woli',
        sprite: 'wedrowiec',
        x: 10,
        y: 5,
        dir: 'down',
        idleDialogue: [
          'Na pierwszą wolną elekcję pod Warszawę zjechało ok. **40 tysięcy szlachciców** — gromadziliśmy się według województw wokół **szopy senatorskiej**!'
        ]
      },
      {
        id: 'henryk_walezy',
        name: 'Król Henryk Walezy',
        role: 'Pierwszy król elekcyjny Polski (1573–1574)',
        sprite: 'otton',
        x: 21,
        y: 6,
        dir: 'down',
        idleDialogue: [
          'Zanim zostałem koronowany na króla Polski w **1573 r.**, musiałem zaprzysiąc **Artykuły henrykowskie** oraz **pacta conventa**!'
        ]
      },
      {
        id: 'szymon_starowolski',
        name: 'Historyk Szymon Starowolski',
        role: 'XVII-wieczny pisarz polityczny i historyk',
        sprite: 'kronikarz',
        x: 27,
        y: 6,
        dir: 'left',
        idleDialogue: [
          'Król elekcyjny nie był dziedziczny: bez zgody senatu i posłów nie mógł wypowiedzieć wojny, zawrzeć przymierza ani nałożyć nowych podatków!'
        ]
      },
      {
        id: 'anna_jagiellonka',
        name: 'Król Anna Jagiellonka',
        role: 'Druga kobieta z tytułem króla Polski',
        sprite: 'dobrawa',
        x: 6,
        y: 16,
        dir: 'down',
        idleDialogue: [
          'Po ucieczce Henryka Walezego do Francji w **1574 r.** w czasie drugiego bezkrólewia przekazano władzę mnie — kolejny kandydat na tron musiał mnie poślubić!'
        ]
      },
      {
        id: 'sedzia_wyborczy',
        name: 'Kronikarz Wyborów Współczesnych',
        role: 'Porównuje elekcje i wybory prezydenckie',
        sprite: 'mieszko',
        x: 22,
        y: 16,
        dir: 'down',
        idleDialogue: [
          'Dziś prezydenta Polski wybierają **wszyscy pełnoletni obywatele** z prawami wyborczymi na maksymalnie **dwie pięcioletnie kadencje**!'
        ]
      }
    ],

    items: [
      {
        id: 'laska_interrexa',
        name: 'Laska prymasa — interrexa',
        icon: 'relic',
        x: 3,
        y: 8,
        requiredQuestId: 'q1_bezkrolewie_i_wola'
      },
      {
        id: 'artykuly_henrykowskie',
        name: 'Artykuły henrykowskie (1573 r.)',
        icon: 'book',
        x: 19,
        y: 8,
        requiredQuestId: 'q2_artykuly_i_pacta'
      },
      {
        id: 'pacta_conventa',
        name: 'Umowa pacta conventa',
        icon: 'scroll',
        x: 28,
        y: 8,
        requiredQuestId: 'q2_artykuly_i_pacta'
      },
      {
        id: 'pierscien_krolewski',
        name: 'Sygnet króla Anny Jagiellonki',
        icon: 'crown',
        x: 7,
        y: 21,
        requiredQuestId: 'q4_ucieczka_walezego'
      },
      {
        id: 'karta_wyborcza',
        name: 'Karta wyborów prezydenckich',
        icon: 'coin',
        x: 24,
        y: 21,
        requiredQuestId: 'q4_ucieczka_walezego'
      }
    ],

    quests: [
      {
        id: 'q1_bezkrolewie_i_wola',
        title: 'Pierwsze bezkrólewie (1572–1573)',
        giverNpcId: 'prymas_interrex',
        summary: 'Poznaj przyczyny pierwszej wolnej elekcji po śmierci Zygmunta II Augusta, rolę interrexa oraz kandydatów z 1573 r.',
        prerequisites: [],
        offerDialogue: [
          'Szczęść Boże na polu elekcyjnym! W **1572 roku** zmarł bezpotomnie **Zygmunt II August**, ostatni władca z dynastii Jagiellonów. Polska weszła w **okres bezkrólewia** — czas między śmiercią króla a wyborem następcy.',
          'Ustalono, że podczas bezkrólewia władzę sprawuje **interrex** (z łaciny *inter* — między, *rex* — król), którym zostaje **prymas Polski** (arcybiskup gnieźnieński). Odtąd każdego króla miała wybierać szlachta w głosowaniu zwanym **wolną elekcją** (mieszczanie i chłopi nie mieli prawa głosu).',
          'Porozmawiaj obok ze **Szlachcicem z Pola Elekcyjnego** o szopie senatorskiej i kandydatach do tronu oraz podnieś z łąki **laskę interrexa**!'
        ],
        acceptChronicle: ['smierc_augusta_1572'],
        steps: [
          {
            id: 'q1_talk_elektor',
            type: 'talk',
            targetNpcId: 'szlachcic_elektor',
            description: 'Porozmawiaj ze Szlachcicem z Pola Elekcyjnego obok prymasa',
            dialogue: [
              'Na pierwszą elekcję w **1573 r.** niedaleko wsi **Wola** pod Warszawą zjechało aż ok. **40 tysięcy szlachciców** (na kolejnych frekwencja bywała mniejsza — z dalekiego woj. kijowskiego przybywało czasem kilka osób). Senatorowie i posłowie obradowali w **szopie senatorskiej**, a szlachta otaczała ją według **województw** (jak na słynnym obrazie **Canaletta** z XVIII w.).',
              'O koronę w **1573 r.** starali się: francuski książę **Henryk Walezy**, arcyksiążę **Ernest Habsburg** (syn cesarza) oraz król Szwecji **Jan III Waza** — a pod uwagę brano nawet okrutnego cara Rosji **Iwana IV Groźnego**!'
            ],
            unlocksChronicle: ['kandydaci_1573']
          },
          {
            id: 'q1_collect_laska',
            type: 'collect',
            itemId: 'laska_interrexa',
            description: 'Podnieś laskę prymasa — interrexa po lewej stronie placu'
          }
        ],
        reminderDialogue: [
          'Porozmawiaj ze **Szlachcicem z Pola Elekcyjnego** i podnieś **laskę interrexa** na zachodzie placu!'
        ],
        turnInDialogue: [
          'Dziękuję! Sprawdźmy teraz, czy zapamiętałeś zasady **bezkrólewia**, **wolnej elekcji** na Woli oraz kandydatów z **1573 roku**.'
        ],
        turnInMinigameId: 'quiz_bezkrolewie',
        rewardChronicle: ['wolna_elekcja_na_woli'],
        completeDialogue: [
          'Świetnie! Przejdź teraz na wschód do **Szopy Senatorskiej**, gdzie czeka **Król Henryk Walezy**!'
        ],
        afterDialogue: [
          'Na Woli pod Warszawą każdy szlachcic miał prawo głosu przy wyborze nowego władcy.'
        ]
      },
      {
        id: 'q2_artykuly_i_pacta',
        title: 'Artykuły henrykowskie i pacta conventa',
        giverNpcId: 'henryk_walezy',
        summary: 'Zdobądź Artykuły henrykowskie oraz pacta conventa z 1573 r. i dopasuj podstawowe zasady ustroju elekcyjnego.',
        prerequisites: ['q1_bezkrolewie_i_wola'],
        offerDialogue: [
          'Bonjour! Szlachta wybrała na króla właśnie mnie — francuskiego księcia **Henryka z dynastii Walezjuszy**, zwanego w Polsce **Henrykiem Walezym** (**1573 r.**).',
          'Aby objąć tron, musiałem jednak zaprzysiąc dwa dokumenty! Pierwszy — **Artykuły henrykowskie** — zawierał stałe prawa ustrojowe: zrzeczenie się dziedziczności tronu, regularne zwoływanie sejmów, tolerancję religijną, zakaz nakładania podatków i zwoływania pospolitego ruszenia bez zgody sejmu oraz **prawo szlachty do wypowiedzenia królowi posłuszeństwa**!',
          'Drugi dokument — **pacta conventa** — obejmował moje osobiste zobowiązania wobec Rzeczypospolitej. Odszukaj oba zbiory dokumentów przed szopą senatorską!'
        ],
        acceptChronicle: ['artykuly_henrykowskie'],
        steps: [
          {
            id: 'q2_collect_artykuly',
            type: 'collect',
            itemId: 'artykuly_henrykowskie',
            description: 'Podnieś Artykuły henrykowskie (1573 r.) na południu placu'
          },
          {
            id: 'q2_collect_pacta',
            type: 'collect',
            itemId: 'pacta_conventa',
            description: 'Podnieś umowę pacta conventa na wschodzie placu'
          }
        ],
        reminderDialogue: [
          'Przed szopą senatorską leżą **Artykuły henrykowskie** oraz umowa **pacta conventa**!'
        ],
        turnInDialogue: [
          'Merci! Połącz teraz najważniejsze pojęcia ustrojowe związane z wyborem pierwszego króla elekcyjnego.'
        ],
        turnInMinigameId: 'match_elekcja_dokumenty',
        rewardChronicle: ['pacta_conventa_1573'],
        completeDialogue: [
          'Doskonale! Podejdź teraz tuż obok do historyka **Szymona Starowolskiego**, by poznać dokładne uprawnienia króla elekcyjnego!'
        ],
        afterDialogue: [
          'Koronacja króla elekcyjnego mogła nastąpić dopiero po zaprzysiężeniu Artykułów henrykowskich i pacta conventa.'
        ]
      },
      {
        id: 'q3_uprawnienia_krola',
        title: 'Uprawnienia króla elekcyjnego',
        giverNpcId: 'szymon_starowolski',
        summary: 'Poznaj opis uprawnień polskiego króla elekcyjnego według XVII-wiecznego historyka Szymona Starowolskiego.',
        prerequisites: ['q1_bezkrolewie_i_wola'],
        offerDialogue: [
          'Witaj! Jestem **Szymon Starowolski**, XVII-wieczny pisarz polityczny i historyk. W swoich pracach dokładnie opisałem, co wolno, a czego nie wolno królowi elekcyjnemu w Rzeczypospolitej!',
          'Król jest najwyższym wykonawcą praw uchwalonych na sejmach, lecz bez rady **senatu i posłów** nie może: **wypowiedzieć wojny**, **zawrzeć przymierza**, **ustanawiać nowych podatków ani danin**, ani **spisywać nowych praw**.',
          'Samodzielnie zaś monarcha **mianuje** biskupów, opatów, wojewodów, kasztelanów, marszałków, kanclerzy, podskarbich, wodzów wojska i sędziów, **zwołuje sejmy**, zarządza dochodami Korony i rozdaje **starostwa**. Sprawdźmy, czy zapamiętasz ten podział!'
        ],
        acceptChronicle: ['uprawnienia_krola_starowolski'],
        steps: [],
        turnInMinigameId: 'quiz_starowolski',
        completeDialogue: [
          'Znakomicie! Gdy ukończysz także zadanie u **Henryka Walezego**, zejdź na południe do **Króla Anny Jagiellonki**!'
        ],
        afterDialogue: [
          'Władza króla elekcyjnego w Polsce była mocno ograniczona przez sejm, senat i Artykuły henrykowskie.'
        ]
      },
      {
        id: 'q4_ucieczka_walezego',
        title: 'Ucieczka Walezego i Anna Jagiellonka',
        giverNpcId: 'anna_jagiellonka',
        summary: 'Poznaj okoliczności ucieczki Henryka Walezego w 1574 r., objęcie władzy przez Annę Jagiellonkę, skutki wolnych elekcji oraz współczesne wybory prezydenckie.',
        prerequisites: ['q2_artykuly_i_pacta', 'q3_uprawnienia_krola'],
        lockedDialogue: [
          'Zanim poznasz losy drugiego bezkrólewia, ukończ zadania u **Henryka Walezego** oraz u **Szymona Starowolskiego**!'
        ],
        offerDialogue: [
          'Witaj na Wawelu! W **1574 roku**, na wieść o śmierci swojego brata — króla Francji — **Henryk Walezy** potajemnie uciekł nocą do ojczyzny (uwiecznił to na obrazie **Artur Grottger**). We Francji jako **Henryk III** miał znacznie większą władzę niż w Polsce, więc mimo pozbawienia polskiej korony już do nas nie wrócił!',
          'W czasie drugiego bezkrólewia władzę przekazano mnie — **Annie Jagiellonce**, drugiej po **Jadwidze Andegaweńskiej** kobiecie noszącej tytuł **króla Polski**, a kolejny kandydat na tron musiał mnie poślubić dla trwałości wyboru.',
          'Zdobądź teraz mój **sygnet królewski** na południu placu, porozmawiaj na wschodzie z **Kronikarzem Wyborów Współczesnych** o skutkach wolnych elekcji i dzisiejszych wyborach prezydenckich oraz przynieś stamtąd **kartę wyborczą**!'
        ],
        acceptChronicle: ['ucieczka_walezego_1574', 'krol_anna_jagiellonka'],
        steps: [
          {
            id: 'q4_collect_pierscien',
            type: 'collect',
            itemId: 'pierscien_krolewski',
            description: 'Podnieś sygnet króla Anny Jagiellonki na południu dziedzińca'
          },
          {
            id: 'q4_talk_sedzia',
            type: 'talk',
            targetNpcId: 'sedzia_wyborczy',
            description: 'Porozmawiaj z Kronikarzem Wyborów Współczesnych na wschodzie',
            dialogue: [
              '**Wolne elekcje** nie przyniosły Polsce korzyści: powodowały kłótnie i groziły wojnami domowymi, szerzyło się przekupstwo, a sąsiednie mocarstwa ingerowały w sprawy Polski. Wpływ na wyniki miała liczna, lecz uboga i zależna od magnatów i Kościoła **szlachta z Mazowsza**, a kolejni kandydaci obietnicami osłabiali władzę króla.',
              'Dziś głowę państwa wybieramy inaczej: prezydent ma wprawdzie ograniczoną władzę (ważne decyzje podejmuje Sejm i Senat), lecz wybierają go w **wyborach powszechnych wszyscy pełnoletni obywatele** z prawami wyborczymi! Prezydentem może zostać wyłącznie obywatel RP na maksymalnie **dwie pięcioletnie kadencje**, a wyborcom pomagają **debaty prezydenckie**.'
            ],
            unlocksChronicle: ['skutki_wolnych_elekcji', 'wybory_prezydenckie_dzis']
          },
          {
            id: 'q4_collect_karta',
            type: 'collect',
            itemId: 'karta_wyborcza',
            description: 'Przejdź mostkiem na południe i podnieś kartę wyborów prezydenckich'
          }
        ],
        reminderDialogue: [
          'Podnieś **sygnet Anny Jagiellonki**, porozmawiaj z **Kronikarzem Wyborów Współczesnych** na wschodzie i przynieś **kartę wyborczą** zza mostku!'
        ],
        turnInDialogue: [
          'Świetnie! Ułóż teraz cztery ważne wydarzenia z lat 1569–1574 na **osi czasu**!'
        ],
        turnInMinigameId: 'timeline_elekcja',
        rewardChronicle: [],
        completeDialogue: [
          'Doskonale! Wróć teraz na pole elekcyjne na Woli do **Prymasa Polski — Interrexa**, aby zdać egzamin finałowy!'
        ],
        afterDialogue: [
          'Po Annie Jagiellonce kolejni królowie elekcyjni wciąż musieli potwierdzać Artykuły henrykowskie i pacta conventa.'
        ]
      },
      {
        id: 'q5_egzamin_elekcja',
        title: 'Egzamin pierwszej wolnej elekcji',
        giverNpcId: 'prymas_interrex',
        isFinal: true,
        summary: 'Zdaj końcowy egzamin o pierwszym bezkrólewiu, Henryku Walezym, Artykułach henrykowskich i współczesnych wyborach.',
        prerequisites: ['q1_bezkrolewie_i_wola', 'q2_artykuly_i_pacta', 'q3_uprawnienia_krola', 'q4_ucieczka_walezego'],
        lockedDialogue: [
          'Ukończ najpierw wszystkie zadania u Henryka Walezego, Szymona Starowolskiego i Króla Anny Jagiellonki!'
        ],
        offerDialogue: [
          'Witaj ponownie na polu elekcyjnym, {młody kronikarzu|młoda kronikarko}! Znasz już całą drogę od wygaśnięcia dynastii Jagiellonów w **1572 r.** przez **pierwszą wolną elekcję w 1573 r.** aż po współczesne wybory prezydenckie.',
          'Czas na **finałowy egzamin** z całej lekcji!'
        ],
        acceptChronicle: [],
        steps: [],
        turnInMinigameId: 'exam_elekcja',
        completeDialogue: [
          'Brawo, {królewski kronikarzu|królewska kronikarko}! {Opanowałeś|Opanowałaś} lekcję o **pierwszej wolnej elekcji** i wiesz, jak działała monarchia elekcyjna w Polsce!'
        ]
      }
    ],

    minigames: {
      quiz_bezkrolewie: {
        type: 'quiz',
        title: 'Pierwsze bezkrólewie i elekcja na Woli',
        subtitle: 'Sprawdź, co zapamiętałeś o wydarzeniach lat 1572–1573.',
        questions: [
          {
            question: 'Kto pełnił funkcję interrexa podczas bezkrólewia i na czym polegała wolna elekcja?',
            options: [
              'Prymas Polski (arcybiskup gnieźnieński); wolna elekcja oznaczała wybór króla przez całą szlachtę podczas głosowania',
              'Król Francji; wybór dokonywany wyłącznie przez chłopów i mieszczan',
              'Hetman koronny; król był dziedziczony przez najstarszego syna',
              'Wojewoda mazowiecki; głosowali wyłącznie biskupi w Krakowie'
            ],
            correctIndex: 0,
            hint: 'Sprawdź wpisy „Bezkrólewie i rola interrexa (1572 r.)” oraz „Wolna elekcja na Woli (1573 r.)”.',
            explanation: 'Funkcję **interrexa** pełnił **prymas Polski**, a w **wolnej elekcji** prawo wyboru króla miał każdy szlachcic (pod Warszawą zebrało się w 1573 r. ok. 40 tys. osób).'
          },
          {
            question: 'Kto rywalizował o polski tron w 1573 roku podczas pierwszej wolnej elekcji?',
            options: [
              'Mieszko I, Bolesław Chrobry i Otton III',
              'Henryk Walezy (Francja), arcyksiążę Ernest Habsburg, król Szwecji Jan III Waza (brano też pod uwagę cara Iwana Groźnego)',
              'Albrecht Hohenzollern i Bartłomiej Berrecci',
              'Zygmunt I Stary i Jan Olbracht'
            ],
            correctIndex: 1,
            hint: 'Zajrzyj do wpisu „Kandydaci do tronu w 1573 roku”.',
            explanation: 'Kandydatami byli m.in. **Henryk Walezy**, **Ernest Habsburg** i **Jan III Waza** (rozważano nawet cara Iwana Groźnego), a wygrał Henryk Walezy.'
          }
        ]
      },

      match_elekcja_dokumenty: {
        type: 'match',
        title: 'Zasady wolnej elekcji',
        subtitle: 'Połącz pojęcia i dokumenty z 1573 roku z ich znaczeniem.',
        leftTitle: 'Pojęcie / dokument',
        rightTitle: 'Znaczenie',
        instructions: 'Kliknij kartę po lewej stronie, a następnie pasujący opis po prawej.',
        wrongHint: 'To nie to pojęcie! Zajrzyj do Kroniki wiedzy (klawisz K).',
        successMessage: 'Świetnie! Wszystkie zasady ustrojowe z 1573 r. dopasowane bezbłędnie!',
        pairs: [
          { left: 'Interrex', right: 'Prymas Polski sprawujący władzę w okresie bezkrólewia („międzykról”)' },
          { left: 'Wolna elekcja', right: 'Wybór monarchy na sejmie elekcyjnym dokonywany przez całą szlachtę' },
          { left: 'Artykuły henrykowskie', right: 'Stałe prawa ustrojowe Rzeczypospolitej (brak dziedziczności, sejm, tolerancja, podatki za zgodą sejmu)' },
          { left: 'Pacta conventa', right: 'Osobiste zobowiązania nowo wybranego króla wobec Rzeczypospolitej i mieszkańców' },
          { left: 'Wypowiedzenie posłuszeństwa', right: 'Prawo szlachty do odmowy posłuszeństwa królowi, jeśli złamał zawarte umowy' }
        ]
      },

      quiz_starowolski: {
        type: 'quiz',
        title: 'Uprawnienia króla według Szymona Starowolskiego',
        subtitle: 'Odpowiedz na dwa pytania na podstawie tekstu źródłowego z XVII wieku.',
        questions: [
          {
            question: 'Jakich decyzji król elekcyjny NIE MÓGŁ podjąć bez rady i zgody senatu oraz posłów?',
            options: [
              'Nie mógł wypowiedzieć wojny, zawrzeć przymierza, nakładać nowych podatków ani spisywać nowych praw',
              'Nie mógł mieszkać na zamku na Wawelu',
              'Nie mógł mianować biskupów ani sędziów',
              'Nie mógł zwoływać sejmu walnego'
            ],
            correctIndex: 0,
            hint: 'Sprawdź wpis „Uprawnienia króla (wg Szymona Starowolskiego)”.',
            explanation: 'Bez zgody senatu i posłów król nie mógł **wypowiedzieć wojny, zawrzeć przymierza, nałożyć podatków ani stanowić nowych praw**.'
          },
          {
            question: 'Jakie decyzje król elekcyjny mógł podejmować SAMODZIELNIE?',
            options: [
              'Mianowanie biskupów, wojewodów, kasztelanów, kanclerzy, hetmanów, sędziów, zwoływanie sejmów i rozdawanie starostw',
              'Samodzielne nakładanie nowych ceł na mieszczan bez sejmu',
              'Wyznaczanie swojego następcy bez głosowania szlachty',
              'Znoszenie Artykułów henrykowskich jednym podpisem'
            ],
            correctIndex: 0,
            hint: 'Szymon Starowolski wymienił urzędy i godności rozdawane przez monarchę według własnej woli.',
            explanation: 'Król samodzielnie zwoływał sejmy, zarządzał dochodami Korony, rozdawał starostwa i mianował najwyższych urzędników oraz sędziów.'
          }
        ]
      },

      timeline_elekcja: {
        type: 'timeline',
        title: 'Oś czasu bezkrólewia i pierwszej elekcji',
        subtitle: 'Ułóż cztery wydarzenia z lat 1569–1574 od najwcześniejszego do najpóźniejszego.',
        instructions: 'Użyj przycisków ▲ i ▼, aby ułożyć wydarzenia w kolejności chronologicznej.',
        wrongHint: 'Zielone karty są na dobrym miejscu! Kolejność: unia lubelska → śmierć Zygmunta II Augusta → pierwsza wolna elekcja → ucieczka Walezego.',
        successMessage: 'Brawo! Znasz dokładnie przebieg wydarzeń lat 1569–1574!',
        events: [
          { id: 'ev_1569', title: 'Zawarcie unii lubelskiej za Zygmunta II Augusta', year: 1569, yearLabel: '1569 r.' },
          { id: 'ev_1572', title: 'Śmierć Zygmunta II Augusta — początek bezkrólewia', year: 1572, yearLabel: '1572 r.' },
          { id: 'ev_1573', title: 'Pierwsza wolna elekcja na Woli — wybór Henryka Walezego', year: 1573, yearLabel: '1573 r.' },
          { id: 'ev_1574', title: 'Potajemna ucieczka Henryka Walezego do Francji', year: 1574, yearLabel: '1574 r.' }
        ]
      },

      exam_elekcja: {
        type: 'quiz',
        title: 'Sprawdzian końcowy: Pierwsza wolna elekcja',
        subtitle: 'Odpowiedz na 5 pytań finałowych z całego rozdziału!',
        questions: [
          {
            question: 'Dlaczego po śmierci Zygmunta II Augusta w 1572 roku zaistniała konieczność wyboru nowego króla?',
            options: [
              'Ostatni król z dynastii Jagiellonów zmarł bezpotomnie, nie pozostawiając syna',
              'Król zrezygnował z korony i wyjechał do Francji',
              'Szlachta zlikwidowała sejm walny i potrzebowała interrexa na stałe',
              'Królowa Bona przeniosła koronę do Włoch'
            ],
            correctIndex: 0,
            hint: 'Sprawdź pierwszy wpis Kroniki: „Bezkrólewie i rola interrexa (1572 r.)”.',
            explanation: '**Zygmunt II August** nie miał potomka, więc dynastia Jagiellonów wygasła i konieczne było ustalenie zasad wyboru nowego króla.'
          },
          {
            question: 'Dlaczego Artykuły henrykowskie i pacta conventa osłabiały władzę kolejnych królów elekcyjnych?',
            options: [
              'Znosiły dziedziczność tronu, uzależniały podatki i pospolite ruszenie od zgody sejmu, pozwalały wypowiedzieć królowi posłuszeństwo i nakładały osobiste obietnice',
              'Pozwalały królowi samodzielnie wypowiadać wojny sąsiadom',
              'Przekazywały całą ziemię w kraju wyłącznie mieszczanom',
              'Zabraniały prymasowi pełnienia funkcji interrexa'
            ],
            correctIndex: 0,
            hint: 'Zajrzyj do wpisów „Artykuły henrykowskie” oraz „Pacta conventa”.',
            explanation: 'Każdy król musiał zaprzysiąc te dokumenty, które ograniczały jego władzę i dawały szlachcie prawo wypowiedzenia posłuszeństwa.'
          },
          {
            question: 'Dlaczego Henryk Walezy potajemnie porzucił polski tron i uciekł do Francji w 1574 roku?',
            options: [
              'Po śmierci brata mógł zostać królem Francji (jako Henryk III), gdzie miał znacznie większą władzę królewską niż w Polsce',
              'Został wygnany przez prymasa za złamanie konfederacji warszawskiej',
              'Przegrał wojnę o Inflanty z Ernestem Habsburgiem',
              'Chciał poślubić Annę Jagiellonkę w Paryżu'
            ],
            correctIndex: 0,
            hint: 'Sprawdź w Kronice wpis „Ucieczka Henryka Walezego (1574 r.)”.',
            explanation: 'Po śmierci brata w **1574 r.** Henryk Walezy wolał objąć tron francuski jako **Henryk III**, gdzie monarcha cieszył się znacznie silniejszą władzą.'
          },
          {
            question: 'Jakie były negatywne skutki wolnych elekcji dla Rzeczypospolitej w kolejnych wiekach?',
            options: [
              'Spory i groźba wojen domowych, przekupstwo i mieszanie się obcych państw w sprawy Polski oraz dalsze osłabianie władzy królewskiej',
              'Gwałtowny wzrost silnej, dziedzicznej władzy monarchy',
              'Całkowity brak zainteresowania szlachty sejmami',
              'Przeniesienie wszystkich elekcji na wybrzeże Bałtyku'
            ],
            correctIndex: 0,
            hint: 'Zajrzyj do wpisu „Skutki wolnych elekcji”.',
            explanation: 'Wolne elekcje prowadziły do kryzysów: sporów szlachty, przekupstwa, ingerencji sąsiednich państw i wzrostu znaczenia magnatów.'
          },
          {
            question: 'Kto we współczesnej Polsce może głosować w wyborach prezydenckich i jak długo trwa kadencja prezydenta?',
            options: [
              'Wszyscy pełnoletni obywatele z prawami wyborczymi; maksymalnie dwie pięcioletnie kadencje (prezydentem może być tylko obywatel RP)',
              'Wyłącznie osoby pochodzenia szlacheckiego; urząd jest dożywotni',
              'Tylko posłowie i senatorowie; kadencja trwa dwa lata',
              'Każdy mieszkaniec Europy; brak ograniczenia liczby kadencji'
            ],
            correctIndex: 0,
            hint: 'Sprawdź ostatni wpis w Kronice: „Współcześnie: wybory prezydenckie”.',
            explanation: 'Dziś prezydenta wybierają w wyborach powszechnych wszyscy pełnoletni obywatele z prawami wyborczymi na maksymalnie **dwie pięcioletnie kadencje**.'
          }
        ]
      }
    },

    chronicle: [
      {
        id: 'smierc_augusta_1572',
        year: '1572 r.',
        title: 'Bezkrólewie i rola interrexa',
        lockedHint: 'Porozmawiaj z Prymasem Polski — Interrexem na placu.',
        text: 'W **1572 roku** zmarł bezpotomnie **Zygmunt II August**, kończąc rządy dynastii Jagiellonów. Rozpoczął się okres **bezkrólewia**, podczas którego władzę przejmował **interrex** („międzykról”) — każdorazowo **prymas Polski** (arcybiskup gnieźnieński).',
        shortRecap: 'Po śmierci Zygmunta II Augusta w **1572 r.** władzę w **bezkrólewiu** sprawował **prymas Polski (interrex)**.'
      },
      {
        id: 'kandydaci_1573',
        year: '1573 r.',
        title: 'Kandydaci do tronu w 1573 roku',
        lockedHint: 'Porozmawiaj ze Szlachcicem z Pola Elekcyjnego.',
        text: 'W **1573 roku** o koronę polską starali się zagraniczni kandydaci: francuski książę **Henryk Walezy**, arcyksiążę **Ernest Habsburg** oraz król Szwecji **Jan III Waza** (pod uwagę brano też cara Rosji **Iwana IV Groźnego**). Szlachta wybrała **Henryka Walezego**.',
        shortRecap: 'W **1573 r.** rywalizowali m.in. **Henryk Walezy, Ernest Habsburg i Jan III Waza** — wybrano Walezego.'
      },
      {
        id: 'wolna_elekcja_na_woli',
        year: 'od 1573 r.',
        title: 'Wolna elekcja na Woli pod Warszawą',
        lockedHint: 'Ukończ pierwszą misję u Prymasa Polski.',
        text: '**Wolna elekcja** oznaczała wybór króla przez całą szlachtę (chłopi i mieszczanie nie głosowali). Zbierano się głównie pod Warszawą na **Woli** (na pierwszą elekcję przybyło ok. **40 tys. szlachty**) wokół **szopy senatorskiej** według województw — widać to na obrazie **Canaletta**.',
        shortRecap: 'W **wolnej elekcji** na **Woli** pod Warszawą każdy szlachcic miał prawo głosu przy wyborze króla.'
      },
      {
        id: 'artykuly_henrykowskie',
        year: '1573 r.',
        title: 'Artykuły henrykowskie',
        lockedHint: 'Spotkaj króla Henryka Walezego przy Szopie Senatorskiej.',
        text: '**Artykuły henrykowskie** (od imienia Henryka Walezego) zawierały stałe zasady ustroju Rzeczypospolitej: zakaz dziedziczności tronu, regularne sejmy, tolerancję religijną, podatki i pospolite ruszenie tylko za zgodą sejmu oraz prawo szlachty do **wypowiedzenia posłuszeństwa** władcy.',
        shortRecap: '**Artykuły henrykowskie** gwarantowały przywileje szlachty, wolną elekcję i prawo wypowiedzenia posłuszeństwa.'
      },
      {
        id: 'pacta_conventa_1573',
        year: '1573 r.',
        title: 'Pacta conventa',
        lockedHint: 'Ukończ zadanie u Henryka Walezego.',
        text: '**Pacta conventa** były umową zawierającą **osobiste zobowiązania** każdego nowo wybranego monarchy wobec Rzeczypospolitej i jej mieszkańców. Król mógł zostać koronowany dopiero po zaprzysiężeniu zarówno Artykułów henrykowskich, jak i pacta conventa.',
        shortRecap: '**Pacta conventa** zawierały osobiste zobowiązania króla elekcyjnego wobec państwa i jego mieszkańców.'
      },
      {
        id: 'uprawnienia_krola_starowolski',
        year: 'XVII w.',
        title: 'Uprawnienia króla (wg Szymona Starowolskiego)',
        lockedHint: 'Porozmawiaj z historykiem Szymonem Starowolskim.',
        text: 'Według **Szymona Starowolskiego** król elekcyjny bez zgody senatu i posłów nie mógł wypowiedzieć wojny, zawrzeć przymierza, nakładać podatków ani pisać praw. Samodzielnie natomiast zwoływał sejmy, rozdawał starostwa oraz mianował biskupów, wojewodów, kasztelanów, kanclerzy, podskarbich i sędziów.',
        shortRecap: 'Król nie mógł bez sejmu nakładać podatków ani prowadzić wojen, lecz sam mianował urzędników i sędziów.'
      },
      {
        id: 'ucieczka_walezego_1574',
        year: '1574–1575',
        title: 'Ucieczka Henryka Walezego',
        lockedHint: 'Odwiedź Annę Jagiellonkę na Wawelu.',
        text: 'W **1574 roku**, na wieść o śmierci brata, **Henryk Walezy** potajemnie uciekł nocą do Francji (scena z obrazu **Artura Grottgera**), gdzie jako **Henryk III** miał znacznie większą władzę. Ponieważ nie wrócił do Polski, pozbawiono go tronu.',
        shortRecap: 'W **1574 r.** **Henryk Walezy** uciekł do Francji (został Henrykiem III), tracąc polską koronę.'
      },
      {
        id: 'krol_anna_jagiellonka',
        year: '1575 r.',
        title: 'Król Anna Jagiellonka',
        lockedHint: 'Porozmawiaj z Królem Anną Jagiellonką.',
        text: 'Po ucieczce Henryka Walezego w czasie drugiego bezkrólewia władzę przekazano **Annie Jagiellonce** — drugiej (po **Jadwidze Andegaweńskiej**) kobiecie z tytułem **króla Polski**. Kolejny kandydat do tronu musiał ją poślubić dla trwałości wyboru.',
        shortRecap: 'W drugim bezkrólewiu władzę powierzono **Annie Jagiellonce** — kobiecie z tytułem króla Polski.'
      },
      {
        id: 'skutki_wolnych_elekcji',
        year: 'XVI–XVIII w.',
        title: 'Skutki wolnych elekcji',
        lockedHint: 'Porozmawiaj z Kronikarzem Wyborów Współczesnych.',
        text: 'Wolne elekcje prowadziły do kryzysu kraju: sporów grożących wojnami domowymi, przekupstwa, mieszania się obcych państw w sprawy Polski oraz dalszego osłabiania władzy króla. Na elekcjach na Mazowszu liczna uboga szlachta głosowała często zgodnie z wolą magnatów i Kościoła.',
        shortRecap: 'Wolne elekcje przyniosły spory, przekupstwo, ingerencję sąsiadów i osłabienie władzy królewskiej.'
      },
      {
        id: 'wybory_prezydenckie_dzis',
        year: 'Współcześnie',
        title: 'Wybory prezydenckie dzisiaj',
        lockedHint: 'Rozmawiaj z Kronikarzem Wyborów Współczesnych.',
        text: 'Dziś prezydenta Polski wybierają w wyborach powszechnych **wszyscy pełnoletni obywatele** z prawami wyborczymi (niezależnie od majątku czy pochodzenia). Prezydentem może zostać wyłącznie obywatel RP na maksymalnie **dwie pięcioletnie kadencje**, a przed głosowaniem odbywają się **debaty prezydenckie**.',
        shortRecap: 'Dziś prezydenta wybierają wszyscy pełnoletni obywatele RP na najwyżej **dwie pięcioletnie kadencje**.'
      }
    ],

    arcade: {
      theme: 'wola',
      subtitle: 'Pole elekcyjne na Woli i wybór pierwszego króla elekcyjnego',
      cards: [
        { id: 'c1', cue: '1572 r.', answer: 'Śmierć Zygmunta II Augusta i początek pierwszego bezkrólewia', category: 'date' },
        { id: 'c2', cue: '1573 r.', answer: 'Pierwsza wolna elekcja i wybór Henryka Walezego', category: 'date' },
        { id: 'c3', cue: '1574 r.', answer: 'Potajemna ucieczka Henryka Walezego do Francji', category: 'date' },
        { id: 'c4', cue: '1575 r.', answer: 'Powierzenie władzy Annie Jagiellonce jako królowi Polski', category: 'date' },
        { id: 'c5', cue: 'Interrex', answer: 'Prymas Polski sprawujący władzę w czasie bezkrólewia', category: 'person' },
        { id: 'c6', cue: 'Henryk Walezy', answer: 'Pierwszy król elekcyjny Polski, książę francuski', category: 'person' },
        { id: 'c7', cue: 'Anna Jagiellonka', answer: 'Siostra Zygmunta Augusta koronowana na króla Polski', category: 'person' },
        { id: 'c8', cue: 'Szymon Starowolski', answer: 'Pisarz opisujący ograniczenia i prawa króla elekcyjnego', category: 'person' },
        { id: 'c9', cue: 'Wola pod Warszawą', answer: 'Miejsce zjazdów szlachty na pole elekcyjne', category: 'term' },
        { id: 'c10', cue: 'Artykuły henrykowskie', answer: 'Stałe zasady ustroju i prawo wypowiedzenia posłuszeństwa', category: 'term' },
        { id: 'c11', cue: 'Pacta conventa', answer: 'Osobiste zobowiązania każdego nowo wybranego króla', category: 'term' },
        { id: 'c12', cue: 'Skutki wolnych elekcji', answer: 'Spory, przekupstwo, wpływy sąsiadów i słabsza władza króla', category: 'term' }
      ]
    }
  });
})();
