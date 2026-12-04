// Gramer bölümü: adresten bölüm seçimi, test hazırlama ve puanlama, zaman çizgisi.
// Tarayıcıda window.Gramer, Node'da module.exports olarak gelir.
(function (kok) {
  "use strict";

  // "#kelime" -> "kelime", "#test" -> "test", geri kalan her şey -> "gramer"
  function bolum(hash) {
    var h = String(hash || "").replace(/^#/, "").toLowerCase();
    return h === "kelime" || h === "test" ? h : "gramer";
  }

  // Fisher–Yates ile karıştırılmış kopya; girdi değişmez.
  function karistirDizi(dizi, rastgele) {
    var k = dizi.slice();
    for (var i = k.length - 1; i > 0; i--) {
      var j = Math.floor(rastgele() * (i + 1)), g = k[i]; k[i] = k[j]; k[j] = g;
    }
    return k;
  }

  // Soruları ve her sorunun şıklarını karıştırır; dogru yeni sıraya göre güncellenir.
  function testHazirla(sorular, rastgele) {
    return karistirDizi(sorular, rastgele).map(function (s) {
      var sira = karistirDizi(s.siklar.map(function (_, i) { return i; }), rastgele);
      return {
        id: s.id, soru: s.soru, aciklama: s.aciklama, kart: s.kart,
        siklar: sira.map(function (i) { return s.siklar[i]; }),
        dogru: sira.indexOf(s.dogru)
      };
    });
  }

  // cevaplar[i]: i. soruda seçilen şıkkın sırası; null ya da eksikse yanlış sayılır.
  function sonuc(hazir, cevaplar) {
    var yanlislar = [];
    hazir.forEach(function (s, i) {
      var c = cevaplar[i];
      if (c === s.dogru) return;
      yanlislar.push({
        soru: s.soru, secilen: c === null || c === undefined ? null : s.siklar[c],
        dogruSik: s.siklar[s.dogru], aciklama: s.aciklama
      });
    });
    return { dogru: hazir.length - yanlislar.length, toplam: hazir.length, yanlislar: yanlislar };
  }

  var Gramer = { bolum: bolum, karistirDizi: karistirDizi, testHazirla: testHazirla, sonuc: sonuc };
  if (typeof module !== "undefined" && module.exports) module.exports = Gramer;
  else kok.Gramer = Gramer;
})(this);
