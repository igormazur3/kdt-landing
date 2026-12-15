// Jedyny plik, który trzeba edytować. Zmiany działają od razu po wgraniu.
window.KDT = {
  // Adres webhooka (np. Make.com). Puste = formularz działa pokazowo i niczego nie wysyła.
  webhook: '',

  // ID kontenera Google Tag Managera, np. 'GTM-XXXXXXX'. Puste = brak śledzenia.
  gtm: '',

  // Link do polityki prywatności, pokazuje się pod formularzem.
  polityka: '',

  // true = na stronie widać "Projekt koncepcyjny" i "Ceny przykładowe". Zmień na false dopiero z prawdziwymi cenami.
  projekt: true,

  // false = strona bez cen, "cenę poda dealer".
  ceny: true,

  // Ceny netto w zł. TERAZ SĄ ZMYŚLONE.
  cena: {
    262: 37900,   // KDT 262
    302: 41900,   // KDT 302
    w1: 1450,     // płozy wysokiego koszenia, 6 do 9 cm
    w2: 2600,     // podwójne płozy, 8 do 12 cm
    z1: 690,      // zawężacz gumowy wewnętrzny (tylko KDT 262)
    z2: 1150,     // zawężacze gumowe z obu stron
    dysk: 1900,   // dyski tnące z podbiciem
    beb: 1650     // bębenki spiralne
  }
};
