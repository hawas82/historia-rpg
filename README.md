# Kroniki Polski — Historyczne RPG 2D

Statyczna gra edukacyjna 2D RPG w stylu pixel-art do nauki historii Polski (klasy 4–6 szkoły podstawowej). Działa od razu po otwarciu pliku `index.html` w przeglądarce (bez serwera, bez instalacji) oraz na hostingu statycznym takim jak GitHub Pages.

## Jak uruchomić grę?

1. Otwórz folder `historia-rpg/`.
2. Kliknij dwukrotnie plik `index.html`, aby uruchomić grę w przeglądarce (Chrome, Firefox, Edge, Safari).

## Sterowanie

- **Komputer:**
  - `WASD` lub strzałki (albo kliknięcie na planszy) — poruszanie bohaterem
  - `Spacja`, `Enter` lub `E` — rozmowa z postaciami, podnoszenie przedmiotów, interakcja z otoczeniem (drzewa, głazy, krzewy, kwiaty, ogniska) i przechodzenie dialogów
  - `K` — otwarcie / zamknięcie **Kroniki wiedzy** (dostępnej także w trakcie quizów i mini-gier!)
  - `M` — otwarcie / zamknięcie **Dziennika misji**
  - `N` — włączenie / wyciszenie muzyki w tle (dostępne także przyciskiem 🎵 w menu i w grze)
  - `L` — włączenie / wyłączenie czytania dialogów (przycisk 🗣️)
  - `R` — ponowne odsłuchanie / zatrzymanie aktualnej kwestii w oknie rozmowy
  - `Esc` — zamknięcie bieżącego okna
- **Telefon / tablet:**
  - Ekranowy pad kierunkowy (po lewej) i przycisk akcji (po prawej) lub dotknięcie miejsca na mapie.

## Zawartość Poziomu 1: „Chrzest Polski i pierwsi królowie” (966–1025)

1. **Decyzja księcia** (Mieszko I i Dobrawa) — przyczyny i data chrztu Polski (**966 r.**) + quiz.
2. **Przygotowania na wyspie** (Biskup Jordan) — poszukiwanie księgi i krzyża + skutki chrztu.
3. **Śladami św. Wojciecha** (Kronikarz Radzim) — wyprawa z **997 r.** + mini-gra *Łączenie par*.
4. **Wielki zjazd w Gnieźnie** (Cesarz Otton III) — zjazd w **1000 r.** + mini-gra *Oś czasu* (`966 → 997 → 1000 → 1025`).
5. **Korona pierwszego króla** (Bolesław Chrobry) — koronacja w **1025 r.** i finałowy sprawdzian wiedzy (1–3 gwiazdki).

## Zawartość Poziomu 2: „Demokracja szlachecka” (XV–XVI w.)

1. **Szabla i herb Nałęcz** (Bartosz z Zagrody) — pochodzenie szlachty, 6–10% społeczeństwa, zwrot „jaśnie panie” + quiz.
2. **Od magnata do gołoty** (Maciej Gołota) — zróżnicowanie majątkowe szlachty (magnateria, szlachta średnia, zagrodowa, gołota) + mini-gra *Łączenie par*.
3. **Głos sejmiku ziemskiego** (Starosta na Sejmiku) — sejmiki ziemskie, instrukcje poselskie i królewszczyzny + quiz.
4. **Trzy stany i obrońcy kraju** (Biskup — Senator i Hetman) — sejm walny (**1493 r.**), jednomyślność, pospolite ruszenie i urzędnicy (*hetman, kanclerz, podskarbi*) + mini-gra *Łączenie par*.
5. **Nic nowego bez naszej zgody!** (Król Aleksander Jagiellończyk) — konstytucja **Nihil novi** (**1505 r.**), współczesny Sejm, Senat i Zgromadzenie Narodowe + egzamin finałowy.

## Zawartość Poziomu 3: „W folwarku szlacheckim” (1466 – XVII w.)

1. **Od dworu do lamusa** (Pan Jan z Folwarku i Pani Anna) — powstanie folwarków (60–80 ha), dwór z gankiem i alkierzami, lamus i las + quiz.
2. **Praca na folwarku** (Gospodarz Kuba) — pańszczyzna, pola żyta i pszenicy, stodoła, spichlerz, młyn + mini-gra *Łączenie par*.
3. **Wisłą do Gdańska** (Szyper ze Szkuty) — odzyskanie Pomorza Gdańskiego (**1466 r.**), spław rzeczny na szkutach, porty rzeczne i „spichlerz Europy” + quiz.
4. **Żuraw gdański i statuty z 1496 roku** (Kupiec Gdański i Poseł Jana Olbrachta) — eksport i import w Gdańsku, **statuty piotrkowskie (1496 r.)**, wyprawa **1497 r.** + mini-gra *Oś czasu* (`1466 → 1493 → 1496 → 1505`).
5. **Sprawdzian gospodarza Rzeczypospolitej** (Pan Jan z Folwarku) — współczesne dworki-muzea (Nowogródek Adama Mickiewicza) + egzamin finałowy.

## Jak dodać kolejną lekcję z książki?

1. Skopiuj plik `levels/_template-level.js` pod nową nazwą, np. `levels/level-04-szablon.js`.
2. Uzupełnij w środku mapę tekstową, postacie, przedmioty, misje, mini-gry, wpisy do Kroniki oraz pole `music` (gotowy motyw epokowy, własny zapis nutowy lub ścieżkę do pliku audio — zob. komentarz w `levels/_template-level.js`).
3. Dodaj jedną linijkę przed `<script src="js/main.js"></script>` w `index.html`:
   ```html
   <script src="levels/level-04-szablon.js"></script>
   ```
