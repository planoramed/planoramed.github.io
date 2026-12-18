# PlanoraMed — strona projektu

Statyczna strona (HTML, CSS, JS, bez budowania i bez zależności) w wersji polskiej i angielskiej.

## Publikacja na GitHub Pages
1. Wrzuć zawartość tego katalogu do głównego katalogu repozytorium (razem z `.github/`).
2. W repozytorium: Settings → Pages → Source: **GitHub Actions**.
3. Każdy push na `main` publikuje stronę (`.github/workflows/pages.yml`).

## Edycja
- Teksty polskie są w `index.html`, angielskie w `app.js` (obiekt `EN`, te same klucze `data-i18n`).
- Adres e-mail do przycisków kontaktu: stała `CONTACT_EMAIL` na początku `app.js`.
- Zrzuty ekranów w `assets/img/` pochodzą z aplikacji z danymi przykładowymi.
- Podgląd lokalny: dowolny serwer statyczny w tym katalogu (np. `npx serve`), nie otwieraj pliku bezpośrednio z dysku, bo przeglądarka zablokuje czcionki.
