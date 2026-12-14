# Proaktif LGS Matematik Koçu

**ÖDEV1201 • Proje Geliştirme ve Dokümantasyon • V5**

Bir öğrenci geçen hafta üslü ifadelerde 20 sorunun 16’sını, bu hafta 12’sini doğru çözdü. Koç bu düşüşü fark etti. Öğrenciye hangi adımda zorlandığını sormayı önerdi. Son kayıttan sonra 24 saat geçmediği için o anda mesaj göndermedi.

Bu projede öğrencinin kendi bildirdiği haftalık çalışmaları, isterse çözebileceği kısa sorularla birleştirdim. Öğrenci sayfayı kapattığında n8n her saat başında destek zamanını yeniden değerlendirir.

[Makale](Makale.docx) · [Sunum ve konuşmacı notları](Sunum.pptx) · [Proje raporu](Rapor.pdf) · [Kurulum ve kullanım](Kilavuz.pdf) · [Ana prompt](ANA_PROMPT.md) · [n8n akışı](Koc.json)

## Ana prompt nerede?

[Akışta](Koc.json) **Proaktif Matematik Koçu – Karar Ajanı** düğümünü açın. **Parameters → Options → System Message** alanında [ana talimatın tamamını](ANA_PROMPT.md) görebilirsiniz. İlk yanlışta iki hazır ipucundan birini seçtiren ikinci talimat **İpucu türü** düğümündedir.

> Her fırsatta mesaj göndermek zorunda değilsin.

V5’te OpenAI, izin verilen konular arasından öncelikli konuyu seçer. Öğrencinin çalışmasını yorumlar, gerekçesini açıklar, çalışma planı ve mesaj hazırlar. Kontrol aralığı olarak 24, 48 veya 72 saat önerebilir. Kod seçenekleri ve çıktının biçimini kontrol eder. Geçersiz yanıtta yerel planı kullanır. Öğrencinin tercihleri ve saat sınırları, modelin önerisinden önce gelir.

## İki dakikalık çevrimdışı gösterim

1. **Code → Download ZIP** ile indirin. Arşivi çıkarın ve [Demo.html](Demo.html) dosyasını tarayıcıda açın. D01–D05 ayrı deneme profilleridir.
2. **Örnek hafta yükle** ile [örnek girdileri](Profil.csv) görüntüleyin. Bu işlem sayfadaki önceki çevrimdışı denemeleri siler.
3. **+24 saat**, **+48 saat** ve **+4 gün** düğmelerine sırayla basın. İlk daveti, ikinci daveti ve geri çekilmeyi karar geçmişinden izleyin.
4. Yeniden **Örnek hafta yükle** seçin. **Soru getir** ile 2³ × 2² sorusuna önce 10, ardından 32 yazın. “İpucuyla düzeldi” kaydı oluşur. Haftalık sonuç 12/20 kalır.
5. **Hedefi küçült**, **7 gün ara** ve **Devam et** seçeneklerini deneyin.

Çevrimdışı prova yerel kuralları kullanır. Modeli çağırmaz, e-posta göndermez. Sayfayı yenileyince prova verileri silinir.

## Canlı n8n kurulumu

- Yerel n8n 2.42.6 ile sınadım. Yeni bir akışa **Import from File** ile [Koc.json](Koc.json) dosyasını alın. Yayımlamadan önce [kılavuzun](Kilavuz.pdf) ikinci sayfasındaki bağlantıları kontrol edin.
- Modeli kullanmak için **OpenAI sohbet modeli** ve **İpucu türü** düğümlerinde n8n üzerinden kendi OpenAI bağlantınızı seçin. API kullanımı ücret doğurabilir. Bağlantı olmadan yerel kurallar ve hazır ipucu çalışır. Math.js yalnızca soru bankasındaki sabit işlemi alır.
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

İstanbul saatiyle varsayılan davet saatleri 17.00, 18.00 ve 19.00’dur. En az 44 saat ara, son yedi günde üç davet sınırı ve iki yanıtsız davetten sonra dört günlük bekleme vardır. Sonrasında öğrenci geri dönene kadar yalnızca sinyal kalır. Bilgisayar ve n8n açık olmalıdır.

## Doğrulama ve sınırlar

[163 yerel kontrol](Testler.txt) için Node.js ile proje klasöründe `node test.cjs` çalıştırın. [Test kodu](test.cjs) sonucu yeniden yazar. [Canlı deneme kaydında](Canli_Testler.md) gerçek model yanıtı, temiz kurulum, hızlandırılmış zamanlayıcı ve Gmail bağlantı sınamasını ayrı ayrı anlattım.

Bu bir ders uygulamasıdır. Deneme kodları kimlik doğrulaması sağlamaz. Gerçek öğrenci verisi girmeyin, yerel giriş adresini internete açmayın. Aynı profili iki sekmeden eşzamanlı değiştirmeyin. Uygulamanın öğrenmeye etkisini henüz ölçmedim.
