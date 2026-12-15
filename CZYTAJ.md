# Landing KDT

Gotowa strona statyczna. Wgraj całą zawartość tego folderu do katalogu głównego domeny.

## Wgranie
- **Cloudflare Pages:** Workers & Pages, Create, Pages, Upload assets. Przeciągnij folder, potem dodaj domenę w zakładce Custom domains.
- **Zwykły hosting (FTP):** wgraj pliki do `public_html`. Plik `_headers` działa tylko na Cloudflare, gdzie indziej można go pominąć.

## Przed startem reklam
Wszystko ustawiasz w `ustawienia.js`:
1. `webhook`: adres z Make (moduł Webhooks, Custom webhook). Scenariusz musi przekazać zapytanie wybranemu dealerowi (pola `dealer`, `dealer_telefon`), bo strona obiecuje klientowi, że to on oddzwoni. Wyślij jedno zapytanie testowe i sprawdź, czy doszło.
2. `cena`: prawdziwe ceny netto. Obecne są zmyślone. Bez cen: `ceny: false`.
3. `projekt: false`: znikają dopiski o projekcie koncepcyjnym i cenach przykładowych.
4. `gtm`: ID kontenera. Zgody startują jako odrzucone (Consent Mode v2), więc w GTM musi być baner zgód.
5. `polityka`: link do polityki prywatności. Formularz zbiera imię i telefon.

W `index.html`:
- usuń linię `robots ... noindex`, jeśli strona ma być w Google,
- w `og:image` wpisz pełny adres z domeną.

## Co trafia do webhooka
model, dodatki, cena_netto, imie, telefon, pora, kod, dealer, dealer_adres, dealer_telefon, utm_*, gclid, gbraid, wbraid, fbclid, fbp, fbc, wejscie, referrer, event_id, czas

## Zdarzenia w dataLayer
- `generate_lead`: po udanej wysyłce, z `event_id` (ten sam idzie do webhooka, do deduplikacji z CAPI). `value` pojawia się dopiero przy `projekt: false`.
- `kdt_konfiguracja`: zmiana modelu lub wyposażenia
- `kdt_dealer`: wpisany poprawny kod pocztowy
- `kdt_telefon`: kliknięcie numeru

Lista dealerów pochodzi ze strony samasz.pl (grudzień 2026), kody pocztowe z GeoNames (CC BY 4.0).
