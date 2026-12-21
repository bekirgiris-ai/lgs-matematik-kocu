# Proaktif LGS Matematik Koçu

**ÖDEV1201 • Proje Geliştirme ve Dokümantasyon • V5**

**Koç ne zaman yardım önerir, ne zaman bekler?** Kurgusal D05 profilinde üslü ifadelerde doğru yanıt oranı bir haftada %80’den %60’a düştü. Karar ajanı öğrenciye hangi adımda zorlandığını sormayı önerdi. Son etkileşimin üzerinden 24 saat geçmediği için n8n daveti erteledi.

## Makale ve kaynaklar

[Kaynak notları](Atiflar.md) · [Güncel projeyi ZIP olarak indir](https://github.com/bekirgiris-ai/lgs-matematik-kocu/archive/refs/heads/main.zip)

GitHub’da **Code → Download ZIP** ile indirin. Arşivin tamamını çıkarın ve [BASLA.html](BASLA.html) dosyasını tarayıcıda açın. [Word makalesi](Makale.docx), [PDF](Makale.pdf) ve [tarayıcı sürümü](Makale.html) aynı metni içerir. Word’deki mavi atıflar GitHub’daki ilgili kaynak notunu açar. İnternetsiz okumak için tarayıcı sürümünü kullanın. Sarı alanlarda kaynakların Türkçe açıklamaları yer alır.

[Xing ve arkadaşları (2025)](https://doi.org/10.1111/bjet.13586) için sunumun 16. slaytındaki [8](Atiflar.md#k06-s008) yöntem şemasını, 14 soru sırasındaki değişikliği, 33–35 ajan talimatlarını açar.

GitHub sürümü kaynak notlarını içerir.

## Koç nasıl çalışır?

Matematik koçu sistemin bütünüdür. Öğrenci, [çalışma günlüğüne](Demo.html) her konu için haftalık soru sayısını ve sonuçlarını girer. Kısa soruların sonuçları ayrı tutulur. Günlüğü kullanmak için dosyayı bilgisayarınıza indirin ve tarayıcınızda açın. [Örnek veriler](Profil.csv) üç kaydı gösterir.

- **Karar ajanı** OpenAI’ın dil modelinden yararlanarak haftalık değişimi ve kısa kontrolleri yorumlar. Uygun konular arasından birini seçer, çalışma planı ve bir sonraki kontrol zamanını önerir.
- **n8n otomasyonu** verileri doğrular ve öneriyi denetler. Öğrenci paneli kapalıyken de her saat başında izinleri, davetleri ve süreleri kontrol eder. Bilgisayar ve n8n açık olmalıdır.

## İlk denemeden V5’e

Tasarım tabanlı araştırmanın tasarlama, sınama ve yeniden düzenleme döngüsünden yararlanıldı. V4’te yapay zekâ ilk yanlışta iki hazır ipucundan birini seçiyordu. Öğrencinin haftalar arasındaki değişimini yorumlamıyordu. V5 bu işlevi koruyor ve bir karar ajanı ekliyor. Ajanın önerisiyle otomasyonun kararı ayrı kaydedildiği için davetin gerekçesi ve bekleme nedeni izlenebiliyor.

[Makale](Makale.docx) · [Sunum ve konuşmacı notları](Sunum.pptx) · [Proje raporu](Rapor.pdf) · [Kurulum ve kullanım](Kilavuz.pdf) · [Ana prompt](ANA_PROMPT.md) · [n8n akışı](Koc.json)

## Ana prompt nerede?

[Akışta](Koc.json) **Proaktif Matematik Koçu – Karar Ajanı** düğümünü açın. **Parameters → Options → System Message** alanında [ana talimatın tamamını](ANA_PROMPT.md) görebilirsiniz. İlk yanlışta iki hazır ipucundan birini seçtiren ikinci talimat **İpucu türü** düğümündedir.

> Her fırsatta mesaj göndermek zorunda değilsin.

Ajan 24, 48 veya 72 saat sonra kontrol önerebilir. Otomasyon, uygun olmayan önerilerin yerine yerel planı kullanır. Öğrencinin tercihleri ve zaman sınırları önceliklidir. Ajan doğrudan mesaj göndermez.

## İki dakikalık çevrimdışı gösterim

1. **Code → Download ZIP** ile indirin. Arşivi çıkarın ve [Demo.html](Demo.html) dosyasını tarayıcıda açın. D01–D05 ayrı deneme profilleridir.
2. **Örnek hafta yükle** ile [örnek girdileri](Profil.csv) görüntüleyin. Bu işlem sayfadaki önceki çevrimdışı denemeleri siler.
3. **+24 saat**, **+48 saat** ve **+4 gün** düğmelerine sırayla basın. İlk daveti, ikinci daveti ve geri çekilmeyi karar geçmişinden izleyin.
4. Yeniden **Örnek hafta yükle** seçin. **Soru getir** ile 2³ × 2² sorusuna önce 10, ardından 32 yazın. “İpucuyla düzeldi” kaydı oluşur. Haftalık sonuç 12/20 kalır.
5. **Hedefi küçült**, **7 gün ara** ve **Devam et** seçeneklerini deneyin.

Çevrimdışı prova yerel kuralları kullanır. OpenAI’a bağlanmaz, e-posta göndermez. Sayfayı yenileyince prova verileri silinir.

## Canlı n8n kurulumu

- Yerel n8n 2.42.6 ile sınadım. Yeni bir akışa **Import from File** ile [Koc.json](Koc.json) dosyasını alın. Yayımlamadan önce [kılavuzun](Kilavuz.pdf) ikinci sayfasındaki bağlantıları kontrol edin.
- Karar ajanını ve ipucu seçimini kullanmak için **OpenAI sohbet modeli** ve **İpucu türü** düğümlerinde n8n üzerinden kendi OpenAI bağlantınızı seçin. API kullanımı ücret doğurabilir. Bağlantı olmadan yerel kurallar ve hazır ipucu çalışır. Math.js yalnızca soru bankasındaki sabit işlemi alır.
- **Publish** ile yayımlayın. Yerel adres `http://localhost:5678/webhook/matematik-kocu-v5` olmalı. Günlükte **n8n’e bağlan** seçeneğine basın. Prova verileri aktarılmaz. Kullanılmamış bir kodla konuları ve haftaları ayrı kaydedin.
- D01 için e-posta isteğe bağlıdır. Paylaşım kopyasında gönderim kapalıdır. **Öğrenciye Gmail daveti** düğümüne kendi Gmail bağlantınızı ve yalnızca izinli sabit test adresini girin. Düğümü etkinleştirin. **Gelen kutusu kaydı** içinde `const enabled=false` değerini `const enabled=true` yaparak tekrar yayımlayın. Kişisel ayarları depoya yüklemeyin.
- İlk çalışma kaydı olmadan e-posta gitmez. D02–D05 için e-posta yolu kapalıdır. Öğrenci yanıtlarını panelden verir. Başka etkin koçların gönderimleri bu akışın sınırlarına dâhil değildir.

## Bir davet nasıl oluşuyor?

```mermaid
flowchart TD
 A[Haftalık sonuç veya biten kısa soru] --> B[Giriş ve konu denetimi]
 B --> C[Uygun konu varsa karar ajanı]
 C --> D{Öneri geçerli mi?}
 D -->|Evet| E[Önerilen çalışma planı]
 D -->|Hayır| F[Yerel çalışma planı]
 E --> G[Öğrenci günlüğü ve kayıtlar]
 F --> G
 G --> H[Saatlik kontrol]
 H --> I{Destek zamanı uygun mu?}
 I -->|Hayır| J[Bekleme veya yalnız panelde bilgi]
 I -->|Evet| K[Panel daveti]
 K --> L[İzinli D01 için Gmail]
 K --> M[Öğrencinin seçimi]
 M --> G
```

S0 bilgi verir. S1 güncel çalışma kaydını isteyebilir. S2 zorlanılan adımı sorar. S3 daha küçük bir hedef önerir. S4 öğrencinin insan desteği talebine bağlıdır ve soruları durdurur. Öğretmene otomatik mesaj gitmez.

İstanbul saatiyle varsayılan davet saatleri 17.00, 18.00 ve 19.00’dur. Son etkileşimden sonra en az 24 saat bekleme, iki davet arasında en az 44 saat ara, son yedi günde üç davet sınırı ve iki yanıtsız davetten sonra dört günlük bekleme vardır. Sonrasında öğrenci geri dönene kadar yalnızca sinyal kalır. Bilgisayar ve n8n açık olmalıdır.

## Doğrulama ve sınırlar

[163 yerel kontrol](Testler.txt) için Node.js ile proje klasöründe `node test.cjs` çalıştırın. [Test kodu](test.cjs) sonucu yeniden yazar. [Canlı deneme kaydında](Canli_Testler.md) canlı ajan önerisi, temiz kurulum, hızlandırılmış zamanlayıcı ve Gmail bağlantı sınaması ayrı ayrı açıklanır.

Kontrol sayısı sınanan durumlara bağlıdır. 18 haftalık veri, 54 soru, 27 iletişim, 14 hata ve bütünlük, 24 e-posta ve 26 karar ajanı kontrolü toplam 163 eder. Örneğin 18 sorunun her biri için ilk seferde doğru, ipucuyla doğru ve iki kez yanlış olmak üzere üç yanıt yolu vardır. İki davetin yanıtsız kaldığı ayrı bir senaryoda 95. saatte bekleme sürer, 96. saatte yalnızca S0 görünür. Yerel testler gerçek e-posta göndermez.

Bu bir ders uygulamasıdır. Deneme kodları kimlik doğrulaması sağlamaz. Gerçek öğrenci verisi girmeyin, yerel giriş adresini internete açmayın. Aynı profili iki sekmeden eşzamanlı değiştirmeyin. Öğrenmeye etkisi henüz ölçülmedi.
