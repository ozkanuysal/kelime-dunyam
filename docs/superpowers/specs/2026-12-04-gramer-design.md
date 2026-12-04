# Kelime Dünyam: Gramer bölümü tasarımı

Tarih: 2026-12-04. İlk tasarım: `2026-11-12-kelime-dunyam-design.md`.

Kaynak video: "İngilizcede Tüm Zamanlar (Tenses) | Hangi Zamanı Ne Zaman Kullanırız?", https://www.youtube.com/watch?v=h503wTuqCYQ (48:57, Türkçe anlatım). Video tek tahtada 12 zamanı anlatıyor. Ekranda her kuralın formül kutusu ve İngilizce örnek altyazısı var. Video 20 soruluk bir testle bitiyor.

## Amaç ve neden

Kullanıcı İngilizceye temelden başlıyor ve şu an Kelime Dünyam'da kelime ezberliyor. Şimdi bir de gramer öğrenmek istiyor. İlk konu İngilizcedeki zamanlar (tenses). Bilgi tek bir YouTube videosundan alınacak. Kullanıcı videonun "çok iyi incelenip" siteye işlenmesini istedi.

Gramer öncelikli. Site açılınca önce Gramer gelmeli.

## Hedefler

- Sitede iki bölüm olur: **Gramer** ve **Kelime**. Üstte iki sekme durur. Site açılınca Gramer gelir.
- Gramer bölümünde 18 kart olur. Kartlar Kelime'deki gibi çalışır: dokununca çevrilir, `Öğrendim ✓` ile tiklenir, tiklenen kart bir daha gelmez. `← Önceki` ve `Sonraki →` düğmeleri de vardır.
- Gramer bölümünde bir de **Kendini sına** testi olur. Test 20 sorudur. Her soru boşluklu bir cümle ve 4 şıktan oluşur. Her cevaptan sonra doğru şık ve kısa bir Türkçe açıklama gösterilir. Test sonunda puan ve yanlış yapılan sorular listelenir.
- Kelime bölümü bugünkü gibi çalışmaya devam eder. Kartlar, tikler, sahip anahtarı ve sıra değişmez.
- `/kelime` skill'i Gramer bölümünü de tanır.

## Kapsam dışı

- Videoda olmayan gramer konuları (koşul cümleleri, edilgen yapı, modal fiiller). Bunlar sonra ayrı bir istekle gelir.
- Test puanını kaydetmek ya da geçmiş puanları göstermek
- Sesli okunuş
- Gramer kartları için yapay zekâ resmi

## Olmaması gerekenler (anti-hedefler)

- Kelime tikleri kaybolursa ya da Kelime bölümü bozulursa iş başarısız sayılır.
- Yanlış gramer bilgisi başarısızlıktır. Formül, örnek cümle, Türkçe çeviri ya da test cevabı yanlış olmamalı. Referans dil İngiliz İngilizcesidir; video da onu esas alıyor.
- Video birebir kopyalanmaz. Bilgi videodan alınır, anlatım ve test soruları bizimdir. Örnek cümleler "I drink coffee" gibi herkesin kullandığı basit cümleler olabilir. Videodaki 20 test sorusu siteye konmaz.
- Videodaki öğretmenin ya da kanalın adı sitede ve repoda geçmez. Kelime Dünyam'ın "gerçek kişi adı yok" kuralı geçerlidir.
- Gramer kartı uzun bir ders metnine dönüşmez. Kart, hap bilgidir: kısa kural ve örnekler.

## Video incelemesi

Video baştan sona incelendi. Kaynaklar:
- ekrandaki formül kutuları ve İngilizce altyazılar (kare kare)
- tahtadaki son tablo
- Türkçe otomatik altyazı ve Whisper dökümü
- sondaki 20 test sorusu

Aşağıdaki kart tablosu bu incelemenin özetidir. Builder'ın videoya yeniden dönmesi gerekmez. Ayrıntılı notlar, dökümler ve videonun 20 sorusu yerelde `~/projeler/kelime-gramer-kaynak/` klasöründe durur (`NOTLAR.md`, `whisper.txt`, `testA.jpg`, `testB.jpg`). Bu klasör repoya girmez. Bizim test sorularımız videonun sorularıyla aynı cümleyi kullanmamalı; builder bu dosyalardan denetler.

## Videodaki basitleştirmeler: doğru gramer kazanır

Video bazı kuralları başlangıç seviyesi için kesin kural gibi söylüyor. Kartlarda bu kurallar korunur, ama yanlış olmayacak biçimde yazılır. Videoda olmayan yeni konular (Present Continuous ile gelecek planı, `be going to`) eklenmez. Gramer inceleyicisi kesin ama yanlış bir cümleyi hata sayar. Videodan eksik bir kullanımı hata saymaz.

| Kart | Videodaki söyleyiş | Kartta |
|---|---|---|
| 1 | `am/is/are` + isim/sıfat kişinin hep öyle olduğunu anlatır | Fiil yoksa `am/is/are` + isim ya da sıfat kullanılır: `I am a doctor.`, `I am tired.` Kalıcı özellik ve o anki durum ikisi de böyle kurulur. |
| 4 | Yalnızca gözle görülen eylem `-ing` alır | Şu an süren eylem. Durum fiilleri (kart 13) şu an olsa bile genelde `-ing` almaz. "Gözle görülür mü?" sorusu ipucu olarak verilir. |
| 8 | Past Perfect tek başına kullanılmaz | Geçmişteki başka bir olaydan ya da andan önce olanı anlatır. O olay ya da an cümlede ya da bağlamda bulunur. |
| 13 | "Görülmeyen fiiller"; listede promise da var | Ad: "Durum fiilleri (state verbs)". Örnekler: remember, believe, know, understand, want, like. `I promise.` ayrı bir not olarak verilir: söz verirken geniş zaman kullanılır. |

## Kullanıcının verdiği kararlar

| Konu | Karar |
|---|---|
| Bölümler | Gramer ve Kelime, iki ayrı yer |
| Varsayılan | Site açılınca Gramer gelir |
| Gramer kaynağı | Tek YouTube videosu (yukarıda) |
| Gramer biçimi | Kelime'deki gibi dönen kartlar, sırayla gelir, tiklenir (Claude'un taslağı kabul edildi) |
| Test | Olacak |
| Kurulum yolu | A: tek sayfa (`index.html`) içinde iki sekme, gramer verisi ayrı dosyada |

İlk tasarımdaki "konu başlıkları kapsam dışı" kararı bu bölüm için kalkmıştır. Kelime bölümünde sıra hâlâ tek ve karışıktır.

## Yaklaşımlar

1. **Tek sayfa, iki sekme (seçilen).** Adres aynı kalır, `index.html` içine sekme eklenir. Gramer verisi `gramer.json` dosyasında durur. Kart, tik ve sahip anahtarı kodu iki bölümde ortaktır. En az değişiklik bunda, bugünkü tik düzeni olduğu gibi çalışır. Bedeli: `index.html` büyür.
2. **İki ayrı sayfa** (`gramer.html`, `kelime.html` ve ortak kod dosyası). Sayfalar küçük kalır ama çalışan kelime kodunu yeniden düzenlemek gerekir. Kelimeyi bozma riski daha yüksektir, kullanıcıya görünen bir kazancı yoktur.
3. **Framework ile yeniden yazmak.** Site küçük olduğu için gereksiz bulundu, sunulmadı.

## Claude'un kararları (kullanıcı onayladı, 2026-12-04)

- **Adresler:** `#gramer`, `#kelime` ve `#test` adresleri doğrudan o bölümü açar. Adres boşsa Gramer açılır. Son açılan sekme hatırlanmaz; kullanıcı "önce Gramer" dedi.
- **Başlık:** Sitenin adı `Kelime Dünyam` olarak kalır. Adres ve repo değişmez.
- **Tikler:** Gramer tikleri aynı `tikler.json` dosyasına `g-` önekli kimliklerle yazılır (`g-present-simple`). Sahip anahtarı ve anahtarsız ziyaretçinin yerel tikleri aynı yerde durur (`kelime-anahtar`, `kelime-tikler-yerel`). Kelime kimlikleri hiçbir zaman `g-` ile başlamaz; skill yeni kelime eklerken bunu denetler.
- **İlerleme:** Her bölümün kendi sayacı ve ilerleme çubuğu olur. Örnek: "Kart 3 / 18 · 2 öğrenildi ✓".
- **Sıra:** Gramer kartları sabit sırayla gelir (aşağıdaki liste), karıştırılmaz. Konular birbirinin üstüne kurulur.
- **Hepsi bitti:** Bütün gramer kartları tiklenince "Hepsi bitti" kutusu çıkar ve teste bir düğme gösterir. Test bundan bağımsız olarak her zaman açılabilir.
- **Resim yerine zaman çizgisi:** Her zaman kartının ön yüzünde kodla çizilmiş küçük bir zaman çizgisi olur (geçmiş · şimdi · gelecek, eylemin nokta mı süre mi olduğu, varsa bir sınır noktası). Çizgi koyu temaya uyar ve telefonda okunur. Kural kartlarında çizgi olmayabilir.
- **Test:**
  - Sorular her açılışta karışık sırayla gelir. Şıklar da karıştırılır, böylece doğru cevap harften ezberlenmez.
  - Cevap verilince doğru şık yeşil, yanlışsa seçilen kırmızı olur. Altında açıklama çıkar. `Sonraki` ile devam edilir.
  - Sonda "20'de 15" gibi bir puan ve yanlış yapılan soruların listesi çıkar. Listede doğru cevap ve açıklama yazar. `Yeniden başla` düğmesi olur.
  - Puan hiçbir yere kaydedilmez. Sayfadan çıkınca test sıfırlanır.
  - Test GitHub'a hiçbir şey yazmaz, anahtar istemez.
- **Dağılım:** 20 sorunun her biri bir karta bağlıdır. 12 zamanın her biri en az bir soruyla sınanır. Kalan 8 soru kural kartlarına ve en çok karıştırılan ikililere ayrılır: Past Simple ile Present Perfect, Present Continuous ile durum fiilleri, `for` ile `since`, Future Perfect ile Future Perfect Continuous.
- **Ortak kod:** Sıra, ilerleme ve tik yazma için `kuyruk.js` kullanılmaya devam eder. Test mantığı (karıştırma, puanlama, yanlış listesi) ve sekme/adres çözümü yeni, sayfadan bağımsız bir dosyada durur ve `node --test` ile sınanır.
- **İçerik denetimi:** Kart metinleri ve test cevapları yazıldıktan sonra bağımsız bir inceleyici (ayrı ajan) gramer doğruluğunu denetler. Bulduğu hatalar yayından önce düzeltilir.

## Gramer kartları

Kart 0 haritadır. Kart 1–12 zamanlardır, videodaki sırayla gelir. Kart 13–17 videodaki ince kurallardır.

Her zaman kartında şunlar yazar:
- **Ön yüz:** İngilizce adı, Türkçe karşılığı (`yaparım`), formül ve zaman çizgisi
- **Arka yüz:**
  - Ne zaman kullanılır (1–2 cümle)
  - Zaman kelimeleri
  - Olumlu, olumsuz ve soru örnekleri, her birinin Türkçe çevirisiyle
  - Varsa bir "dikkat" notu

Aşağıdaki içerik videodan çıkarılan özettir. Son metni builder yazar ve denetletir.

| # | Kart | Formül | Türkçe | Zaman kelimeleri ve not |
|---|---|---|---|---|
| 0 | Zaman haritası | 4 satır × 3 sütun tablo | | Satırlar: Simple (düz), Continuous (süren, `-ing`), Perfect (bitmiş, `V3`), Perfect Continuous (bir süredir süren). Sütunlar: Present, Past, Future. Her hücrede zamanın adı ve Türkçe karşılığı yazar. |
| 1 | Present Simple | Özne + V1; he/she/it + V1(-s); don't/doesn't + V1; Do/Does + özne + V1? | yaparım | every day/week/month/year, always, usually, sometimes, never. Olumsuz ve soruda `-s` düşer. Fiil yoksa `am/is/are` + isim ya da sıfat: `I am a doctor.`, `You are stingy.` (bkz. basitleştirmeler) |
| 2 | Past Simple | Özne + V2; didn't + V1; Did + özne + V1? | yaptım | yesterday, last week/month/year, ago. Bitmiş bir zamanda yapılıp bitmiş eylem. |
| 3 | Future Simple | Özne + will + V1; won't + V1; Will + özne + V1? | yapacağım | tomorrow, next week/year. Kısa cevap: `Yes, I will.` / `No, I won't.` |
| 4 | Present Continuous | Özne + am/is/are + V-ing; I'm not/isn't/aren't; Am/Is/Are + özne + V-ing? | yapıyorum | now, at the moment. Şu an süren eylem; durum fiilleri genelde `-ing` almaz (bkz. kart 13). |
| 5 | Past Continuous | Özne + was/were + V-ing; wasn't/weren't; Was/Were + özne + V-ing? | yapıyordum | last night, yesterday morning, at seven last night |
| 6 | Future Continuous | Özne + will be + V-ing; won't be; Will + özne + be + V-ing? | yapıyor olacağım | tomorrow morning, this time next week. Gelecekte o an eylemin ortasında olmak. |
| 7 | Present Perfect | Özne + have/has + V3; haven't/hasn't; Have/Has + özne + V3? | yaptım (şimdiye kadar) | today, this week/month/year, ever, never, already, just, yet, lately. Zaman dilimi bitmemiştir. İngiliz İngilizcesinde `I have just seen him.` denir, `I just saw him.` Amerikan kullanımıdır. |
| 8 | Past Perfect | Özne + had + V3; hadn't; Had + özne + V3? | yapmıştım | Geçmişteki başka bir olaydan (V2) ya da andan önce olanı anlatır; o olay cümlede ya da bağlamda bulunur. Sınır sözcükleri: by, by the time, before, when, by then. |
| 9 | Future Perfect | Özne + will have + V3 | yapmış olacağım | by Friday, by then, by the time + Present Simple (`By the time you come, I will have gone.`) |
| 10 | Present Perfect Continuous | Özne + have/has been + V-ing | -dır yapıyorum | for + süre, since + başlangıç. Geçmişte başladı, hâlâ sürüyor. Olumsuzda `I haven't seen Tom for three years.` daha doğaldır. |
| 11 | Past Perfect Continuous | Özne + had been + V-ing | -dır yapıyordum | `When you phoned me, I had been studying for three hours.` Geçmişteki bir ana kadar ne süredir sürdüğünü anlatır. |
| 12 | Future Perfect Continuous | Özne + will have been + V-ing | -dır yapıyor olacağım | `When you come, I will have been waiting for one hour.` |
| 13 | Durum fiilleri (state verbs) | | | remember, believe, know, understand, want, like şu an olsa bile genelde `-ing` almaz: `I remember you now.`, `I believe you.` Yapılırken gözle görülen eylem `-ing` alır: `Tom is playing football.` Not: söz verirken `I promise.` denir. |
| 14 | Past Simple mi, Present Perfect mi? | | | İkisinde de eylem bitmiştir, fark zaman diliminde. Bitmiş zaman (yesterday, last week, two hours ago) Past Simple ister. Bitmemiş zaman (today, this week, in my life) Present Perfect ister. `Have you ever been to London?` sorusunda Did kullanılmaz. |
| 15 | Zaman sınırı | | | by + kelime (`by Friday`), by the time + cümle, before, when, by then. Past Perfect'te sınır Past Simple ile kurulur (`By the time you came…`), Future Perfect'te Present Simple ile (`By the time you come…`). |
| 16 | for ve since | | | for + süre (`for one hour`), since + başlangıç noktası (`since yesterday`). Okunuşu "sins" gibidir, "science" ile karıştırılmamalı. |
| 17 | want ve won't | | | want /wɒnt/ (istemek) ile won't /wəʊnt/ (will not) farklı okunur: `I won't want.` Ayrıca wasn't /ˈwɒz.ənt/ ve weren't /wɜːnt/. |

Karşılaştırma kartı açılmaz. "will have worked" (bitmiş olacak) ile "will have been working" (hâlâ sürüyor olacak) arasındaki fark kart 9 ve 12'nin notlarına yazılır.

## Veri

Gramer verisi `gramer.json` dosyasında durur. İçinde kart listesi ve soru listesi vardır. Alan adlarını builder seçer. En az şunlar bulunur:

- **Kart:** kalıcı `id` (`g-` önekli), sıra, İngilizce ad, Türkçe karşılık, formül satırları, zaman çizgisi tarifi, ne zaman kullanıldığı, zaman kelimeleri, olumlu/olumsuz/soru örnekleri ve çevirileri, dikkat notu
- **Soru:** kalıcı `id`, boşluklu cümle, 4 şık, doğru şık, Türkçe açıklama, bağlı olduğu kartın `id`'si

Bir kartın `id`'si bir kez verilince değişmez, çünkü tikler ona bağlıdır.

## /kelime skill'i

- **Durum:** `/kelime` ya da "durum" denince Gramer ilerlemesi de yazılır (öğrenilen kart / 18). `kelime.py ozet` çıktısına bir Gramer satırı eklenir. Kelime sayımı değişmez.
- **Gramer kartını ya da soruyu düzelt:** `gramer.json` düzenlenir, `id`'ye dokunulmaz, yayımlanır.
- **Tiki geri al:** Gramer tiki de `kelime.py tik-geri g-…` ile geri alınır. Komut zaten her `id` ile çalışıyor.
- **Yeni kelime:** Kelime `id`'si `g-` ile başlayamaz; `kelime.py` bunu denetler.
- SKILL.md'deki dosya tablosuna `gramer.json` ve test mantığı dosyası eklenir.

## Kısıtlar

- Site herkese açıktır. Özel bilgi, gerçek kişi adı ya da marka konmaz. Commit yazarı GitHub noreply adresidir.
- Kullanıcının GitHub token'ı istenmez, okunmaz, yazılmaz.
- Commit iletilerine `Co-Authored-By` ya da Claude adı geçen satır eklenmez.
- Tema koyudur (lacivert zemin, mavi vurgu).
- Site telefonda da düzgün çalışmalıdır. Kart yüksekliği sabit olduğu için uzun arka yüz kaydırılır.
- Push'tan önce: `node --test`, satır içi betik için `node --check` ve `gramer.json` için JSON doğrulaması.
- Bütün iş bitmeden push yapılmaz. Site yarım bir Gramer bölümü göstermemeli.

## Builder'a kalanlar

- Dosya düzeni ve `gramer.json` alan adları
- Zaman çizgisinin çizimi (SVG ya da CSS) ve tarif biçimi
- Kartların son metni ve 20 test sorusu (içerik denetiminden geçer)
- Sekmelerin ve test ekranının ayrıntılı görünümü (koyu temaya uygun)
- `kelime.py` ve SKILL.md değişikliklerinin ayrıntısı
