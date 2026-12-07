(function () {
  'use strict';

  window.HistGame.registerLevel({
    id: 'level-05-odrodzenie-w-polsce',
    order: 5,
    title: 'Poziom 5: Odrodzenie na ziemiach polskich',
    era: 'XVI wiek (1518 – 1599 r.)',
    music: 'kazimierz',
    description:
      'Zwiedź renesansowy Wawel z kaplicą Zygmuntowską, Wieżę Zygmuntowską ze słynnym dzwonem, drukarnię Reja i Kochanowskiego oraz obserwatorium Mikołaja Kopernika we Fromborku.',
    heroSpawn: { x: 7, y: 7 },
    introSpeakerId: 'kronikarz_start',
    introDialogue: [
      'Witaj w **złotym wieku** kultury polskiej, {młody kronikarzu|młoda kronikarko}! Jesteśmy w **XVI wieku**, epoce **renesansu (odrodzenia)**.',
      'Odwiedzisz zamek na **Wawelu** przebudowany przez włoskich mistrzów, posłuchasz opowieści o **dzwonie Zygmunt**, spotkasz pisarzy **Mikołaja Reja** i **Jana Kochanowskiego** oraz zajrzysz do obserwatorium **Mikołaja Kopernika**!',
      'Zacznij od rozmowy z architektem **Bartłomiejem Berreccim** tu na dziedzińcu wawelskim!'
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
      'T.....,,.............,,........T',
      'T..RRRRR,,......H..KKKKK,,.....T',
      'T..RRRRR,,.........KKKKK,,S....T',
      'T..WWDWW,,.........CCDCC,,.....T',
      'T..=======,,,,,,,,,======......T',
      'T.A=======,,,,,,,,,======..==..T',
      'T..=======..A...T..======..==..T',
      'T..=======.........======.F....T',
      'T..A....A..T..H.....~~~~BBB~~~~T',
      'T..RRRR....O........~~~~BBB~~~~T',
      'T..WDW...A.....O....A...===..H.T',
      'T....T...........T..........T..T',
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT'
    ],

    zones: [
      { id: 'wawel_dziedziniec', name: 'Renesansowy Wawel i Kaplica Zygmuntowska', x1: 1, y1: 1, x2: 14, y2: 10 },
      { id: 'wieza_zygmuntowska', name: 'Wieża Zygmuntowska na Wawelu', x1: 15, y1: 1, x2: 30, y2: 10 },
      { id: 'drukarnia_pisarzy', name: 'Drukarnia i Salon Pisarzy Odrodzenia', x1: 1, y1: 11, x2: 15, y2: 22 },
      { id: 'obserwatorium_frombork', name: 'Obserwatorium Kopernika we Fromborku', x1: 16, y1: 11, x2: 30, y2: 22 }
    ],

    npcs: [
      {
        id: 'bartlomiej_berrecci',
        name: 'Bartłomiej Berrecci',
        role: 'Florencki rzeźbiarz i architekt (1519–1533)',
        sprite: 'mieszko',
        x: 6,
        y: 5,
        dir: 'down',
        idleDialogue: [
          'W latach **1519–1533** kierowałem budową renesansowej **kaplicy Zygmuntowskiej** przy katedrze na Wawelu!'
        ]
      },
      {
        id: 'krolowa_bona_wawel',
        name: 'Królowa Bona Sforza',
        role: 'Królowa Polski od 1518 r.',
        sprite: 'dobrawa',
        x: 10,
        y: 5,
        dir: 'down',
        idleDialogue: [
          'Przybyłam na Wawel w **1518 roku**, przywożąc modę na włoskie stroje, sztukę odrodzenia oraz warzywa zwane dziś **włoszczyzną**!'
        ]
      },
      {
        id: 'dzwonnik_wawelski',
        name: 'Mistrz Dzwonników',
        role: 'Opiekun dzwonu Zygmunt na Wieży Zygmuntowskiej',
        sprite: 'rycerz',
        x: 21,
        y: 6,
        dir: 'down',
        idleDialogue: [
          'Aby rozkołysać **dzwon Zygmunt**, potrzeba nawet **dwunastu dzwonników** — jego dźwięk niesie się na **30 kilometrów**!'
        ]
      },
      {
        id: 'krol_zygmunt_wawel',
        name: 'Król Zygmunt I Stary',
        role: 'Mecenas renesansu i fundator dzwonu (Wawel)',
        sprite: 'chrobry',
        x: 27,
        y: 6,
        dir: 'down',
        idleDialogue: [
          'Ukończ wcześniejsze zadania na Wawelu, w drukarni i we Fromborku, a opowiem Ci o dziedzictwie **Wzgórza Wawelskiego dziś**!'
        ]
      },
      {
        id: 'mikolaj_rej',
        name: 'Mikołaj Rej',
        role: 'Pierwszy pisarz piszący tylko po polsku (1505–1569)',
        sprite: 'wedrowiec',
        x: 5,
        y: 16,
        dir: 'down',
        idleDialogue: [
          '„A niechaj narodowie wżdy postronni znają, iż **Polacy nie gęsi, iż swój język mają**!”'
        ]
      },
      {
        id: 'jan_kochanowski',
        name: 'Jan Kochanowski',
        role: 'Najwybitniejszy polski poeta renesansu (1530–1584)',
        sprite: 'kronikarz',
        x: 11,
        y: 16,
        dir: 'left',
        idleDialogue: [
          'Piszę wiersze, dramaty oraz krótkie rymowane **fraszki**, jak ta: *„Jako by też rok bez wiosny mieć chcieli, / Którzy chcą, żeby młodzi nie szaleli”*.'
        ]
      },
      {
        id: 'mikolaj_kopernik',
        name: 'Mikołaj Kopernik',
        role: 'Astronom z Torunia i Fromborka (1473–1543)',
        sprite: 'otton',
        x: 22,
        y: 16,
        dir: 'down',
        idleDialogue: [
          'Przez ponad **25 lat** obserwowałem niebo we **Fromborku** nad Zalewem Wiślanym — odkryłem, że **Ziemia krąży wokół Słońca**!'
        ]
      }
    ],

    items: [
      {
        id: 'projekt_kaplicy',
        name: 'Szkic kaplicy Zygmuntowskiej',
        icon: 'scroll',
        x: 3,
        y: 8,
        requiredQuestId: 'q1_wawel_i_bona'
      },
      {
        id: 'serce_dzwonu',
        name: 'Księga odlewnika Hansa Behema',
        icon: 'book',
        x: 19,
        y: 8,
        requiredQuestId: 'q2_dzwon_zygmunt'
      },
      {
        id: 'biblia_wujka',
        name: 'Biblia Jakuba Wujka (1599 r.)',
        icon: 'relic',
        x: 8,
        y: 21,
        requiredQuestId: 'q3_pisarze_odrodzenia'
      },
      {
        id: 'fraszki_kochanowskiego',
        name: 'Zbiór fraszek i pism politycznych',
        icon: 'scroll',
        x: 13,
        y: 18,
        requiredQuestId: 'q3_pisarze_odrodzenia'
      },
      {
        id: 'dzielo_kopernika',
        name: '„O obrotach sfer niebieskich” (1543 r.)',
        icon: 'book',
        x: 23,
        y: 21,
        requiredQuestId: 'q4_kopernik_frombork'
      }
    ],

    quests: [
      {
        id: 'q1_wawel_i_bona',
        title: 'Renesansowy Wawel i królowa Bona',
        giverNpcId: 'bartlomiej_berrecci',
        summary: 'Poznaj renesans na Wawelu, zamek w Baranowie Sandomierskim, przyjazd królowej Bony (1518 r.) i znajdź szkic kaplicy.',
        prerequisites: [],
        offerDialogue: [
          'Buongiorno! Nazywam się **Bartłomiej Berrecci** — jestem florenckim architektem. Dzięki zyskom ze sprzedaży zboża synowie szlacheccy studiowali za granicą, a z Włoch przybyli budowniczowie. Dlatego **XVI wiek** nazywamy **złotym wiekiem** w dziejach Polski!',
          'W stylu renesansowym przebudowano **zamek na Wawelu** (powstały **krużganki** — wsparte na kolumnach korytarze wokół dziedzińca, a komnaty ozdobiono tkaninami z francuskiego miasta Arras, czyli **arrasami**) oraz wzniesiono w latach **1519–1533** **kaplicę Zygmuntowską**, gdzie spoczywają Zygmunt Stary, Zygmunt August i Anna Jagiellonka. Zbudowano też m.in. zamek w **Baranowie Sandomierskim**, zwany „małym Wawelem”!',
          'Porozmawiaj z **królową Boną Sforzą** na dziedzińcu i przynieś mi mój **szkic kaplicy Zygmuntowskiej**!'
        ],
        acceptChronicle: ['zloty_wiek_i_wawel'],
        steps: [
          {
            id: 'q1_talk_bona',
            type: 'talk',
            targetNpcId: 'krolowa_bona_wawel',
            description: 'Porozmawiaj z królową Boną Sforzą na dziedzińcu Wawelu',
            dialogue: [
              'Witaj na renesansowym Wawelu! Przybyłam do Polski w **1518 roku**, sprowadzając włoskich artystów i opiekując się polskimi twórcami. W komnatach pierwszego piętra towarzyszyły mi **damy dworu**, a dobre obyczaje ćwiczyli u nas **paziowie** z wielkich rodów.',
              'Rozpowszechniłam modę na włoskie stroje z drogocennych tkanin (**adamaszku, atłasu i aksamitu**), a na stołach pojawiły się nowe warzywa: **kalafior, szpinak, seler i por** — nazywane na cześć mojej ojczyzny **włoszczyzną**!'
            ],
            unlocksChronicle: ['krolowa_bona_1518']
          },
          {
            id: 'q1_collect_projekt',
            type: 'collect',
            itemId: 'projekt_kaplicy',
            description: 'Podnieś szkic kaplicy Zygmuntowskiej na zachodzie dziedzińca'
          }
        ],
        reminderDialogue: [
          'Porozmawiaj z **królową Boną** oraz podnieś **szkic kaplicy Zygmuntowskiej** po lewej stronie dziedzińca!'
        ],
        turnInDialogue: [
          'Grazie! Znasz już historię przebudowy Wawelu, arrasów, krużganków oraz zasługi królowej Bony i króla-mecenasa Zygmunta Starego. Sprawdź swoją wiedzę!'
        ],
        turnInMinigameId: 'quiz_wawel',
        rewardChronicle: ['dwor_krolewski_i_arrasy'],
        completeDialogue: [
          'Perfetto! Podejdź teraz na wschód pod **Wieżę Zygmuntowską** do **Mistrza Dzwonników** albo zejdź na południe do **Drukarni Pisarzy**!'
        ],
        afterDialogue: [
          'Kaplica Zygmuntowska uchodzi za najpiękniejszy zabytek włoskiego renesansu w Polsce.'
        ]
      },
      {
        id: 'q2_dzwon_zygmunt',
        title: 'Tajemnica dzwonu Zygmunt',
        giverNpcId: 'dzwonnik_wawelski',
        summary: 'Poznaj historię i niezwykłe rozmiary wawelskiego dzwonu Zygmunt z 1521 r. oraz zdobądź księgę Hansa Behema.',
        prerequisites: ['q1_wawel_i_bona'],
        offerDialogue: [
          'Witaj pod **Wieżą Zygmuntowską**! Oprócz dzwonów Wacław, Kardynał, Urban i Stanisław wisi tu najsłynniejszy **dzwon Zygmunt**, który zabrzmiał po raz pierwszy **13 lipca 1521 roku** z fundacji króla Zygmunta I Starego.',
          'Odlał go z brązu **Hans Behem** (często powtarza się legendę, jakoby użyto mołdawskich armat spod Obertyna — choć bitwa ta odbyła się w 1531 r., czyli 10 lat później!). Kielich dzwonu ma wysokość **241 cm** (jak jedno piętro w bloku), serce waży **365 kg** (jak jeleń), a cały dzwon z belką **12,5 tony** — tyle co dwa dorosłe słonie afrykańskie!',
          'Zimą drewno i liny nasiąkają wilgocią, więc dzwon jest cięższy o prawie pół tony! Do rozkołysania potrzeba aż **12 dzwonników**, a jego głos słychać nawet z **30 kilometrów**. Bije on tylko w wyjątkowych chwilach — stąd powiedzenie **„od wielkiego dzwonu”**. Przynieś mi z placu **księgę Hansa Behema**!'
        ],
        acceptChronicle: ['dzwon_zygmunt_1521'],
        steps: [
          {
            id: 'q2_collect_behem',
            type: 'collect',
            itemId: 'serce_dzwonu',
            description: 'Podnieś księgę odlewnika Hansa Behema na placu pod wieżą'
          }
        ],
        reminderDialogue: [
          'Pod wieżą na południowym zachodzie placu leży **księga odlewnika Hansa Behema** — przynieś ją proszę!'
        ],
        turnInDialogue: [
          'Świetnie! Scenę wciągania dzwonu na wieżę w 1521 r. namalował XIX-wieczny mistrz Jan Matejko (a w latach XX wieku początkujący dzwonnik o mało nie wyleciał przez okno na linie — dziś okna chroni siatka!). Dopasuj teraz ciekawostki o dzwonie Zygmunt!'
        ],
        turnInMinigameId: 'match_dzwon_zygmunt',
        rewardChronicle: ['dzwon_zygmunt_wymiary'],
        completeDialogue: [
          'Znakomicie! Jeśli jeszcze nie {odwiedziłeś|odwiedziłaś} **Drukarni i Salonu Pisarzy** na południowym zachodzie, zejdź tam do **Mikołaja Reja**!'
        ],
        afterDialogue: [
          'Dzwon Zygmunt ogłaszał m.in. koniec II wojny światowej, wybór Karola Wojtyły na papieża oraz wejście Polski do Unii Europejskiej.'
        ]
      },
      {
        id: 'q3_pisarze_odrodzenia',
        title: 'Twórcy języka polskiego',
        giverNpcId: 'mikolaj_rej',
        summary: 'Poznaj Mikołaja Reja, Jana Kochanowskiego, Andrzeja Frycza Modrzewskiego i Biblię Jakuba Wujka z 1599 r.',
        prerequisites: ['q1_wawel_i_bona'],
        offerDialogue: [
          'Witaj w naszej drukarni! W **XVI wieku** powstały pierwsze na ziemiach polskich **stałe drukarnie** oraz podstawy dzisiejszej **gramatyki i ortografii**. Wcześniej książki pisano głównie po łacinie, więc docierały do niewielu odbiorców.',
          'To ja, **Mikołaj Rej**, jako pierwszy pisałem wyłącznie po polsku, głosząc: **„A niechaj narodowie wżdy postronni znają, iż Polacy nie gęsi, iż swój język mają”**! Opisywałem w swoich utworach uroki spokojnego, szlacheckiego życia na wsi.',
          'Porozmawiaj tu obok z **Janem Kochanowskim** oraz zbierz dwa druki na placu: **zbiór fraszek i pism politycznych** oraz **Biblię Jakuba Wujka z 1599 roku**!'
        ],
        acceptChronicle: ['rozwoj_literatury_polskiej'],
        steps: [
          {
            id: 'q3_talk_kochanowski',
            type: 'talk',
            targetNpcId: 'jan_kochanowski',
            description: 'Porozmawiaj z poetą Janem Kochanowskim obok drukarni',
            dialogue: [
              'Witaj, {miłośniku|miłośniczko} poezji! W swoich wierszach, dramatach i krótkich **fraszkach** (np. *Na młodość*) przedstawiałem ludzkie wady i cnoty.',
              'Pamiętaj też o wybitnym pisarzu politycznym **Andrzeju Fryczu Modrzewskim**, który w łacińskim dziele **„O poprawie Rzeczypospolitej”** domagał się zmiany praw i obyczajów oraz reformy szkolnictwa. A pod koniec wieku, w **1599 roku**, ukazało się pierwsze pełne tłumaczenie Biblii na język polski autorstwa ks. jezuity **Jakuba Wujka z Wągrowca**!'
            ],
            unlocksChronicle: ['kochanowski_i_modrzewski']
          },
          {
            id: 'q3_collect_fraszki',
            type: 'collect',
            itemId: 'fraszki_kochanowskiego',
            description: 'Podnieś zbiór fraszek i pism politycznych po wschodniej stronie placu'
          },
          {
            id: 'q3_collect_biblia',
            type: 'collect',
            itemId: 'biblia_wujka',
            description: 'Podnieś Biblię Jakuba Wujka z 1599 r. na południu placu'
          }
        ],
        reminderDialogue: [
          'Porozmawiaj z **Janem Kochanowskim** oraz zbierz **zbiór fraszek** i **Biblię Jakuba Wujka**!'
        ],
        turnInDialogue: [
          'Przepiękne księgi! Przekład Biblii księdza Wujka był w Polsce najpopularniejszy aż do połowy XX wieku, do wydania Biblii Tysiąclecia. Sprawdź swoją wiedzę o pisarzach odrodzenia!'
        ],
        turnInMinigameId: 'quiz_pisarze',
        rewardChronicle: ['biblia_wujka_1599'],
        completeDialogue: [
          'Brawo! Gdy ukończysz także zadanie pod **Wieżą Zygmuntowską**, ruszaj na wschód do **Obserwatorium we Fromborku** na spotkanie z **Mikołajem Kopernikiem**!'
        ],
        afterDialogue: [
          'Wiek XVI ukształtował piękno literackiego języka polskiego dzięki stałym drukarniom oraz twórczości Reja, Kochanowskiego i Wujka.'
        ]
      },
      {
        id: 'q4_kopernik_frombork',
        title: 'Wstrzymał Słońce, ruszył Ziemię',
        giverNpcId: 'mikolaj_kopernik',
        summary: 'Poznaj odkrycie Mikołaja Kopernika (1543 r.), układ heliocentryczny i teleskop Galileusza oraz ułóż oś czasu.',
        prerequisites: ['q2_dzwon_zygmunt', 'q3_pisarze_odrodzenia'],
        lockedDialogue: [
          'Zanim spojrzymy w gwiazdy we Fromborku, ukończ zadania pod **Wieżą Zygmuntowską** oraz u **Mikołaja Reja** w drukarni!'
        ],
        offerDialogue: [
          'Witaj we **Fromborku** nad Zalewem Wiślanym! Urodziłem się w **Toruniu**, studiowałem w **Akademii Krakowskiej** oraz we Włoszech, a tu przez ponad **25 lat** badałem niebo (choć nie znano jeszcze teleskopu!).',
          'Obalając starożytny **układ geocentryczny** Ptolemeusza (od greckiego *geo* — Ziemia w centrum), udowodniłem w dziele **„O obrotach sfer niebieskich”** z **1543 roku**, że to **Ziemia i inne planety krążą wokół Słońca** (**układ heliocentryczny**, od *helios* — Słońce). Stąd mówi się, że **„wstrzymałem Słońce, ruszyłem Ziemię”**!',
          'Przejdź przez mostek nad Zalewem Wiślanym i przynieś moje dzieło **„O obrotach sfer niebieskich”**!'
        ],
        acceptChronicle: ['mikolaj_kopernik_1543'],
        steps: [
          {
            id: 'q4_collect_dzielo',
            type: 'collect',
            itemId: 'dzielo_kopernika',
            description: 'Przejdź mostkiem na południe i podnieś dzieło Kopernika z 1543 r.'
          }
        ],
        reminderDialogue: [
          'Przejdź przez drewniany mostek na południe od obserwatorium — leży tam księga **„O obrotach sfer niebieskich”**!'
        ],
        turnInDialogue: [
          'Dziękuję! Choć początkowo moja teoria spotkała się z oporem, zyskiwała coraz więcej zwolenników — m.in. włoski uczony **Galileusz** jako pierwszy użył **teleskopu**, odkrywając góry na Księżycu i plamy na Słońcu. Ustaw teraz cztery ważne daty XVI wieku na **osi czasu**!'
        ],
        turnInMinigameId: 'timeline_odrodzenie',
        rewardChronicle: ['przewrot_kopernikanski'],
        completeDialogue: [
          'Znakomicie! Wróć teraz na północ pod **Wieżę Zygmuntowską** do **Króla Zygmunta I Starego** na wielki finał!'
        ],
        afterDialogue: [
          'We fromborskiej katedrze znajduje się grób astronoma, który na zawsze zmienił nasze spojrzenie na wszechświat.'
        ]
      },
      {
        id: 'q5_egzamin_odrodzenie',
        title: 'Dziedzictwo Złotego Wieku',
        giverNpcId: 'krol_zygmunt_wawel',
        isFinal: true,
        summary: 'Odkryj współczesne atrakcje Wzgórza Wawelskiego i zdaj końcowy sprawdzian wiedzy o polskim odrodzeniu.',
        prerequisites: ['q1_wawel_i_bona', 'q2_dzwon_zygmunt', 'q3_pisarze_odrodzenia', 'q4_kopernik_frombork'],
        lockedDialogue: [
          'Cierpliwości, {młody kronikarzu|młoda kronikarko}! Najpierw odwiedź Bartłomieja Berrecciego, dzwonnika, Mikołaja Reja oraz Mikołaja Kopernika!'
        ],
        offerDialogue: [
          'Witaj przed katedrą wawelską, {młody kronikarzu|młoda kronikarko}! Rozbudowałem ten zamek na reprezentacyjną rezydencję królewską, a dziś **Wzgórze Wawelskie** to jeden z najważniejszych symboli Polski.',
          'Po przeniesieniu stolicy do Warszawy w XVII wieku i późniejszych zniszczeniach zamek odbudowano na początku XX wieku. Dziś turyści zwiedzają tam **komnaty i prywatne apartamenty, skarbiec, zbrojownię, Smoczą Jamę, krypty królewskie** oraz wieżę z dzwonem Zygmunt. Moją podobiznę widać także na banknocie **200 zł**!',
          'Czas na **finałowy egzamin** z epoki polskiego odrodzenia — powodzenia!'
        ],
        acceptChronicle: ['wzgorze_wawelskie_dzis'],
        steps: [],
        turnInMinigameId: 'exam_odrodzenie',
        completeDialogue: [
          'Brawo, {królewski kronikarzu|królewska kronikarko}! {Opanowałeś|Opanowałaś} całą lekcję o **odrodzeniu na ziemiach polskich**!'
        ]
      }
    ],

    minigames: {
      quiz_wawel: {
        type: 'quiz',
        title: 'Renesans na Wawelu',
        subtitle: 'Sprawdź, co zapamiętałeś o architekturze odrodzenia i dworze królowej Bony.',
        questions: [
          {
            question: 'Czym były arrasy oraz krużganki zdobiące przebudowany zamek na Wawelu?',
            options: [
              'Arrasy to ozdobne tkaniny (nazwa od francuskiego miasta Arras), a krużganki to korytarze na wąskich kolumnach wokół dziedzińca',
              'Arrasy to armaty obronne, a krużganki to lochy pod Smoczą Jamą',
              'Arrasy to włoskie warzywa, a krużganki to dzwony na wieży katedralnej',
              'Arrasy to księgi astronomiczne, a krużganki to sale drukarskie'
            ],
            correctIndex: 0,
            hint: 'Sprawdź pierwszy wpis Kroniki: „Złoty wiek i renesansowy Wawel”.',
            explanation: '**Arrasy** to ozdobne tkaniny z francuskiego miasta Arras, natomiast **krużganki** to wsparte na wąskich kolumnach korytarze okalające dziedziniec Wawelu.'
          },
          {
            question: 'Co rozpowszechniła w Polsce królowa Bona Sforza po przyjeździe z Włoch w 1518 roku?',
            options: [
              'Uprawę ziemniaków i kukurydzy z Ameryki',
              'Włoską sztukę i modę (adamaszek, atłas, aksamit) oraz warzywa (kalafior, szpinak, seler, por) nazwane włoszczyzną',
              'Zwyczaj budowania wyłącznie drewnianych dworków bez ganków',
              'Zakaz drukowania książek w języku polskim'
            ],
            correctIndex: 1,
            hint: 'Zajrzyj do wpisu „Królowa Bona Sforza (1518 r.)” w swojej Kronice.',
            explanation: '**Królowa Bona** sprowadziła włoskich artystów, modę na jedwabne i aksamitne stroje oraz warzywa zwane dziś **włoszczyzną**.'
          }
        ]
      },

      match_dzwon_zygmunt: {
        type: 'match',
        title: 'Liczby i tajemnice dzwonu Zygmunt',
        subtitle: 'Połącz liczby i fakty o wawelskim dzwonie z właściwym wyjaśnieniem.',
        leftTitle: 'Liczba lub pojęcie',
        rightTitle: 'Znaczenie',
        instructions: 'Kliknij kartę po lewej stronie, a następnie pasujący opis po prawej.',
        wrongHint: 'To nie ta liczba! Sprawdź w Kronice wpisy o dzwonie Zygmunt (klawisz K).',
        successMessage: 'Świetnie! Wszystkie rekordy i ciekawostki o dzwonie Zygmunt dopasowane bezbłędnie!',
        pairs: [
          { left: '13 lipca 1521 r.', right: 'Data pierwszego bicia dzwonu Zygmunt, odlanego przez Hansa Behema' },
          { left: '12,5 tony', right: 'Łączny ciężar kielicha, serca i drewnianej belki — jak dwa dorosłe słonie' },
          { left: '241 cm i 365 kg', right: 'Wysokość kielicha (jedno piętro) i waga samego serca dzwonu' },
          { left: '12 dzwonników i 30 km', right: 'Liczba osób potrzebna do rozkołysania dzwonu oraz zasięg jego głosu' },
          { left: '„Od wielkiego dzwonu”', right: 'Powiedzenie oznaczające coś niezwykle rzadkiego i uroczystego' }
        ]
      },

      quiz_pisarze: {
        type: 'quiz',
        title: 'Literatura polskiego odrodzenia',
        subtitle: 'Odpowiedz na pytania o pisarzach i drukarstwie XVI wieku.',
        questions: [
          {
            question: 'Który polski pisarz jako pierwszy tworzył wyłącznie w języku polskim i napisał: „Polacy nie gęsi, iż swój język mają”?',
            options: ['Jan Kochanowski', 'Mikołaj Rej', 'Andrzej Frycz Modrzewski', 'Jakub Wujek'],
            correctIndex: 1,
            hint: 'To ten sam pisarz, z którym rozmawiałeś jako pierwszym w drukarni!',
            explanation: '**Mikołaj Rej** jako pierwszy pisał wyłącznie po polsku, udowadniając, że język polski nadaje się do literatury równie dobrze jak łacina.'
          },
          {
            question: 'Kto napisał „O poprawie Rzeczypospolitej”, kto zasłynął z fraszek, a kto przełożył całą Biblię na język polski w 1599 r.?',
            options: [
              'Modrzewski — „O poprawie Rzeczypospolitej”; Kochanowski — fraszki; Jakub Wujek — przekład Biblii (1599 r.)',
              'Kochanowski — „O poprawie Rzeczypospolitej”; Rej — Biblia; Modrzewski — fraszki',
              'Kopernik — „O poprawie Rzeczypospolitej”; Berrecci — fraszki; Behem — Biblia',
              'Jakub Wujek — „O poprawie Rzeczypospolitej”; Modrzewski — fraszki; Kochanowski — Biblia'
            ],
            correctIndex: 0,
            hint: 'Sprawdź w Kronice wpisy „Jan Kochanowski i Andrzej Frycz Modrzewski” oraz „Biblia Jakuba Wujka (1599 r.)”.',
            explanation: '**Andrzej Frycz Modrzewski** pisał dzieła polityczne, **Jan Kochanowski** tworzył fraszki i poezję, a ks. **Jakub Wujek** przetłumaczył Biblię w **1599 roku**.'
          }
        ]
      },

      timeline_odrodzenie: {
        type: 'timeline',
        title: 'Oś czasu polskiego odrodzenia',
        subtitle: 'Ułóż cztery przełomowe wydarzenia XVI wieku od najwcześniejszego do najpóźniejszego.',
        instructions: 'Użyj przycisków ▲ i ▼, aby uporządkować daty, i kliknij „Sprawdź kolejność”.',
        wrongHint: 'Zielone karty są już na właściwym miejscu! Kolejność: przyjazd Bony → dzwon Zygmunt → dzieło Kopernika → Biblia Wujka.',
        successMessage: 'Doskonale! Znasz pełną chronologię najważniejszych dat polskiego renesansu!',
        events: [
          { id: 'ev_1518', title: 'Przybycie królowej Bony Sforzy do Polski', year: 1518, yearLabel: '1518 r.' },
          { id: 'ev_1521', title: 'Pierwsze bicie dzwonu Zygmunt na Wawelu', year: 1521, yearLabel: '1521 r.' },
          { id: 'ev_1543', title: 'Wydanie dzieła Kopernika „O obrotach sfer niebieskich”', year: 1543, yearLabel: '1543 r.' },
          { id: 'ev_1599', title: 'Wydanie pełnego tłumaczenia Biblii przez Jakuba Wujka', year: 1599, yearLabel: '1599 r.' }
        ]
      },

      exam_odrodzenie: {
        type: 'quiz',
        title: 'Sprawdzian końcowy: Odrodzenie na ziemiach polskich',
        subtitle: 'Odpowiedz na 5 pytań finałowych z całego rozdziału!',
        questions: [
          {
            question: 'Dlaczego XVI wiek nazywa się w dziejach Polski „złotym wiekiem” i co sprzyjało rozwojowi idei renesansu?',
            options: [
              'Dzięki zyskom z handlu zbożem synowie szlacheccy studiowali w Europie, a królowie (Zygmunt Stary i Bona) sprowadzali włoskich artystów',
              'Polska zamknęła granice dla podróżników i uczonych z zagranicy',
              'Zrezygnowano z budowy szkół i drukarń',
              'Przeniesiono całą akademię z Krakowa do Wiednia'
            ],
            correctIndex: 0,
            hint: 'Sprawdź wpis „Złoty wiek i renesansowy Wawel”.',
            explanation: 'Rozkwit gospodarczy, studia zagraniczne młodzieży, działalność drukarń oraz mecenat ostatnich Jagiellonów sprawiły, że XVI w. stał się **złotym wiekiem** kultury polskiej.'
          },
          {
            question: 'Kto zaprojektował kaplicę Zygmuntowską na Wawelu i który polski zamek nazywany jest „małym Wawelem”?',
            options: [
              'Hans Behem; zamek w Malborku',
              'Bartłomiej Berrecci; zamek w Baranowie Sandomierskim',
              'Jan Matejko; zamek w Gnieźnie',
              'Galileusz; zamek w Piotrkowie'
            ],
            correctIndex: 1,
            hint: 'Rozmawiałeś z tym architektem na początku poziomu — sprawdź pierwszy wpis Kroniki.',
            explanation: '**Bartłomiej Berrecci** kierował budową **kaplicy Zygmuntowskiej**, a jednym z najpiękniejszych renesansowych zabytków jest zamek w **Baranowie Sandomierskim** („mały Wawel”).'
          },
          {
            question: 'Na czym polegał przewrót kopernikański opisany w 1543 r. w dziele „O obrotach sfer niebieskich”?',
            options: [
              'Kopernik potwierdził układ geocentryczny Ptolemeusza (Ziemia w środku)',
              'Kopernik udowodnił układ heliocentryczny — Ziemia i inne planety krążą wokół Słońca',
              'Kopernik odkrył za pomocą teleskopu góry na Księżycu',
              'Kopernik uznał, że Słońce krąży wokół Księżyca'
            ],
            correctIndex: 1,
            hint: 'Sprawdź w Kronice wpis „Przewrót kopernikański”.',
            explanation: '**Mikołaj Kopernik** obalił układ geocentryczny i przedstawił **układ heliocentryczny** (od gr. *helios* — Słońce w centrum Układu Słonecznego).'
          },
          {
            question: 'Który uczony jako pierwszy użył teleskopu do obserwacji nieba, popierając teorię Kopernika?',
            options: ['Ptolemeusz', 'Galileusz', 'Hans Behem', 'Andrzej Frycz Modrzewski'],
            correctIndex: 1,
            hint: 'Sprawdź końcówkę wpisu „Przewrót kopernikański” w Kronice.',
            explanation: 'Włoski astronom, fizyk i filozof **Galileusz** jako pierwszy użył **teleskopu** i odkrył m.in. góry na Księżycu oraz plamy na Słońcu.'
          },
          {
            question: 'Jakie atrakcje czekają dziś na zwiedzających Wzgórze Wawelskie i wizerunek którego króla znajduje się na banknocie 200 zł?',
            options: [
              'Komnaty królewskie, skarbiec, zbrojownia, Smocza Jama, krypty i wieża z dzwonem Zygmunt; na banknocie 200 zł jest Zygmunt I Stary',
              'Wyłącznie mury obronne z XII w.; na banknocie 200 zł jest Mikołaj Rej',
              'Tylko kopalnia soli; na banknocie 200 zł jest Bartłomiej Berrecci',
              'Wzgórze Wawelskie jest dziś zamknięte dla turystów'
            ],
            correctIndex: 0,
            hint: 'Sprawdź ostatni wpis Kroniki: „Wzgórze wawelskie dziś”.',
            explanation: 'Na Wawelu turyści oglądają m.in. komnaty, skarbiec, zbrojownię, Smoczą Jamę, krypty i dzwon Zygmunt, a na banknocie **200 zł** widnieje portret **Zygmunta I Starego**.'
          }
        ]
      }
    },

    chronicle: [
      {
        id: 'zloty_wiek_i_wawel',
        year: 'XVI w.',
        title: 'Złoty wiek i renesansowy Wawel',
        lockedHint: 'Porozmawiaj z architektem Bartłomiejem Berreccim na Wawelu.',
        text: 'Rozkwit gospodarki i kultury sprawił, że **XVI wiek** nazywa się **złotym wiekiem** Polski. Przebudowano **zamek na Wawelu** (powstały **krużganki** i **kaplica Zygmuntowska** z lat **1519–1533** wzniesiona przez **Bartłomieja Berrecciego**), a pięknym przykładem renesansu jest też zamek w **Baranowie Sandomierskim** („mały Wawel”).',
        shortRecap: '**XVI w.** to „złoty wiek” Polski — Berrecci wzniósł **kaplicę Zygmuntowską**, a Wawel zyskał **krużganki**.'
      },
      {
        id: 'krolowa_bona_1518',
        year: '1518 r.',
        title: 'Królowa Bona Sforza i włoszczyzna',
        lockedHint: 'Porozmawiaj z królową Boną Sforzą na dziedzińcu Wawelu.',
        text: 'Pochodząca z Włoch **królowa Bona Sforza** przybyła do Polski w **1518 roku**. Sprowadzała włoskich artystów, upowszechniła modę na stroje z adamaszku, atłasu i aksamitu oraz nieznane wcześniej warzywa (kalafior, szpinak, seler, por) — nazwane od jej ojczyzny **włoszczyzną**.',
        shortRecap: 'Od **1518 r.** **królowa Bona** upowszechniała włoską sztukę, modę i warzywa zwane **włoszczyzną**.'
      },
      {
        id: 'dwor_krolewski_i_arrasy',
        year: 'XVI w.',
        title: 'Dwór wawelski i arrasy',
        lockedHint: 'Ukończ pierwsze zadanie u Bartłomieja Berrecciego.',
        text: 'Komnaty zamku na Wawelu zdobiły cenne **arrasy** (tkaniny nazwane od francuskiego miasta Arras). Na dworze **Zygmunta I Starego** (miłośnika muzyki i mecenasa sztuki) oraz **Bony** przebywały **damy dworu** oraz **paziowie** uczący się dobrych obyczajów.',
        shortRecap: 'Wawelskie komnaty zdobiły **arrasy**, a na dworze wychowywali się **paziowie** i przebywały **damy dworu**.'
      },
      {
        id: 'dzwon_zygmunt_1521',
        year: '13 VII 1521',
        title: 'Dzwon Zygmunt i legenda o armatach',
        lockedHint: 'Spotkaj Mistrza Dzwonników pod Wieżą Zygmuntowską.',
        text: '**Dzwon Zygmunt**, ufundowany przez **Zygmunta I Starego** i odlany z brązu przez **Hansa Behema**, zabrzmiał po raz pierwszy **13 lipca 1521 roku**. Bije tylko w najważniejsze święta i rocznice (stąd **„od wielkiego dzwonu”**). Legenda mówi o armatach spod Obertyna, choć ta bitwa odbyła się 10 lat później (**1531 r.**).',
        shortRecap: '**13 lipca 1521 r.** zabrzmiał słynny **dzwon Zygmunt**, dzieło ludwisarza **Hansa Behema**.'
      },
      {
        id: 'dzwon_zygmunt_wymiary',
        year: '1521 r.',
        title: 'Rozmiary dzwonu i praca dzwonników',
        lockedHint: 'Ukończ zadanie u Mistrza Dzwonników pod wieżą.',
        text: 'Kielich dzwonu Zygmunt ma wysokość **241 cm** (jedno piętro), jego serce waży **365 kg**, a z belką cały dzwon waży **12,5 tony** (jak dwa słonie afrykańskie). Do jego rozkołysania potrzeba **12 dzwonników**, a głos niesie się do **30 km**. Na wieży wiszą też 4 inne dzwony (Wacław, Kardynał, Urban, Stanisław).',
        shortRecap: 'Dzwon waży **12,5 tony**, ma **241 cm** wysokości, wymaga **12 dzwonników** i słychać go do **30 km**.'
      },
      {
        id: 'rozwoj_literatury_polskiej',
        year: 'XVI w.',
        title: 'Mikołaj Rej i rozwój drukarstwa',
        lockedHint: 'Odwiedź Mikołaja Reja w drukarni na południowym zachodzie.',
        text: 'W XVI wieku powstały na ziemiach polskich pierwsze **stałe drukarnie** oraz podstawy gramatyki i ortografii. **Mikołaj Rej** jako pierwszy tworzył wyłącznie w języku polskim, głosząc słynne zdanie: *„Polacy nie gęsi, iż swój język mają”*.',
        shortRecap: '**Mikołaj Rej** jako pierwszy pisał wyłącznie po polsku, wspierając narodziny literatury ojczystej.'
      },
      {
        id: 'kochanowski_i_modrzewski',
        year: 'XVI w.',
        title: 'Jan Kochanowski i Andrzej Frycz Modrzewski',
        lockedHint: 'Porozmawiaj z poetą Janem Kochanowskim obok drukarni.',
        text: '**Jan Kochanowski** to najwybitniejszy poeta polskiego renesansu — pisał wiersze, dramaty i **fraszki** (np. *Na młodość*). Rozwijało się też pisarstwo polityczne: **Andrzej Frycz Modrzewski** w łacińskim dziele **„O poprawie Rzeczypospolitej”** wzywał do reform prawa, obyczajów i szkół.',
        shortRecap: '**Jan Kochanowski** zasłynął z fraszek i poezji, a **Andrzej Frycz Modrzewski** — z dzieła *O poprawie Rzeczypospolitej*.'
      },
      {
        id: 'biblia_wujka_1599',
        year: '1599 r.',
        title: 'Biblia Jakuba Wujka',
        lockedHint: 'Ukończ zadanie u Mikołaja Reja.',
        text: 'W **1599 roku** ukazało się pierwsze pełne tłumaczenie Biblii na język polski, dokonane przez księdza jezuitę **Jakuba Wujka z Wągrowca**. Przekład ten był najpopularniejszy w Polsce aż do połowy XX wieku (do wydania Biblii Tysiąclecia).',
        shortRecap: 'W **1599 r.** ks. **Jakub Wujek** wydał pierwsze pełne tłumaczenie Biblii na język polski.'
      },
      {
        id: 'mikolaj_kopernik_1543',
        year: '1473–1543',
        title: 'Mikołaj Kopernik i jego dzieło',
        lockedHint: 'Spotkaj Mikołaja Kopernika we Fromborku.',
        text: '**Mikołaj Kopernik** (urodzony w Toruniu) ukończył **Akademię Krakowską** i studiował we Włoszech. Przez ponad **25 lat** prowadził obserwacje we **Fromborku** (gdzie spoczywa w katedrze). Tuż przed śmiercią w **1543 roku** opublikował dzieło **„O obrotach sfer niebieskich”**.',
        shortRecap: '**Mikołaj Kopernik** badał niebo we **Fromborku** i w **1543 r.** wydał *O obrotach sfer niebieskich*.'
      },
      {
        id: 'przewrot_kopernikanski',
        year: 'od 1543 r.',
        title: 'Przewrót kopernikański i Galileusz',
        lockedHint: 'Ukończ zadanie u Mikołaja Kopernika.',
        text: 'Kopernik obalił starożytny **układ geocentryczny** Ptolemeusza (od gr. *geo* — Ziemia w środku) i ogłosił **układ heliocentryczny** (*helios* — Słońce w centrum, wokół którego krążą planety). Jego koncepcję wsparł Włoch **Galileusz**, który jako pierwszy użył **teleskopu** i odkrył góry na Księżycu oraz plamy na Słońcu.',
        shortRecap: '**Układ heliocentryczny** Kopernika obalił teorię geocentryczną, a odkrycia wsparł **teleskop Galileusza**.'
      },
      {
        id: 'wzgorze_wawelskie_dzis',
        year: 'Współcześnie',
        title: 'Wzgórze wawelskie dziś',
        lockedHint: 'Wróć do króla Zygmunta I Starego na finał lekcji.',
        text: 'Po zniszczeniach z przeszłości zamek wawelski odbudowano na początku XX wieku. Dziś miliony turystów zwiedzają **komnaty i apartamenty królewskie, skarbiec, zbrojownię, Smoczą Jamę, krypty** oraz wieżę z **dzwonem Zygmunt**. Portret **Zygmunta I Starego** widnieje na banknocie **200 zł**.',
        shortRecap: 'Wawel mieści dziś muzea, krypty i dzwon Zygmunt, a **Zygmunta I Starego** upamiętnia banknot **200 zł**.'
      }
    ],

    arcade: {
      theme: 'wawel',
      subtitle: 'Renesansowy Wawel, dzwon Zygmunt i gwiazdy Kopernika',
      cards: [
        { id: 'c1', cue: '1518 r.', answer: 'Przybycie królowej Bony Sforzy na Wawel', category: 'date' },
        { id: 'c2', cue: '13 VII 1521 r.', answer: 'Pierwsze bicie słynnego dzwonu Zygmunt na Wawelu', category: 'date' },
        { id: 'c3', cue: '1543 r.', answer: 'Wydanie dzieła Kopernika „O obrotach sfer niebieskich”', category: 'date' },
        { id: 'c4', cue: '1599 r.', answer: 'Wydanie pełnej Biblii po polsku przez ks. Jakuba Wujka', category: 'date' },
        { id: 'c5', cue: 'Bartłomiej Berrecci', answer: 'Włoski architekt, twórca kaplicy Zygmuntowskiej', category: 'person' },
        { id: 'c6', cue: 'Hans Behem', answer: 'Ludwisarz, który odlał 12,5-tonowy dzwon Zygmunt', category: 'person' },
        { id: 'c7', cue: 'Królowa Bona Sforza', answer: 'Propagowała renesans, sztukę włoską i włoszczyznę', category: 'person' },
        { id: 'c8', cue: 'Mikołaj Rej', answer: 'Pierwszy pisarz tworzący wyłącznie w języku polskim', category: 'person' },
        { id: 'c9', cue: 'Jan Kochanowski', answer: 'Wybitny poeta renesansu, autor fraszek i pieśni', category: 'person' },
        { id: 'c10', cue: 'A. Frycz Modrzewski', answer: 'Autor dzieła „O poprawie Rzeczypospolitej”', category: 'person' },
        { id: 'c11', cue: 'Mikołaj Kopernik', answer: 'Astronom z Fromborka, twórca teorii heliocentrycznej', category: 'person' },
        { id: 'c12', cue: 'Układ heliocentryczny', answer: 'Teoria, że Ziemia i planety krążą wokół Słońca', category: 'term' }
      ]
    }
  });
})();
