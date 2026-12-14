# Proaktif LGS Matematik Koçu

**ÖDEV1201 • Proje Geliştirme ve Dokümantasyon • Sürüm 4**

Bir öğrenci geçen hafta üslü ifadelerde 20 sorudan 16’sını, bu hafta 12’sini doğru çözdü. Denklemlerde ise 18 doğrusu var. Koç üslü ifadeleri öne alıyor. Kısa bir soruyla desteğe ihtiyaç olup olmadığını yokluyor. Öğrenciye ne zaman döneceğini ve ne zaman geri çekileceğini de kendisi belirliyor.

[Proje raporu](Rapor.pdf) · [Kurulum ve kullanım](Kilavuz.pdf) · [n8n akışı](Koc.json) · [Sunum](Sunum.pptx) · [Akademik metin](Makale.docx)

## İki dakikalık sınıf gösterimi

1. **Code → Download ZIP** ile dosyaları indirin, çıkarın ve [Demo.html](Demo.html) dosyasını tarayıcıda açın. Çevrimdışı prova hesap gerektirmez.
2. **Örnek hafta yükle** ile iki haftayı karşılaştırın. Üslü ifadelerdeki 20 puanlık düşüşü ve ertesi günün hedefini gösterin.
3. **+24 saat** ile doğrudan daveti görün. **+48 saat** ile ikinci davete, **+4 gün** ile sessiz geri çekilmeden sonra kalan sinyale bakın. Karar geçmişini açın.
4. **Örnek hafta yükle** ile provayı yeniden başlatın. **Soru getir** düğmesine basın. Önce 10, ardından 32 yazın. İpucuyla düzeltilen yanıt hedefi değiştirir. Haftalık 12/20 sabit kalır.
5. **7 gün ara** ve **+24 saat** ile davetin bastırıldığını gösterin. Tekrar başlamak için **Devam et** düğmesine basın.

## Akış neden proaktif?

```mermaid
flowchart TD
 A[Haftalık bildirim] --> B[Konu ve hafta bazında geçmiş]
 B --> C[Öncelik ve günlere dağıtılmış hedefler]
 C --> D[İsteğe bağlı kısa kontrol]
 D --> E[Math.js ve yerel anahtar]
 E --> F[İpucu ve ikinci deneme]
 F --> B
 G[Saatlik n8n taraması] --> H[Güncel plan, izinler ve temas geçmişi]
 B --> H
 H --> I{Uygun destek}
 I --> J[S0 pasif destek]
 I --> K[S1-S3 panel daveti]
 I --> L[Sessizlik veya S4 insan desteği]
 K --> M[Yanıt, tercih veya yanıtsızlık]
 M --> H
```

- **Sinyal** panelde görünür, yanıt beklemez. **Eylem** panelin gelen kutusuna bir davet bırakır. Öğrenci kural, işlem veya daha küçük hedef seçebilir. **Geri çekilme** daveti tamamen durdurabilir.
- Varsayılan temas aralığı İstanbul saatiyle 17.00–20.00. En az 44 saat ara, kayan yedi günde üç davet ve iki yanıtsız davetten sonra dört günlük bekleme uygulanır. Sonra öğrenci dönene kadar yalnızca sinyal kalır. Bunlar pilot ayarlarıdır.
- Saatlik dal öğrenci paneli kapalıyken de karar verir. Davet açık panelde yenilenir veya geçerli olduğu sürece sonraki açılışta görünür. D01 için S1–S3 davetleri ayrıca Gmail üzerinden iletilebilir. S0, S4, bekleme, elle prova ve diğer kodlar bu kanalı kullanmaz.
- Haftalık toplamlar ve tanı soruları ayrı saklanır. Altı konu ve üç düzeyde 18 sabit soru vardır. Tek sorudan ustalık sonucu çıkarılmaz.

## Kurulum ve sınırlar

Yalnızca yerel ve kurgusal bir gösterim içindir. **D01–D05 kimlik doğrulama sağlamaz.** Gerçek öğrenci bilgisi girmeyin ve webhook’u internete açmayın.

1. n8n’e [Koc.json](Koc.json) dosyasını aktarın. Sınıf provası dalı zaman akışını belleğe yazmadan gösterir.
2. İsteğe bağlı olarak **İpucu türü** düğümünde OpenAI hesabı seçin. Model yalnızca iki hazır ipucundan birini seçer. Erişim yoksa yerel ipucu kullanılır. Math.js yalnızca soru bankasındaki sabit işlemi alır.
3. Saatlik takip için akışı yerel n8n’de yayımlayın. Panelde **n8n’e bağlan** seçeneğini kullanın. Varsayılan adres http://localhost:5678/webhook/matematik-kocu-v4 olur. Prova kayıtları çevrimiçi moda taşınmaz.
4. n8n’in ortak iş akışı belleği küçük ve sıralı denemeler içindir. Hızlı eşzamanlı istekler kayıt çakışmasına yol açabilir. Çok kullanıcılı pilot için işlemsel veritabanı ve yetkilendirme gerekir. [Profil.csv](Profil.csv) örnek girdidir. Otomatik içe aktarılmaz.

## E-posta kanalı

Paylaşım kopyasında gönderim kapalıdır. İzinli bir test adresi ve kendi hesabınızı **Öğrenciye Gmail daveti** düğümüne girip düğümü etkinleştirin. **Gelen kutusu kaydı** içinde `const enabled=false` değerini `const enabled=true` yapın. Değişiklikleri yayımlayın. Adresi veya hesap bilgilerini herkese açık kopyaya aktarmayın.

D01 için ilk çalışma kaydı gerekir. Panelde ara verme ve takibi kapatma seçenekleri bulunur. Yanıtlar panelden alınır. Gmail onayı gelmezse aynı davet otomatik olarak tekrar gönderilmez. Bu akış başka koçların davetlerini saymaz. Birden fazla akış aynı adrese yazıyorsa toplam ileti sayısı artabilir.

## Doğrulama

Canlı n8n denemesinde Math.js işlemi doğruladı ve OpenAI ipucunu seçti. Gmail ayrı bir bağlantı testinde iletiyi gönderildi olarak işaretledi. Zamanlayıcı, gerçek e-posta göndermeyen hızlandırılmış bir kopyada sınandı.

- [Yerel testler](test.cjs) için Node.js ile proje klasöründe `node test.cjs` çalıştırın. 137 kontrolün [sonuçları](Testler.txt) yeniden yazılır.
- [Canlı ve yalıtılmış n8n denemeleri](Canli_Testler.md) iş akışı, API, zamanlayıcı ve gözlenen sınırları açıklar. Önceki araştırma testleri bu sayıya katılmamıştır.
- [Kurulum kılavuzu](Kilavuz.pdf) örnek oturumu, teknik ayrıntıları ve sorun gidermeyi içerir.
