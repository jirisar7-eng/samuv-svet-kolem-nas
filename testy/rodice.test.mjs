import { test } from 'node:test';
import assert from 'node:assert/strict';
import { KATEGORIE, UCET_RODICE, vyzadujePin, muzePristup, vsechnyPolozkyRodicu } from '../src/rodice.mjs';

test('rodičovská sekce má 5 kategorií CZ+SK', () => {
  assert.equal(KATEGORIE.length, 5);
  for (const k of KATEGORIE) {
    assert.ok(k.nazev.cs && k.nazev.sk && k.polozky.length >= 2, k.id);
  }
  const ids = vsechnyPolozkyRodicu().map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('PIN jen na chráněné věci', () => {
  for (const id of ['profily-deti', 'souhlasy', 'zaloha', 'mazani-dat']) {
    assert.equal(vyzadujePin(id), true, id);
    assert.equal(muzePristup(id, false), false, id);
    assert.equal(muzePristup(id, true), true, id);
  }
  for (const id of ['pokrok-ditete', 'jazyk', 'klidny-rezim', 'verze-aplikace']) {
    assert.equal(vyzadujePin(id), false, id);
    assert.equal(muzePristup(id, false), true, id);
  }
});

test('aktualizace bez PINu', () => {
  assert.equal(vyzadujePin('instalace-aktualizace'), false);
  assert.equal(muzePristup('instalace-aktualizace', false), true);
});

test('Účet rodiče (Synthesis ID) prepared a vypnutý', () => {
  assert.equal(UCET_RODICE.stav, 'prepared');
  assert.equal(UCET_RODICE.povoleno, false);
  assert.equal(muzePristup('ucet-rodice', true), false);
  assert.equal(muzePristup('synchronizace', true), false);
  assert.throws(() => vyzadujePin('neexistuje'));
});
