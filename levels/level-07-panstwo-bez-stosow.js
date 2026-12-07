(function () {
  'use strict';

  window.HistGame.registerLevel({
    id: 'level-07-panstwo-bez-stosow',
    order: 7,
    title: 'Poziom 7: „Państwo bez stosów”',
    era: 'XVI – XVII w. (1573 r.)',
    music: 'zloty_wiek',
    description:
      'Odwiedź sejm w Warszawie z 1573 r., ośrodki reformacji w Gdańsku, Pińczowie i Rakowie, dzielnicę pięciu świątyń oraz plac współczesnych wspólnot wyznaniowych.',
    heroSpawn: { x: 7, y: 7 },
    introSpeakerId: 'kronikarz_start',
    introDialogue: [
      'Witaj w **„państwie bez stosów”**, {młody kronikarzu|młoda kronikarko}! W **XVI wieku** w Europie Zachodniej trwały krwawe wojny religijne, a w Rzeczypospolitej wybrano pokój i **tolerancję religijną**.',
      'Poznasz uchwalony w **1573 roku Akt konfederacji warszawskiej**, szkoły luteranów, kalwinistów i arian (braci polskich), a także świątynie pięciu różnych wyznań.',
      'Podejdź najpierw do **Marszałka Sejmu Warszawskiego** na dziedzińcu!'
    ],

    // 32 kolumny x 24 wiersze
    map: [
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
      'T..KKKKKKK..T..TT.RRRRR..KKKKK.T',
      'T..KKKKKKK........RRRRR..KKKKK.T',
      'T..CCCDCCC........WWDWW..CCDCC.T',
      'T.A=======A......X=====..=====.T',
      'T..=======,,,..,,,============.T',
      'T..=======,,,,,,,,============.T',
      'T.F=======...S....============.T',
      'T..===,,===......S===,,====..H.T',
      'T.....,,.............,,........T',
      'T..T..,,....TT..T....,,....T...T',
      'T.....,,.............,,........T',
      'T..KKKK,,..RRRR......,,..KKKKK.T',
      'T..KKKK,,..RRRR...S..,,..KKKKK.T',
      'T..CCDC,,..WWDW......,,..CCDCC.T',
      'T..=======,,,,,,,,,..=========HT',
      'T.A=======,,,,,,,,,..=========.T',
      'T..=======..A...T....===,,====.T',
      'T..KKKK....RRRR......===,,====.T',
      'T..CCDC....WWDW....A.===,,====.T',
      'T..A..===..===..H.......,,.....T',
      'T.....===..===..O...=======..A.T',
      'T....T...........T..........T..T',
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'
    ],

    zones: [
      { id: 'sejm_warszawski', name: 'Warszawa — Konfederacja Warszawska (1573 r.)', x1: 1, y1: 1, x2: 14, y2: 10 },
      { id: 'osrodki_reformacji', name: 'Szkoły Reformacji: Gdańsk, Pińczów i Raków', x1: 15, y1: 1, x2: 30, y2: 10 },
      { id: 'dzielnica_swiatyn', name: 'Dzielnica Pięciu Świątyń Rzeczypospolitej', x1: 1, y1: 11, x2: 15, y2: 22 },
      { id: 'plac_wspolczesny', name: 'Współczesna Polska Wielu Wyznań', x1: 16, y1: 11, x2: 30, y2: 22 }
    ],

    npcs: [
      {
        id: 'marszalek_konfederacji',
        name: 'Marszałek Sejmu (1573 r.)',
        role: 'Przewodniczący obrad konfederacji warszawskiej',
        sprite: 'mieszko',
        x: 6,
        y: 5,
        dir: 'down',
        idleDialogue: [
          'W **1573 roku** w Warszawie szlachta uchwaliła **Akt konfederacji warszawskiej**, zapewniając w Rzeczypospolitej pokój religijny!'
        ]
      },
      {
        id: 'przedstawiciel_innowiercow',
        name: 'Szlachcic Innowierca',
        role: 'Obrońca swobody wyznania',
        sprite: 'otton',
        x: 10,
        y: 5,
        dir: 'down',
        idleDialogue: [
          'Do Polski uciekali prześladowani w Europie protestanci, a nawet katoliccy **Szkoci** — pamięcią po nich jest gdańska dzielnica **Stare Szkoty**!'
        ]
      },
      {
        id: 'nauczyciel_pinczow',
        name: 'Rektor z Pińczowa',
        role: 'Nauczyciel szkoły kalwińskiej',
        sprite: 'kronikarz',
        x: 21,
        y: 6,
        dir: 'down',
        idleDialogue: [
          '**Luteranizm** szerzył się głównie wśród niemieckojęzycznych mieszczan w **Gdańsku, Toruniu i Elblągu**, a **kalwinizm** — wśród szlachty i w gimnazjum w **Pińczowie**.'
        ]
      },
      {
        id: 'arianin_rakow',
        name: 'Uczony z Rakowa',
        role: 'Wykładowca Akademii Rakowskiej (bracia polscy)',
        sprite: 'wedrowiec',
        x: 27,
        y: 6,
        dir: 'left',
        idleDialogue: [
          '**Arianie (bracia polscy)** odrzucali przemoc i zwalniali chłopów z **pańszczyzny**, a młodzież z kraju i zagranicy kształciła się w **Akademii Rakowskiej**!'
        ]
      },
      {
        id: 'przewodnik_swiatyn',
        name: 'Znawca Pięciu Świątyń',
        role: 'Opiekun zabytków różnych religii',
        sprite: 'jordan',
        x: 7,
        y: 16,
        dir: 'down',
        idleDialogue: [
          'W Rzeczypospolitej stały obok siebie **katolickie bazyliki, prawosławne cerkwie, zbory protestanckie, żydowskie synagogi i tatarskie meczety**!'
        ]
      },
      {
        id: 'opiekunka_dziedzictwa',
        name: 'Opiekunka Dziedzictwa Wyznań',
        role: 'Przewodniczka po współczesnej Polsce',
        sprite: 'dobrawa',
        x: 24,
        y: 16,
        dir: 'down',
        idleDialogue: [
          'Dziś w Polsce wolność wyznania gwarantuje **Konstytucja**, a obok siebie żyją w zgodzie katolicy, protestanci, prawosławni, żydzi i muzułmanie!'
        ]
      }
    ],

    items: [
      {
        id: 'akt_konfederacji_1573',
        name: 'Akt konfederacji warszawskiej (1573 r.)',
        icon: 'scroll',
        x: 3,
        y: 8,
        requiredQuestId: 'q1_konfederacja_1573'
      },
      {
        id: 'katechizm_pinczowski',
        name: 'Księga Akademii Rakowskiej',
        icon: 'book',
        x: 24,
        y: 8,
        requiredQuestId: 'q2_reformacja_pinczow_rakow'
      },
      {
        id: 'klucz_swiatyn',
        name: 'Plan pięciu świątyń Rzeczypospolitej',
        icon: 'relic',
        x: 7,
        y: 21,
        requiredQuestId: 'q3_piec_swiatyn'
      },
      {
        id: 'menora_chanukowa',
        name: 'Świecznik chanukowy',
        icon: 'crown',
        x: 27,
        y: 21,
        requiredQuestId: 'q4_mozaika_wyznan'
      },
      {
        id: 'karta_konstytucji',
        name: 'Karta wolności wyznania',
        icon: 'shield',
        x: 20,
        y: 21,
        requiredQuestId: 'q4_mozaika_wyznan'
      }
    ],

    quests: [
      {
        id: 'q1_konfederacja_1573',
        title: 'Akt konfederacji warszawskiej (1573 r.)',
        giverNpcId: 'marszalek_konfederacji',
        summary: 'Poznaj przyczyny tolerancji religijnej w Polsce, uchwalenie Aktu konfederacji warszawskiej w 1573 r. i przybycie Szkotów.',
        prerequisites: [],
        offerDialogue: [
          'Witaj na sejmie w Warszawie! Rzeczpospolita była krajem **wielowyznaniowym**: najwięcej wiernych skupiał **Kościół katolicki** i **prawosławie**, mieszkali tu także wyznawcy **judaizmu** (Żydzi) i **islamu** (Tatarzy), a w **XVI wieku** dotarły z Zachodu idee reformacji — **luteranizm** i **kalwinizm**.',
          'Gdy w Europie Zachodniej płonęły stosy i trwały krwawe wojny religijne między katolikami a protestantami, u nas w **1573 roku** uchwalono **Akt konfederacji warszawskiej** (mimo sprzeciwu biskupów katolickich), zrównując w prawach szlachtę różnych wyznań. Dlatego Polska zyskała miano **„państwa bez stosów”**!',
          'Porozmawiaj tu obok ze **Szlachcicem Innowiercą** i podnieś z dziedzińca **Akt konfederacji warszawskiej z 1573 roku**!'
        ],
        acceptChronicle: ['panstwo_wielu_wyznan'],
        steps: [
          {
            id: 'q1_talk_innowierca',
            type: 'talk',
            targetNpcId: 'przedstawiciel_innowiercow',
            description: 'Porozmawiaj ze Szlachcicem Innowiercą na dziedzińcu',
            dialogue: [
              '**Tolerancja religijna** oznacza wolność wyznania i szacunek dla odmiennych poglądów, a **innowierca** to osoba wyznająca inną religię niż większość otoczenia. W **Akcie konfederacji warszawskiej** szlachta obiecała zachować pokój i nigdy nie karać za wiarę **konfiskatą dóbr, więzieniem ani wygnaniem**!',
              'Do Rzeczypospolitej uciekali nie tylko protestanci, lecz nawet katoliccy **Szkoci** z protestanckiej Szkocji — na przełomie XVI i XVII w. założyli m.in. osadę **Stare Szkoty** (dziś dzielnica Gdańska)!'
            ],
            unlocksChronicle: ['stare_szkoty_i_innowiercy']
          },
          {
            id: 'q1_collect_akt',
            type: 'collect',
            itemId: 'akt_konfederacji_1573',
            description: 'Podnieś Akt konfederacji warszawskiej (1573 r.) na zachodzie placu'
          }
        ],
        reminderDialogue: [
          'Porozmawiaj ze **Szlachcicem Innowiercą** i podnieś **Akt konfederacji warszawskiej** po lewej stronie!'
        ],
        turnInDialogue: [
          'Dziękuję! Sprawdźmy teraz Twoją wiedzę o **konfederacji warszawskiej** i przyczynach przydomka **„państwo bez stosów”**.'
        ],
        turnInMinigameId: 'quiz_konfederacja',
        rewardChronicle: ['konfederacja_warszawska_1573'],
        completeDialogue: [
          'Świetnie! Przejdź teraz na wschód do **Szkół Reformacji**, gdzie czeka **Rektor z Pińczowa**!'
        ],
        afterDialogue: [
          'Akt konfederacji warszawskiej z 1573 r. zagwarantował innowiercom pokój i opiekę państwa.'
        ]
      },
      {
        id: 'q2_reformacja_pinczow_rakow',
        title: 'Szkoły reformacji: Pińczów i Raków',
        giverNpcId: 'nauczyciel_pinczow',
        summary: 'Poznaj ośrodki luteranizmu, kalwinizmu (Pińczów) oraz arian — braci polskich (Raków) i dopasuj wyznania.',
        prerequisites: ['q1_konfederacja_1573'],
        offerDialogue: [
          'Witaj w naszych szkołach! Ruch reformacyjny był wyrazem niezadowolenia z bogactwa i przywilejów Kościoła katolickiego. **Luteranizm** przyjął się głównie wśród niemieckojęzycznych mieszczan w dużych miastach Prus Królewskich (**Gdańsk, Toruń, Elbląg**), gdzie zakładano szkoły i drukowano książki.',
          '**Kalwinizm** zyskał zaś wielu zwolenników wśród **szlachty w Małopolsce i na Litwie** — ważnym ośrodkiem stał się **Pińczów** koło Kielc, słynący ze znakomitego gimnazjum.',
          'Porozmawiaj na wschodzie placu z **Uczonym z Rakowa** o **arianach (braciach polskich)** i przynieś **księgę Akademii Rakowskiej**!'
        ],
        acceptChronicle: ['luteranizm_i_kalwinizm'],
        steps: [
          {
            id: 'q2_talk_arianin',
            type: 'talk',
            targetNpcId: 'arianin_rakow',
            description: 'Porozmawiaj z Uczonym z Rakowa po wschodniej stronie placu',
            dialogue: [
              'W połowie XVI w. z kalwinizmu wyodrębnił się radykalny odłam zwany **arianami** albo **braćmi polskimi**. Odrzucaliśmy dogmat o Trójcy Świętej, sprzeciwialiśmy się wojnom i wyzyskowi — część szlachty ariańskiej zwalniała chłopów z **pańszczyzny** i dawała im ziemię na własność!',
              'Naszym głównym ośrodkiem był **Raków** pod Kielcami, gdzie w słynnej **Akademii Rakowskiej** kształciła się młodzież z Polski i zagranicy. Szlachta katolicka odnosiła się jednak do nas niechętnie.'
            ],
            unlocksChronicle: ['arianie_rakow']
          },
          {
            id: 'q2_collect_ksiega',
            type: 'collect',
            itemId: 'katechizm_pinczowski',
            description: 'Podnieś księgę Akademii Rakowskiej w dolnej części placu'
          }
        ],
        reminderDialogue: [
          'Porozmawiaj z **Uczonym z Rakowa** oraz podnieś **księgę Akademii Rakowskiej**!'
        ],
        turnInDialogue: [
          'Doskonale! Połącz teraz poszczególne wyznania i grupy w Rzeczypospolitej z odpowiednimi opisami.'
        ],
        turnInMinigameId: 'match_wyznania',
        rewardChronicle: ['narody_w_1573'],
        completeDialogue: [
          'Brawo! Zejdź teraz do **Dzielnicy Pięciu Świątyń** na południowym zachodzie, gdzie czeka **Znawca Pięciu Świątyń**!'
        ],
        afterDialogue: [
          'Gimnazjum w Pińczowie oraz Akademia Rakowska były jednymi z najsłynniejszych szkół XVI-wiecznej Europy.'
        ]
      },
      {
        id: 'q3_piec_swiatyn',
        title: 'Dzielnica pięciu świątyń',
        giverNpcId: 'przewodnik_swiatyn',
        summary: 'Odkryj zabytkowe domy modlitwy pięciu religii na ziemiach polskich i dopasuj świątynie do miast i wyznań.',
        prerequisites: ['q1_konfederacja_1573'],
        offerDialogue: [
          'Witaj wśród zabytkowych świątyń! Choć wszystkie służyły jako domy modlitwy, różniły się architekturą i wystrojem wnętrz.',
          'Katolickie kościoły (jak **bazylika Świętego Krzyża w Warszawie**) miały bogate ołtarze i górowały nad okolicą. Wschodnie tereny zamieszkiwali prawosławni **Rusini** (mówiący językiem ruskim) — np. z **cerkwią w Chełmie** o kopułach i osobnej dzwonnicy. Protestanci zbudowali drewniany **Kościół Pokoju w Świdnicy** mieszczący 7000 wiernych (dziś na liście **UNESCO**!).',
          'Mieszkający w miastach **Żydzi** (mówiący w języku **jidysz**, zajmujący się handlem i rzemiosłem) modlili się w **Starej Synagodze na krakowskim Kazimierzu**, a muzułmańscy Tatarzy — w drewnianym **meczecie w Kruszynianach** na Podlasiu, pozbawionym rzeźb i malowideł! Podnieś z placu **plan pięciu świątyń**!'
        ],
        acceptChronicle: ['swiatynie_chrzescijanskie'],
        steps: [
          {
            id: 'q3_collect_plan',
            type: 'collect',
            itemId: 'klucz_swiatyn',
            description: 'Podnieś plan pięciu świątyń w południowej części placu'
          }
        ],
        reminderDialogue: [
          'W południowej części dzielnicy świątyń leży **plan pięciu świątyń Rzeczypospolitej**!'
        ],
        turnInDialogue: [
          'Wspaniale! Połącz teraz każdą ze słynnych świątyń z jej opisem i wyznaniem!'
        ],
        turnInMinigameId: 'match_swiatynie',
        rewardChronicle: ['synagoga_i_meczet'],
        completeDialogue: [
          'Znakomicie! Gdy ukończysz także misję w **Szkołach Reformacji**, udaj się na wschód do **Opiekunki Dziedzictwa Wyznań**!'
        ],
        afterDialogue: [
          'W Świdnicy znajduje się protestancki Kościół Pokoju z XVII wieku, wpisany w 2001 r. na listę UNESCO.'
        ]
      },
      {
        id: 'q4_mozaika_wyznan',
        title: 'Współczesna Polska wielu wyznań',
        giverNpcId: 'opiekunka_dziedzictwa',
        summary: 'Poznaj współczesne zasady wolności religijnej w Polsce oraz żydowskie święto Chanuka.',
        prerequisites: ['q2_reformacja_pinczow_rakow', 'q3_piec_swiatyn'],
        lockedDialogue: [
          'Zanim przejdziemy do współczesnej Polski wielu wyznań, ukończ zadania u **Rektora z Pińczowa** oraz **Znawcy Pięciu Świątyń**!'
        ],
        offerDialogue: [
          'Witaj na placu współczesnym! Dzisiejsza Polska — podobnie jak dawna Rzeczpospolita — jest państwem tolerancyjnym. Każdy obywatel ma prawo wyznawać dowolną religię, co gwarantuje **Konstytucja Rzeczypospolitej Polskiej**.',
          'Katolicy, protestanci, prawosławni, żydzi i muzułmanie żyją w zgodzie, zakładają szkoły, domy modlitwy i związki — jak **Związek Gmin Wyznaniowych Żydowskich w RP** czy **Muzułmański Związek Religijny w RP**. Żydzi obchodzą m.in. ośmiodniowe święto **Chanuka**, zapalając każdego dnia kolejną świecę na specjalnym świeczniku!',
          'Zbierz na południu placu **kartę wolności wyznania** oraz **świecznik chanukowy**!'
        ],
        acceptChronicle: ['chanuka_i_konstytucja'],
        steps: [
          {
            id: 'q4_collect_karta',
            type: 'collect',
            itemId: 'karta_konstytucji',
            description: 'Podnieś kartę wolności wyznania na południowym zachodzie placu'
          },
          {
            id: 'q4_collect_menora',
            type: 'collect',
            itemId: 'menora_chanukowa',
            description: 'Podnieś świecznik chanukowy na południowym wschodzie placu'
          }
        ],
        reminderDialogue: [
          'Zajrzyj na południe placu po **kartę wolności wyznania** i **świecznik chanukowy**!'
        ],
        turnInDialogue: [
          'Świetnie! Sprawdźmy teraz Twoją wiedzę o współczesnej wolności wyznania w Polsce.'
        ],
        turnInMinigameId: 'quiz_wspolczesna_tolerancja',
        rewardChronicle: ['dziedzictwo_bez_stosow'],
        completeDialogue: [
          'Doskonale! Wróć teraz do **Marszałka Sejmu Warszawskiego** na północy na wielki finał lekcji!'
        ],
        afterDialogue: [
          'Podczas ośmiodniowej Chanuki dzieci są obdarowywane prezentami, a każdego dnia zapala się kolejną świecę.'
        ]
      },
      {
        id: 'q5_egzamin_tolerancja',
        title: 'Sprawdzian „Państwa bez stosów”',
        giverNpcId: 'marszalek_konfederacji',
        isFinal: true,
        summary: 'Zdaj egzamin końcowy podsumowujący tolerancję religijną i wyznania Rzeczypospolitej w XVI wieku.',
        prerequisites: ['q1_konfederacja_1573', 'q2_reformacja_pinczow_rakow', 'q3_piec_swiatyn', 'q4_mozaika_wyznan'],
        lockedDialogue: [
          'Ukończ najpierw wszystkie cztery zadania: w Warszawie, w Pińczowie i Rakowie, w Dzielnicy Pięciu Świątyń oraz na placu współczesnym!'
        ],
        offerDialogue: [
          'Witaj z powrotem w Warszawie, {młody kronikarzu|młoda kronikarko}! Zebrałeś już pełną wiedzę o wyznaniach, konfederacji z **1573 r.** oraz wielokulturowości Polski.',
          'Czas na **egzamin końcowy** z rozdziału **„Państwo bez stosów”**!'
        ],
        acceptChronicle: [],
        steps: [],
        turnInMinigameId: 'exam_tolerancja',
        completeDialogue: [
          'Gratulacje! Znasz już świetnie historię polskiej tolerancji i miano **„państwa bez stosów”**!'
        ]
      }
    ],

    minigames: {
      quiz_konfederacja: {
        type: 'quiz',
        title: 'Konfederacja warszawska (1573 r.)',
        subtitle: 'Sprawdź, co zapamiętałeś o narodzinach tolerancji religijnej w Polsce.',
        questions: [
          {
            question: 'Dlaczego Rzeczpospolitą z XVI wieku określa się dzisiaj mianem „państwa bez stosów”?',
            options: [
              'Ponieważ w 1573 r. Akt konfederacji warszawskiej zapewnił innowiercom swobodę wyznania i w Polsce nie dochodziło do wojen religijnych jak na Zachodzie',
              'Ponieważ w Polsce zabroniono palenia ognisk w miastach',
              'Ponieważ wszyscy mieszkańcy wyznawali wyłącznie jedną religię',
              'Ponieważ zamknięto wszystkie szkoły i kościoły'
            ],
            correctIndex: 0,
            hint: 'Sprawdź wpis „Akt konfederacji warszawskiej (1573 r.)” w Kronice.',
            explanation: 'W **1573 roku** uchwalono **Akt konfederacji warszawskiej**, chroniący innowierców przed prześladowaniami i wojnami religijnymi.'
          },
          {
            question: 'Jakich kar zobowiązali się nie stosować wobec innowierców autorzy Aktu konfederacji warszawskiej?',
            options: [
              'Przelewu krwi, konfiskaty dóbr, więzienia oraz wygnania',
              'Jedynie grzywien pieniężnych za brak podatku',
              'Zakazu handlu na morzu w Gdańsku',
              'Wykluczenia z sejmików ziemskich w Wielkopolsce'
            ],
            correctIndex: 0,
            hint: 'Przypomnij sobie słowa Szlachcica Innowiercy lub zajrzyj do Kroniki.',
            explanation: 'Twórcy dokumentu obiecali nie przelewać krwi ani nie karać za różną wiarę **konfiskatą dóbr, więzieniem i wygnaniem**.'
          }
        ]
      },

      match_wyznania: {
        type: 'match',
        title: 'Wyznania i szkoły reformacji',
        subtitle: 'Połącz wyznanie w Rzeczypospolitej z grupą lub ośrodkiem, w którym występowało.',
        leftTitle: 'Wyznanie',
        rightTitle: 'Wierni i ośrodki',
        instructions: 'Kliknij wyznanie po lewej, a następnie pasujący opis po prawej.',
        wrongHint: 'Zajrzyj do Kroniki wiedzy (klawisz K) — sprawdź wpisy o luteranizmie, kalwinizmie i arianach.',
        successMessage: 'Świetnie! Wiesz już, gdzie i wśród kogo rozwijały się poszczególne wyznania!',
        pairs: [
          { left: 'Luteranizm', right: 'Najpopularniejszy wśród niemieckojęzycznych mieszczan (Gdańsk, Toruń, Elbląg)' },
          { left: 'Kalwinizm', right: 'Popularny wśród szlachty w Małopolsce i na Litwie; gimnazjum w Pińczowie' },
          { left: 'Arianie (bracia polscy)', right: 'Radykalni pacyfiści w Rakowie (Akademia Rakowska); zwalniali chłopów z pańszczyzny' },
          { left: 'Prawosławie', right: 'Religia Rusinów i Kozaków na południowo-wschodnich ziemiach Rzeczypospolitej' },
          { left: 'Judaizm i islam', right: 'Wyznania Żydów (język jidysz, handel i rzemiosło) oraz Tatarów' }
        ]
      },

      match_swiatynie: {
        type: 'match',
        title: 'Pięć świątyń Rzeczypospolitej',
        subtitle: 'Dopasuj każdą zabytkową świątynię do wyznania i cechy charakterystycznej.',
        leftTitle: 'Świątynia',
        rightTitle: 'Wyznanie i cecha',
        instructions: 'Wybierz świątynię po lewej i dopasuj jej opis po prawej.',
        wrongHint: 'To nie ta świątynia! Sprawdź wpisy o świątyniach w Kronice wiedzy.',
        successMessage: 'Brawo! Znasz wszystkie pięć słynnych świątyń wielowyznaniowej Polski!',
        pairs: [
          { left: 'Bazylika Św. Krzyża w Warszawie', right: 'Świątynia katolicka z XVII w. z bogatymi ołtarzami, górująca nad zabudową' },
          { left: 'Cerkiew w Chełmie', right: 'Świątynia prawosławna z główną kopułą, czterema wieżyczkami i dzwonnicą' },
          { left: 'Kościół Pokoju w Świdnicy', right: 'Drewniany kościół protestancki dla 7000 wiernych (na liście UNESCO od 2001 r.)' },
          { left: 'Stara Synagoga w Krakowie', right: 'XV-wieczny żydowski dom modlitwy na Kazimierzu' },
          { left: 'Meczet w Kruszynianach', right: 'Najstarsza świątynia muzułmanów w Polsce (Podlasie), bez rzeźb i malowideł' }
        ]
      },

      quiz_wspolczesna_tolerancja: {
        type: 'quiz',
        title: 'Wolność wyznania we współczesnej Polsce',
        subtitle: 'Odpowiedz na pytania o współczesnej tolerancji religijnej i święcie Chanuka.',
        questions: [
          {
            question: 'Jaki najważniejszy dokument gwarantuje dzisiaj obywatelom Polski wolność wyznania?',
            options: [
              'Obowiązująca w Polsce Konstytucja',
              'Statut piotrkowski z 1496 r.',
              'Akt unii w Mielniku z 1501 r.',
              'Dekret króla Zygmunta Starego o cle'
            ],
            correctIndex: 0,
            hint: 'Sprawdź w Kronice wpis „Współcześnie: Konstytucja i Chanuka”.',
            explanation: 'Wolność wyznania każdemu obywatelowi gwarantuje dziś **Konstytucja Rzeczypospolitej Polskiej**.'
          },
          {
            question: 'Na czym polega żydowskie święto Chanuka obchodzone również przez polskich Żydów?',
            options: [
              'Trwa osiem dni, a każdego dnia zapala się kolejną świecę na specjalnym świeczniku i obdarowuje dzieci prezentami',
              'Odbywa się wyłącznie w lipcu w Lublinie',
              'Polega na budowie nowych kościołów drewnianych',
              'Jest świętem plonów obchodzonym w młynach folwarcznych'
            ],
            correctIndex: 0,
            hint: 'Opiekunka Dziedzictwa Wyznań opisała tradycję świecznika chanukowego.',
            explanation: '**Chanuka** trwa osiem dni — każdego dnia zapala się kolejną świecę na specjalnym świeczniku.'
          }
        ]
      },

      exam_tolerancja: {
        type: 'quiz',
        title: 'Sprawdzian końcowy: „Państwo bez stosów”',
        subtitle: 'Odpowiedz na 5 pytań podsumowujących cały temat!',
        questions: [
          {
            question: 'Kiedy i na jakim dokumencie szlachta polska zapisała oficjalną tolerancję wobec innowierców?',
            options: [
              'W 1573 r. w Akcie konfederacji warszawskiej',
              'W 1505 r. w konstytucji Nihil novi',
              'W 1525 r. w akcie hołdu pruskiego',
              'W 1569 r. na sejmie w Piotrkowie'
            ],
            correctIndex: 0,
            hint: 'Sprawdź datę na górze Kroniki wiedzy!',
            explanation: 'W **1573 roku** na sejmie w Warszawie uchwalono **Akt konfederacji warszawskiej**.'
          },
          {
            question: 'Jakie dwie grupy wyznaniowe zyskały w XVI wieku w Polsce największe poparcie wśród mieszczan (1) oraz wśród szlachty (2)?',
            options: [
              'Mieszczanie (niemieckojęzyczni) — luteranizm; szlachta Małopolski i Litwy — kalwinizm',
              'Mieszczanie — arianizm; szlachta — wyłącznie islam',
              'Chłopi — luteranizm; mieszczanie — prawosławie',
              'Szkoci — judaizm; Tatarzy — kalwinizm'
            ],
            correctIndex: 0,
            hint: 'Zajrzyj do wpisu „Luteranizm i kalwinizm w Polsce”.',
            explanation: '**Luteranizm** szerzył się głównie wśród niemieckojęzycznych mieszczan, a **kalwinizm** wśród szlachty małopolskiej i litewskiej.'
          },
          {
            question: 'Czym wyróżniali się arianie (bracia polscy) i gdzie działała ich słynna szkoła średnia?',
            options: [
              'Odrzucali przemoc, dogmat o Trójcy Świętej i zwalniali chłopów z pańszczyzny; ich szkołą była Akademia Rakowska w Rakowie',
              'Żądali wprowadzenia wojen religijnych; ich szkoła mieściła się w Malborku',
              'Byli katolickim zakonem w Wiedniu',
              'Zakazywali drukowania książek w Gdańsku i Elblągu'
            ],
            correctIndex: 0,
            hint: 'Sprawdź wpis „Arianie (bracia polscy) i Akademia Rakowska”.',
            explanation: '**Arianie** potępiali wyzysk i wojny, zwalniali chłopów z pańszczyzny, a w **Rakowie** prowadzili słynną **Akademię Rakowską**.'
          },
          {
            question: 'Które z poniższych wyznań uciekały do Polski przed prześladowaniami w Europie Zachodniej na przełomie XVI i XVII wieku?',
            options: [
              'Zarówno prześladowani protestanci, jak i katoliccy Szkoci (pamiątką są Stare Szkoty w Gdańsku)',
              'Wyłącznie kupcy z Moskwy',
              'Jedynie włoscy budowniczowie kościołów',
              'Do Rzeczypospolitej nikt nie uciekał z Zachodu'
            ],
            correctIndex: 0,
            hint: 'Sprawdź wpis „Tolerancja i katoliccy Szkoci”.',
            explanation: 'Do Polski uciekali zarówno **protestanci**, jak i katoliccy **Szkoci** z protestanckiej Szkocji (dzielnica **Stare Szkoty** w Gdańsku).'
          },
          {
            question: 'Jakim językiem posługiwali się Żydzi w Rzeczypospolitej i jak nazywa się ich zabytkowa świątynia w Krakowie?',
            options: [
              'Językiem jidysz; Stara Synagoga na krakowskim Kazimierzu',
              'Językiem łacińskim; Bazylika w Świdnicy',
              'Językiem ruskim; Cerkiew w Kruszynianach',
              'Językiem włoskim; Kaplica Zygmuntowska'
            ],
            correctIndex: 0,
            hint: 'Sprawdź wpisy o narodach w 1573 r. oraz o synagodze i meczecie.',
            explanation: 'Żydzi mówili językiem **jidysz**, zajmowali się handlem i rzemiosłem, a w Krakowie modlili się m.in. w XV-wiecznej **Starej Synagodze** na Kazimierzu.'
          }
        ]
      }
    },

    chronicle: [
      {
        id: 'panstwo_wielu_wyznan',
        year: 'XVI w.',
        title: 'Państwo wielu wyznań',
        lockedHint: 'Porozmawiaj z Marszałkiem Sejmu w Warszawie.',
        text: 'Rzeczpospolita Obojga Narodów była państwem wielowyznaniowym: najwięcej wiernych skupiał **Kościół katolicki** i **prawosławie**, żyli tu także wyznawcy **judaizmu** (Żydzi) oraz **islamu** (Tatarzy), a od XVI w. szerzyły się **luteranizm, kalwinizm i arianizm**.',
        shortRecap: 'W Polsce żyli obok siebie **katolicy, prawosławni, protestanci, żydzi i muzułmanie**.'
      },
      {
        id: 'stare_szkoty_i_innowiercy',
        year: 'XVI–XVII w.',
        title: 'Tolerancja, innowiercy i katoliccy Szkoci',
        lockedHint: 'Porozmawiaj ze Szlachcicem Innowiercą na sejmie.',
        text: '**Tolerancja religijna** oznacza poszanowanie innych wyznań, a **innowierca** to osoba innej wiary niż otoczenie. Do Polski uciekali przed prześladowaniami protestanci oraz katoliccy **Szkoci** — pamiątką po nich są **Stare Szkoty** (dzielnica Gdańska).',
        shortRecap: 'Polska udzielała schronienia protestantom i katolickim **Szkotom** (Stare Szkoty w Gdańsku).'
      },
      {
        id: 'konfederacja_warszawska_1573',
        year: '1573 r.',
        title: 'Akt konfederacji warszawskiej',
        lockedHint: 'Ukończ pierwszą misję u Marszałka Sejmu.',
        text: 'W **1573 roku** szlachta uchwaliła w Warszawie **Akt konfederacji warszawskiej** (mimo sprzeciwu biskupów). Dokument gwarantował pokój między wyznaniami i zakazywał karania innowierców **konfiskatą dóbr, więzieniem i wygnaniem**. Stąd nazwa **„państwo bez stosów”**.',
        shortRecap: '**Akt konfederacji warszawskiej (1573 r.)** zapewnił swobodę wyznania — Polska stała się **„państwem bez stosów”**.'
      },
      {
        id: 'luteranizm_i_kalwinizm',
        year: 'XVI w.',
        title: 'Luteranizm i kalwinizm w Polsce',
        lockedHint: 'Odwiedź Rektora z Pińczowa w Ośrodkach Reformacji.',
        text: '**Luteranizm** szerzył się głównie wśród niemieckojęzycznych mieszczan (**Gdańsk, Toruń, Elbląg**), gdzie powstawały szkoły i drukarnie. **Kalwinizm** popularny był wśród szlachty w Małopolsce i na Litwie — ważnym ośrodkiem stało się gimnazjum w **Pińczowie** koło Kielc.',
        shortRecap: '**Luteranizm** przyjął się w dużych miastach (Gdańsk, Toruń), a **kalwinizm** wśród szlachty (gimnazjum w **Pińczowie**).'
      },
      {
        id: 'arianie_rakow',
        year: 'XVI–XVII w.',
        title: 'Arianie (bracia polscy) i Akademia Rakowska',
        lockedHint: 'Porozmawiaj z Uczonym z Rakowa.',
        text: '**Arianie (bracia polscy)** stanowili radykalny odłam kalwinizmu: odrzucali dogmat o Trójcy Świętej, potępiali wojny i wyzysk, zwalniając chłopów z **pańszczyzny**. Ich głównym ośrodkiem był **Raków** ze słynną **Akademią Rakowską**.',
        shortRecap: '**Arianie** z **Akademii Rakowskiej** odrzucali przemoc i zwalniali chłopów z pańszczyzny.'
      },
      {
        id: 'narody_w_1573',
        year: '1573 r.',
        title: 'Mieszkańcy Rzeczypospolitej według wyznań',
        lockedHint: 'Ukończ zadanie u Rektora z Pińczowa.',
        text: '**Polacy** wyznawali głównie katolicyzm (część szlachty kalwinizm), **Litwini** przeważnie katolicyzm, **Niemcy** w miastach luteranizm, **Rusini** na wschodzie prawosławie, a **Żydzi** (mówiący językiem **jidysz**) — judaizm, zajmując się handlem i rzemiosłem.',
        shortRecap: 'Różne narody (Polacy, Rusini, Niemcy, Litwini, Żydzi) współtworzyły mozaikę wyznań Rzeczypospolitej.'
      },
      {
        id: 'swiatynie_chrzescijanskie',
        year: 'XV–XIX w.',
        title: 'Kościoły katolickie, prawosławne i protestanckie',
        lockedHint: 'Spotkaj Znawcę Pięciu Świątyń w Dzielnicy Świątyń.',
        text: 'Przykładem kościoła katolickiego jest **bazylika Świętego Krzyża w Warszawie**; prawosławnego — **cerkiew w Chełmie** (główna kopuła, 4 wieżyczki i dzwonnica); a protestanckiego — drewniany **Kościół Pokoju w Świdnicy** na 7000 wiernych (od 2001 r. na liście **UNESCO**).',
        shortRecap: 'W Polsce przetrwały świątynie wielu wyznań, w tym wpisany na listę **UNESCO** Kościół Pokoju w **Świdnicy**.'
      },
      {
        id: 'synagoga_i_meczet',
        year: 'XV–XVIII w.',
        title: 'Stara Synagoga w Krakowie i meczet w Kruszynianach',
        lockedHint: 'Ukończ zadanie u Znawcy Pięciu Świątyń.',
        text: '**Stara Synagoga** na krakowskim Kazimierzu pochodzi z **XV wieku** i jest jedną z najstarszych w Polsce. Najstarszą świątynią muzułmanów w Polsce jest zaś XVIII-wieczny drewniany **meczet w Kruszynianach** na Podlasiu (bez rzeźb, mebli i obrazów).',
        shortRecap: 'Zabytki innych religii to m.in. XV-wieczna **Stara Synagoga w Krakowie** oraz **meczet w Kruszynianach**.'
      },
      {
        id: 'chanuka_i_konstytucja',
        year: 'Współcześnie',
        title: 'Konstytucja RP i święto Chanuka',
        lockedHint: 'Odwiedź Opiekunkę Dziedzictwa Wyznań.',
        text: 'Obecnie wolność wyznania gwarantuje w Polsce **Konstytucja**. Obok siebie działają m.in. **Związek Gmin Wyznaniowych Żydowskich** oraz **Muzułmański Związek Religijny**. Polscy Żydzi świętują m.in. ośmiodniową **Chanukę** (zapalanie kolejnych świec i prezenty).',
        shortRecap: 'Dzisiejsza **Konstytucja** gwarantuje wolność wyznania wszystkim wspólnotom religijnym w Polsce.'
      },
      {
        id: 'dziedzictwo_bez_stosow',
        year: 'Podsumowanie',
        title: 'Dziedzictwo „państwa bez stosów”',
        lockedHint: 'Ukończ zadanie u Opiekunki Dziedzictwa Wyznań.',
        text: 'Dzięki zasadzie tolerancji z **1573 r.** w Rzeczypospolitej nie prześladowano ludzi za wiarę tak jak na Zachodzie Europy, a z jej wielokulturowości czerpały sztuka, szkolnictwo i literatura.',
        shortRecap: 'Zasada **tolerancji religijnej** z **1573 r.** uchroniła Polskę przed wojnami religijnymi.'
      }
    ],

    arcade: {
      theme: 'swiatynie',
      subtitle: 'Dzielnica pięciu świątyń i akt tolerancji religijnej',
      cards: [
        { id: 'c1', cue: '1573 r.', answer: 'Uchwalenie aktu konfederacji warszawskiej', category: 'date' },
        { id: 'c2', cue: 'Konfederacja warszawska', answer: 'Dokument gwarantujący wolność wyznania i pokój religijny', category: 'term' },
        { id: 'c3', cue: '„Państwo bez stosów”', answer: 'Określenie Rzeczypospolitej z powodu tolerancji religijnej', category: 'term' },
        { id: 'c4', cue: 'Innowiercy', answer: 'Osoby wyznające religię inną niż dominujący katolicyzm', category: 'term' },
        { id: 'c5', cue: 'Luteranizm', answer: 'Wyznanie protestanckie popularne w miastach (Gdańsk, Toruń)', category: 'term' },
        { id: 'c6', cue: 'Kalwinizm', answer: 'Wyznanie popularne wśród szlachty (gimnazjum w Pińczowie)', category: 'term' },
        { id: 'c7', cue: 'Arianie (bracia polscy)', answer: 'Odrzucali przemoc i zwalniali chłopów z pańszczyzny', category: 'term' },
        { id: 'c8', cue: 'Akademia Rakowska', answer: 'Słynna szkoła braci polskich (arian) w Rakowie', category: 'term' },
        { id: 'c9', cue: 'Kościół Pokoju', answer: 'Drewniana świątynia ewangelicka w Świdnicy (lista UNESCO)', category: 'term' },
        { id: 'c10', cue: 'Stara Synagoga', answer: 'Zabytkowa XV-wieczna świątynia żydowska w Krakowie', category: 'term' },
        { id: 'c11', cue: 'Meczet w Kruszynianach', answer: 'Zabytkowa drewniana świątynia polskich Tatarów', category: 'term' },
        { id: 'c12', cue: 'Stare Szkoty', answer: 'Osada pod Gdańskiem, gdzie schronili się katoliccy Szkoci', category: 'term' }
      ]
    }
  });
})();
