"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { bolum, karistirDizi, testHazirla, sonuc } = require("../gramer.js");

const S = [
  { id: "s-1", soru: "I ___ tea.", siklar: ["drink", "drinks", "am drink", "drinking"], dogru: 0, aciklama: "a", kart: "g-present-simple" },
  { id: "s-2", soru: "He ___ tea.", siklar: ["drink", "drinks", "is drink", "drinking"], dogru: 1, aciklama: "b", kart: "g-present-simple" }
];
function sabit() {
  let i = 0; const d = [0.9, 0.1, 0.5, 0.3, 0.7, 0.2, 0.6];
  return () => d[i++ % d.length];
}

test("bolum: boş ve bilinmeyen adres gramer", () => {
  assert.equal(bolum(""), "gramer");
  assert.equal(bolum("#xyz"), "gramer");
  assert.equal(bolum("#gramer"), "gramer");
});

test("bolum: #kelime ve #test, büyük harf ve # olmadan da", () => {
  assert.equal(bolum("#kelime"), "kelime");
  assert.equal(bolum("#TEST"), "test");
  assert.equal(bolum("kelime"), "kelime");
});

test("karistirDizi: aynı öğeler, girdi değişmez", () => {
  const a = [1, 2, 3, 4];
  const b = karistirDizi(a, sabit());
  assert.deepEqual([...b].sort(), [1, 2, 3, 4]);
  assert.deepEqual(a, [1, 2, 3, 4]);
});

test("testHazirla: doğru şık metni korunur", () => {
  const h = testHazirla(S, sabit());
  assert.equal(h.length, 2);
  h.forEach(x => {
    const o = S.find(s => s.id === x.id);
    assert.equal(x.siklar.length, 4);
    assert.equal(x.siklar[x.dogru], o.siklar[o.dogru]);
  });
});

test("testHazirla: girdi değişmez", () => {
  const kopya = JSON.parse(JSON.stringify(S));
  testHazirla(S, sabit());
  assert.deepEqual(S, kopya);
});

test("sonuc: puan ve yanlış listesi", () => {
  const r = sonuc(S, [0, 0]);
  assert.equal(r.dogru, 1);
  assert.equal(r.toplam, 2);
  assert.equal(r.yanlislar.length, 1);
  assert.equal(r.yanlislar[0].secilen, "drink");
  assert.equal(r.yanlislar[0].dogruSik, "drinks");
  assert.equal(r.yanlislar[0].aciklama, "b");
});

test("sonuc: cevapsız soru yanlış, secilen null", () => {
  const r = sonuc(S, [0]);
  assert.equal(r.dogru, 1);
  assert.equal(r.yanlislar.length, 1);
  assert.equal(r.yanlislar[0].secilen, null);
});
