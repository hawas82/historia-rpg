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

## Jak dodać kolejną lekcję z książki?

1. Skopiuj plik `levels/_template-level.js` pod nową nazwą, np. `levels/level-02-rozbicie-dzielnicowe.js`.
2. Uzupełnij w środku mapę tekstową, postacie, przedmioty, misje, mini-gry, wpisy do Kroniki oraz pole `music` (gotowy motyw epokowy, własny zapis nutowy lub ścieżkę do pliku audio — zob. komentarz w `levels/_template-level.js`).
3. Dodaj jedną linijkę przed `<script src="js/main.js"></script>` w `index.html`:
   ```html
   <script src="levels/level-02-rozbicie-dzielnicowe.js"></script>
   ```
