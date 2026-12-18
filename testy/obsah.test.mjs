import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { META, SVETY, vsechnyPolozky } from '../src/obsah.mjs';

test('verze a označení odborně neověřeno', () => {
  assert.equal(META.verze, '0.1.0');
  assert.equal(META.odborneOvereno, false);
  assert.ok(META.upozorneni.cs && META.upozorneni.sk);
  assert.equal(META.casovyLimit, null);
});

test('3 světy, každý aspoň 4 položky, unikátní id', () => {
  assert.equal(SVETY.length, 3);
  const ids = new Set();
  for (const svet of SVETY) {
    assert.ok(svet.polozky.length >= 4, svet.id);
    assert.ok(svet.nazev.cs && svet.nazev.sk && svet.popis.cs && svet.popis.sk);
    for (const p of svet.polozky) {
      assert.ok(!ids.has(p.id), `duplicita ${p.id}`);
      ids.add(p.id);
    }
  }
});

test('každá položka CZ+SK, max 3 možnosti, platná správná odpověď', () => {
  for (const p of vsechnyPolozky()) {
    assert.ok(p.otazka.cs.trim() && p.otazka.sk.trim(), p.id);
    assert.ok(p.vysvetleni.cs.trim() && p.vysvetleni.sk.trim(), p.id);
    assert.ok(p.moznosti.length >= 2 && p.moznosti.length <= 3, p.id);
    assert.ok(p.moznosti.some((m) => m.id === p.spravnaId), p.id);
    for (const m of p.moznosti) assert.ok(m.text.cs.trim() && m.text.sk.trim(), `${p.id}/${m.id}`);
    if (p.titul) assert.ok(p.titul.cs && p.titul.sk && p.text.cs.length > 40 && p.text.sk.length > 40, p.id);
  }
});

test('žádné emoji jako obsah', () => {
  const data = JSON.stringify({ META, SVETY });
  assert.ok(!/\p{Extended_Pictographic}/u.test(data));
});

test('žádná adresa ani tajemství v datech obsahu a registrace', () => {
  const registrace = readFileSync(new URL('../control-registrace.json', import.meta.url), 'utf8');
  const data = JSON.stringify({ META, SVETY }) + registrace;
  assert.ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(data), 'e-mail v datech');
  assert.ok(!/(heslo|password|token|api[_-]?kl[ií]č|secret|adresa d[ií]t[eě]te|ulice\s+\d)/i.test(data));
  const reg = JSON.parse(registrace);
  assert.equal(reg.stav, 'prepared');
  assert.equal(reg.viditelnost, 'hidden');
  assert.ok(Object.values(reg.prepinace).every((v) => v === false));
});
