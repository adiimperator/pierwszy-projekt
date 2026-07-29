# Lista zadań

Prosta aplikacja webowa do zarządzania codziennymi zadaniami. Działa w
przeglądarce i nie wymaga instalowania dodatkowych pakietów ani korzystania z
zewnętrznego serwera.

## Funkcje

- dodawanie nowych zadań,
- oznaczanie zadań jako wykonane lub niewykonane,
- usuwanie pojedynczych zadań,
- usuwanie wszystkich wykonanych zadań,
- wyświetlanie liczby zadań pozostałych do wykonania,
- automatyczne zapisywanie listy w pamięci przeglądarki (`localStorage`),
- responsywny interfejs dostosowany do komputerów i urządzeń mobilnych,
- obsługa nawigacji klawiaturą i podstawowych funkcji dostępności.

## Technologie

- HTML5 — struktura aplikacji,
- CSS3 — wygląd i responsywny układ,
- JavaScript — obsługa zadań i zapisywanie danych w `localStorage`.

Projekt nie korzysta z frameworków ani zewnętrznych zależności.

## Uruchomienie

### Bezpośrednio w przeglądarce

Otwórz plik `index.html` w wybranej przeglądarce.

### Za pomocą lokalnego serwera

W PowerShellu przejdź do katalogu projektu:

```powershell
cd ścieżka\do\pierwszy-projekt
```

Uruchom serwer:

```powershell
python -m http.server 8000
```

Następnie otwórz w przeglądarce adres:

```text
http://localhost:8000
```

Serwer można zatrzymać skrótem `Ctrl+C`.

## Struktura plików

```text
pierwszy-projekt/
├── index.html   # struktura interfejsu
├── styles.css   # wygląd i responsywność
├── script.js    # logika aplikacji i zapis danych
└── README.md    # dokumentacja projektu
```
