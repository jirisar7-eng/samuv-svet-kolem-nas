# Samův svět kolem nás (SK: Samov svet okolo nás)

Alfa kostra **0.1.0** schválená Jiřím 18. 12. 2026, zdroj v tomto repu; žádný deploy ani publikování.
Příroda, zvířata, roční období, počasí a třídění pro děti 2–8 let
(nejmenší s dospělým). Návrh: `../projekty-se-samem-navrhy/02-SAMUV-SVET-KOLEM-NAS.md`
a společné základy `00-SPOLECNE-ZAKLADY.md`.

## Obsah alfy
- 3 světy × 4 položky CZ+SK, vlastní obsah, **odborně neověřeno**:
  Zvířata a zvuky · Roční období a počasí · Třídění a zahrada.
- Jedna otázka najednou, max. 3 možnosti, bez časových limitů, pokrok jen lokálně.
- Rodičovská sekce podle jednotného základu: 5 kategorií, PIN jen na chráněné
  věci (profily, souhlasy, záloha, mazání), aktualizace bez PINu,
  Účet rodiče (Synthesis ID) prepared a vypnutý.
- `control-registrace.json`: prepared, hidden (skrytá karta), všechny přepínače off.

## Struktura
- `src/obsah.mjs` — světy a položky CZ+SK
- `src/aplikace.mjs` — stav, výběr světa, odpověď, lokální pokrok
- `src/rodice.mjs` — rodičovská sekce a PIN brány
- `nahled.html` — mobilní náhled 390 px (domov, světy, otázka, rodiče)
- `testy/*.test.mjs` — obsah, logika, PIN brány, žádná adresa/tajemství v datech
- `screenshoty/` — screenshot náhledu

## Testy
```bash
npm test
```

## Brány
Nic se nepushuje, nenasazuje ani nepublikuje bez schválení konkrétní verze
Jiřím. Před vydáním: odborná revize obsahu, obrázkové karty ve stylu Sama,
test na zařízení, repo a skrytá karta v rozcestníku přes Control.
