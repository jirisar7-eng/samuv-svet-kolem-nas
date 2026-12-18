// Rodičovská sekce podle jednotného základu projektů se Samem:
// 5 kategorií, stejná struktura a ovládání, PIN jen na chráněné věci,
// instalace aktualizací bez PINu, Účet rodiče (Synthesis ID) prepared/vypnutý.
export const UCET_RODICE = {
  id: 'ucet-rodice',
  nazev: { cs: 'Účet rodiče (Synthesis ID)', sk: 'Účet rodiča (Synthesis ID)' },
  stav: 'prepared',
  povoleno: false,
  popis: {
    cs: 'Jeden účet pro všechny projekty se Samem. Zatím není aktivní; aplikace funguje lokálně bez přihlášení.',
    sk: 'Jeden účet pre všetky projekty so Samom. Zatiaľ nie je aktívny; aplikácia funguje lokálne bez prihlásenia.',
  },
};

const p = (id, cs, sk, vyzadujePin, stav = 'aktivni') => ({
  id, nazev: { cs, sk }, vyzadujePin, stav,
});

export const KATEGORIE = [
  {
    id: 'prehled',
    nazev: { cs: 'Přehled a pokrok', sk: 'Prehľad a pokrok' },
    polozky: [
      p('pokrok-ditete', 'Pokrok a sbírka objevů', 'Pokrok a zbierka objavov', false),
      p('doporuceni', 'Co zkusit dál', 'Čo skúsiť ďalej', false),
    ],
  },
  {
    id: 'ucet',
    nazev: { cs: 'Účet rodiče', sk: 'Účet rodiča' },
    polozky: [
      p('ucet-rodice', 'Účet rodiče (Synthesis ID)', 'Účet rodiča (Synthesis ID)', false, 'prepared'),
      p('profily-deti', 'Dětské profily', 'Detské profily', true),
      p('synchronizace', 'Synchronizace mezi zařízeními', 'Synchronizácia medzi zariadeniami', true, 'prepared'),
    ],
  },
  {
    id: 'nastaveni',
    nazev: { cs: 'Nastavení a přístupnost', sk: 'Nastavenia a prístupnosť' },
    polozky: [
      p('jazyk', 'Jazyk (čeština / slovenština)', 'Jazyk (čeština / slovenčina)', false),
      p('klidny-rezim', 'Klidný režim', 'Pokojný režim', false),
      p('velikost-textu', 'Velikost textu', 'Veľkosť textu', false),
    ],
  },
  {
    id: 'aktualizace',
    nazev: { cs: 'Aktualizace a verze', sk: 'Aktualizácie a verzia' },
    polozky: [
      p('instalace-aktualizace', 'Instalace aktualizace', 'Inštalácia aktualizácie', false),
      p('verze-aplikace', 'Verze aplikace', 'Verzia aplikácie', false),
      p('zdroje-obsahu', 'Zdroje a revize obsahu', 'Zdroje a revízia obsahu', false),
    ],
  },
  {
    id: 'soukromi',
    nazev: { cs: 'Soukromí, souhlasy a data', sk: 'Súkromie, súhlasy a dáta' },
    polozky: [
      p('souhlasy', 'Souhlasy se zpracováním údajů', 'Súhlasy so spracovaním údajov', true),
      p('zaloha', 'Záloha a obnova', 'Záloha a obnova', true),
      p('mazani-dat', 'Výmaz dat', 'Výmaz dát', true),
    ],
  },
];

export function vsechnyPolozkyRodicu() {
  return KATEGORIE.flatMap((k) => k.polozky.map((pol) => ({ kategorieId: k.id, ...pol })));
}
export function najdiPolozku(id) {
  return vsechnyPolozkyRodicu().find((pol) => pol.id === id) ?? null;
}
export function vyzadujePin(id) {
  const pol = najdiPolozku(id);
  if (!pol) throw new Error(`Neznámá položka rodičovské sekce: ${id}`);
  return pol.vyzadujePin;
}
// Přístup: běžné věci bez PINu, chráněné až po ověření PINu,
// prepared položky (Účet rodiče, synchronizace) zatím nedostupné.
export function muzePristup(id, pinOveren = false) {
  const pol = najdiPolozku(id);
  if (!pol) throw new Error(`Neznámá položka rodičovské sekce: ${id}`);
  if (pol.stav === 'prepared') return false;
  return !pol.vyzadujePin || pinOveren === true;
}
