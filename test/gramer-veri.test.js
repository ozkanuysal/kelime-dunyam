"use strict";
// gramer.json içeriğinin biçimini denetler (gramer doğruluğunu değil).
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const veri = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "gramer.json"), "utf8"));
const K = veri.kartlar;
const ZAMANLAR = ["Present Simple", "Past Simple", "Future Simple", "Present Continuous", "Past Continuous",
  "Future Continuous", "Present Perfect", "Past Perfect", "Future Perfect", "Present Perfect Continuous",
  "Past Perfect Continuous", "Future Perfect Continuous"];
const KIMLIKLER = ["g-harita",
  "g-present-simple", "g-past-simple", "g-future-simple", "g-present-continuous", "g-past-continuous",
  "g-future-continuous", "g-present-perfect", "g-past-perfect", "g-future-perfect",
  "g-present-perfect-continuous", "g-past-perfect-continuous", "g-future-perfect-continuous",
  "g-durum-fiilleri", "g-past-mi-perfect-mi", "g-zaman-siniri", "g-for-since", "g-want-wont"];
const sirali = () => [...K].sort((a, b) => a.sira - b.sira);
const doluMetin = v => typeof v === "string" && v.trim() !== "";

test("kartlar: 18 kart, kimlik ve sıra tablosu birebir", () => {
  assert.equal(K.length, 18);
  assert.deepEqual(sirali().map(k => k.id), KIMLIKLER);
  assert.deepEqual(sirali().map(k => k.sira), Array.from({ length: 18 }, (_, i) => i + 1));
  K.forEach(k => assert.match(k.id, /^g-[a-z0-9-]+$/));
});

test("kartlar: türler 1 harita, 12 zaman, 5 kural", () => {
  const t = sirali().map(k => k.tur);
  assert.deepEqual(t, ["harita", ...Array(12).fill("zaman"), ...Array(5).fill("kural")]);
});

test("kartlar: zaman adları videodaki sırayla", () => {
  assert.deepEqual(sirali().filter(k => k.tur === "zaman").map(k => k.ad), ZAMANLAR);
});

test("kartlar: her kartta ad ve ne_zaman dolu, liste alanları dizi", () => {
  K.forEach(k => {
    assert.ok(doluMetin(k.ad), k.id);
    assert.ok(doluMetin(k.ne_zaman), k.id);
    for (const a of ["formul", "kelimeler", "ornekler"]) assert.ok(Array.isArray(k[a]), k.id + " " + a);
    for (const a of ["tr", "ozet", "dikkat"]) assert.equal(typeof k[a], "string", k.id + " " + a);
  });
});

test("kartlar: zaman kartında tr, formül, çizgi ve + - ? örnekleri", () => {
  K.filter(k => k.tur === "zaman").forEach(k => {
    assert.ok(doluMetin(k.tr), k.id);
    assert.ok(k.formul.length > 0 && k.formul.every(doluMetin), k.id);
    assert.ok(k.cizgi && typeof k.cizgi === "object", k.id);
    for (const tip of ["+", "-", "?"]) assert.ok(k.ornekler.some(o => o.tip === tip), k.id + " " + tip);
    k.ornekler.forEach(o => { assert.ok(doluMetin(o.en) && doluMetin(o.tr), k.id); });
  });
});

test("kartlar: kural kartında ön yüz özeti dolu", () => {
  K.filter(k => k.tur === "kural").forEach(k => assert.ok(doluMetin(k.ozet), k.id));
});

test("kartlar: metinlerde < yok", () => {
  assert.ok(!JSON.stringify(K).includes("<"));
});

const S = veri.sorular;

test("sorular: 20 soru, benzersiz kimlik", () => {
  assert.equal(S.length, 20);
  assert.equal(new Set(S.map(s => s.id)).size, 20);
  S.forEach(s => assert.match(s.id, /^s-\d{2}$/));
});

test("sorular: tek boşluk, 4 benzersiz şık, geçerli doğru, açıklama", () => {
  S.forEach(s => {
    assert.equal(s.soru.split("___").length, 2, s.id);
    assert.equal(s.siklar.length, 4, s.id);
    assert.ok(s.siklar.every(doluMetin), s.id);
    assert.equal(new Set(s.siklar).size, 4, s.id);
    assert.ok(Number.isInteger(s.dogru) && s.dogru >= 0 && s.dogru <= 3, s.id);
    assert.ok(doluMetin(s.aciklama), s.id);
  });
});

test("sorular: her soru var olan karta bağlı, her zaman kartı sınanıyor", () => {
  const kim = new Set(K.map(k => k.id));
  S.forEach(s => assert.ok(kim.has(s.kart), s.id + " " + s.kart));
  K.filter(k => k.tur === "zaman").forEach(k => assert.ok(S.some(s => s.kart === k.id), k.id));
  assert.ok(S.filter(s => s.kart === "g-past-mi-perfect-mi").length >= 2);
});

test("sorular: metinlerde < yok", () => {
  assert.ok(!JSON.stringify(S).includes("<"));
});

test("kartlar: çizgi verisi doğru biçimde", () => {
  const sayi = v => typeof v === "number" && v >= 0 && v <= 100;
  const ikili = d => Array.isArray(d) && d.length === 2 && d.every(sayi);
  K.filter(k => k.cizgi).forEach(k => {
    const c = k.cizgi;
    for (const a of Object.keys(c)) assert.ok(["noktalar", "cubuk", "sinir", "aralik"].includes(a), k.id + " " + a);
    if ("noktalar" in c) assert.ok(Array.isArray(c.noktalar) && c.noktalar.length > 0 && c.noktalar.every(sayi), k.id);
    if ("cubuk" in c) assert.ok(ikili(c.cubuk), k.id);
    if ("aralik" in c) assert.ok(ikili(c.aralik), k.id);
    if ("sinir" in c) assert.ok(sayi(c.sinir), k.id);
  });
});
