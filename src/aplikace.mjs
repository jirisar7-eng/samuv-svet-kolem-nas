// Stav a logika alfy: výběr světa, jedna otázka najednou, max. 3 možnosti,
// bez časových limitů, pokrok jen lokálně (serializovatelný stav).
import { META, SVETY, najdiSvet } from './obsah.mjs';

export function novyStav(jazyk = 'cs') {
  if (!META.jazyky.includes(jazyk)) throw new Error(`Nepodporovaný jazyk: ${jazyk}`);
  return {
    verze: META.verze,
    jazyk,
    svetId: null,
    indexPolozky: 0,
    odpovedi: {}, // polozkaId -> { zvolenaId, spravne }
    dokonceneSvety: [],
    casovyLimit: null,
  };
}

export function vyberSvet(stav, svetId) {
  const svet = najdiSvet(svetId);
  if (!svet) throw new Error(`Neznámý svět: ${svetId}`);
  return { ...stav, svetId, indexPolozky: 0 };
}

export function aktualniPolozka(stav) {
  if (!stav.svetId) return null;
  const svet = najdiSvet(stav.svetId);
  return svet.polozky[stav.indexPolozky] ?? null;
}

export function odpovez(stav, moznostId) {
  const polozka = aktualniPolozka(stav);
  if (!polozka) throw new Error('Není vybraná žádná položka.');
  if (polozka.moznosti.length > META.maxMoznosti) throw new Error('Položka má více než 3 možnosti.');
  if (!polozka.moznosti.some((m) => m.id === moznostId)) throw new Error(`Neznámá možnost: ${moznostId}`);
  const spravne = moznostId === polozka.spravnaId;
  const odpovedi = { ...stav.odpovedi, [polozka.id]: { zvolenaId: moznostId, spravne } };
  const svet = najdiSvet(stav.svetId);
  const dalsiIndex = stav.indexPolozky + 1;
  const hotovo = dalsiIndex >= svet.polozky.length;
  const dokonceneSvety = hotovo && !stav.dokonceneSvety.includes(svet.id)
    ? [...stav.dokonceneSvety, svet.id]
    : stav.dokonceneSvety;
  return {
    stav: { ...stav, odpovedi, indexPolozky: hotovo ? svet.polozky.length : dalsiIndex, dokonceneSvety },
    spravne,
    vysvetleni: polozka.vysvetleni[stav.jazyk],
    hotovo,
  };
}

export function pokrok(stav) {
  const celkem = SVETY.reduce((n, s) => n + s.polozky.length, 0);
  const zodpovezeno = Object.keys(stav.odpovedi).length;
  const spravne = Object.values(stav.odpovedi).filter((o) => o.spravne).length;
  return { celkem, zodpovezeno, spravne, dokonceneSvety: [...stav.dokonceneSvety] };
}

// Lokální uložení: jen JSON stav, nic se neposílá na server.
export function serializuj(stav) {
  return JSON.stringify(stav);
}
export function deserializuj(json) {
  const stav = JSON.parse(json);
  if (stav.verze !== META.verze) throw new Error('Neznámá verze uloženého stavu.');
  if (stav.svetId && !najdiSvet(stav.svetId)) throw new Error('Uložený stav odkazuje na neznámý svět.');
  return { ...novyStav(stav.jazyk ?? 'cs'), ...stav, casovyLimit: null };
}
