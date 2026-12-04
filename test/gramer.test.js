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

const { cizgiSvg } = require("../gramer.js");
const say = (s, sinif) => (s.match(new RegExp('class="' + sinif + '"', "g")) || []).length;

test("cizgiSvg: null boş", () => {
  assert.equal(cizgiSvg(null), "");
});

test("cizgiSvg: eksen ve etiketler her zaman", () => {
  const s = cizgiSvg({});
  assert.match(s, /^<svg/);
  assert.ok(s.includes('viewBox="0 0 300 80"'));
  for (const e of ["geçmiş", "şimdi", "gelecek"]) assert.ok(s.includes(e), e);
});

test("cizgiSvg: öğe sayıları", () => {
  const s = cizgiSvg({ noktalar: [10, 30, 70], cubuk: [40, 60], sinir: 80, aralik: [20, 50] });
  assert.equal(say(s, "c-nokta"), 3);
  assert.equal(say(s, "c-cubuk"), 1);
  assert.equal(say(s, "c-sinir"), 1);
  assert.equal(say(s, "c-aralik"), 1);
});

test("cizgiSvg: sayı olmayan değer sızmaz", () => {
  const s = cizgiSvg({ noktalar: ["<script>alert(1)</script>", 20], sinir: "x\" onload=\"y", cubuk: ["a", 5] });
  assert.ok(!s.includes("<script"));
  assert.ok(!s.includes("onload"));
  assert.equal(say(s, "c-nokta"), 1);
  assert.equal(say(s, "c-sinir"), 0);
  assert.equal(say(s, "c-cubuk"), 0);
});

test("cizgiSvg: aralık dışı kırpılır", () => {
  const s = cizgiSvg({ noktalar: [-50, 500] });
  assert.equal(say(s, "c-nokta"), 2);
  assert.ok(!/NaN|-\d/.test(s.replace(/stroke-dasharray="[^"]*"/g, "")));
});

test("cizgiSvg: sınıflar c- önekli, sayfanın .cubuk/.etiket stiliyle çakışmaz", () => {
  const s = cizgiSvg({ noktalar: [10], cubuk: [40, 60], sinir: 80, aralik: [20, 50] });
  const siniflar = [...s.matchAll(/class="([^"]*)"/g)].map(m => m[1]);
  assert.ok(siniflar.length > 0);
  siniflar.forEach(c => assert.match(c, /^c-/, c));
});

test("cizgiSvg: dizi olmayan noktalar çökertmez, nokta çizilmez", () => {
  for (const n of [5, "12", { 0: 30 }]) {
    let s;
    assert.doesNotThrow(() => { s = cizgiSvg({ noktalar: n }); }, String(n));
    assert.equal(say(s, "c-nokta"), 0);
  }
});
