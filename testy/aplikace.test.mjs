import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SVETY } from '../src/obsah.mjs';
import { novyStav, vyberSvet, aktualniPolozka, odpovez, pokrok, serializuj, deserializuj } from '../src/aplikace.mjs';

test('nový stav bez časového limitu', () => {
  const s = novyStav();
  assert.equal(s.casovyLimit, null);
  assert.equal(aktualniPolozka(s), null);
  assert.throws(() => novyStav('en'));
});

test('výběr světa a neznámý svět', () => {
  const s = vyberSvet(novyStav('sk'), SVETY[0].id);
  assert.equal(aktualniPolozka(s).id, SVETY[0].polozky[0].id);
  assert.throws(() => vyberSvet(novyStav(), 'neexistuje'));
});

test('správná i špatná odpověď, vysvětlení v jazyce stavu', () => {
  let s = vyberSvet(novyStav('sk'), SVETY[0].id);
  const p1 = aktualniPolozka(s);
  const r1 = odpovez(s, p1.spravnaId);
  assert.equal(r1.spravne, true);
  assert.equal(r1.vysvetleni, p1.vysvetleni.sk);
  s = r1.stav;
  const p2 = aktualniPolozka(s);
  const spatna = p2.moznosti.find((m) => m.id !== p2.spravnaId);
  const r2 = odpovez(s, spatna.id);
  assert.equal(r2.spravne, false);
  assert.throws(() => odpovez(r2.stav, 'neznama-moznost'));
});

test('dokončení světa a pokrok lokálně', () => {
  let s = vyberSvet(novyStav(), SVETY[1].id);
  let hotovo = false;
  while (!hotovo) {
    const r = odpovez(s, aktualniPolozka(s).spravnaId);
    s = r.stav; hotovo = r.hotovo;
  }
  assert.equal(aktualniPolozka(s), null);
  const pr = pokrok(s);
  assert.equal(pr.zodpovezeno, SVETY[1].polozky.length);
  assert.equal(pr.spravne, SVETY[1].polozky.length);
  assert.deepEqual(pr.dokonceneSvety, [SVETY[1].id]);
});

test('serializace a obnova lokálního stavu', () => {
  let s = vyberSvet(novyStav(), SVETY[2].id);
  s = odpovez(s, aktualniPolozka(s).spravnaId).stav;
  const obnoveny = deserializuj(serializuj(s));
  assert.deepEqual(obnoveny.odpovedi, s.odpovedi);
  assert.equal(obnoveny.casovyLimit, null);
  assert.throws(() => deserializuj('{"verze":"9.9.9"}'));
});
