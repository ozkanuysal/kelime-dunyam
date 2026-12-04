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

  // Zaman çizgisi: x ekseni 0–100, şimdi = 50. Çıktıya veriden yalnızca sayı girer.
  function sayi(v) {
    if (typeof v !== "number" || !isFinite(v)) return null;
    return Math.min(100, Math.max(0, v));
  }
  function px(v) { return Math.round((15 + v * 2.7) * 10) / 10; }
  function ikili(d) {
    if (!d || d.length !== 2) return null;
    var a = sayi(d[0]), b = sayi(d[1]);
    return a === null || b === null ? null : [px(Math.min(a, b)), px(Math.max(a, b))];
  }
  function cizgiSvg(c) {
    if (!c) return "";
    var p = ['<svg viewBox="0 0 300 80" role="img" aria-label="zaman çizgisi" xmlns="http://www.w3.org/2000/svg">',
      '<line class="c-eksen" x1="15" y1="40" x2="283" y2="40"/>',
      '<path class="c-eksen-ok" d="M289 40 L281 35 L281 45 Z"/>',
      '<line class="c-simdi" x1="150" y1="27" x2="150" y2="53"/>'];
    var ar = ikili(c.aralik);
    if (ar) p.push('<path class="c-aralik" d="M' + ar[0] + ' 22 L' + ar[0] + ' 15 L' + ar[1] + ' 15 L' + ar[1] + ' 22"/>');
    var cu = ikili(c.cubuk);
    if (cu) p.push('<rect class="c-cubuk" x="' + cu[0] + '" y="34" width="' + Math.max(4, Math.round((cu[1] - cu[0]) * 10) / 10) + '" height="12" rx="5"/>');
    var si = sayi(c.sinir);
    if (si !== null) p.push('<line class="c-sinir" x1="' + px(si) + '" y1="18" x2="' + px(si) + '" y2="58"/>');
    (Array.isArray(c.noktalar) ? c.noktalar : []).forEach(function (n) {
      var v = sayi(n);
      if (v !== null) p.push('<circle class="c-nokta" cx="' + px(v) + '" cy="40" r="5"/>');
    });
    p.push('<text class="c-etiket" x="15" y="74">geçmiş</text>',
      '<text class="c-etiket" x="150" y="74" text-anchor="middle">şimdi</text>',
      '<text class="c-etiket" x="285" y="74" text-anchor="end">gelecek</text>', "</svg>");
    return p.join("");
  }

  var Gramer = { bolum: bolum, karistirDizi: karistirDizi, testHazirla: testHazirla, sonuc: sonuc, cizgiSvg: cizgiSvg };
  if (typeof module !== "undefined" && module.exports) module.exports = Gramer;
  else kok.Gramer = Gramer;
})(this);
