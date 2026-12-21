# V5 deneme kaydı

14 Aralık 2026 • n8n 2.42.6 • Yerel Docker • Kurgusal profiller

## 1. Canlı karar ajanı ve kısa soru

Yayımlanmış V5 akışına D05 koduyla sıralı istek gönderdim. Bu kodda e-posta kapalıdır. Karar ajanı, OpenAI’ın GPT-5.4-mini dil modelini kullandı.

| Girdi | Ajanın önerisi | Otomasyonun o anki kararı |
|---|---|---|
| Önceki hafta üslü ifadeler, 20 soruda 16 doğru ve 4 yanlış | S0, 24 saat | S0. Davet yok. |
| Bu hafta denklemler, 20 soruda 18 doğru ve 2 yanlış | S0, 48 saat | S0. Davet yok. |
| Bu hafta üslü ifadeler, 20 soruda 12 doğru, 6 yanlış ve 2 boş | Üslü ifadeler, S2, 24 saat | Bekle. Son işlemden sonra yeterli süre geçmedi. |
| 2³ × 2² sorusunda önce 10 | İlk hazır ipucu | Math.js anahtarı doğruladı. “Tabanlar aynı. Üsleri topla.” göründü. |
| İkinci denemede 32 | S2, 24 saat ve yeni çalışma planı | İpucuyla düzeldi. Haftalık kayıt değişmedi. |

### Üçüncü kayıttan sonra

Ajanın hazırladığı davet “İstersen üslü ifadelerde en çok zorlandığın adımı birlikte seçelim.” oldu. Bu metin bir öneriydi. Uygulama o anda davet göndermedi. Bu örnekte kod tek aday belirledi. Birden çok uygun aday olduğunda ajan adaylar arasından seçim yapabilir.

### Öğrenci 32 yazdıktan sonra

Ajan “Önce bir örneği adım adım çöz. Sonra benzer 3 soruyu tek başına dene ve kontrol et.” planını verdi. Tekrar okuduğumda üç konu satırı, kısa kontroldeki düzeltme ve ajanın önerisi duruyordu. Ara verme ve takip kapatma işlemlerinden sonra karar Bekle oldu. D05 deneme profilini kapalı bıraktım.

Ajanın yorumunun doğruluğu her seferinde ayrıca değerlendirilmelidir. Örneğin ipucuyla düzeltmeden sonra henüz net toparlanma görmediğini yazdı. Bir sorudan uzun dönemli sonuç çıkarılamaz. Aynı giriş farklı bir metin veya kontrol süresi üretebilir.

## 2. Hesap bilgileri olmadan temiz kurulum

Paylaşılacak akışı ayrı bir n8n ortamına aldım. İlk açılışta sunucudan HTTP 500 hatası geldi. Kesin nedeni belirleyemedim. Yeni ve boş bir kurulumda açılışın tamamlanmasını bekledim. D02 ile ilk okuma, kayıt, ikinci okuma, soru, iki yanıt ve son okuma isteklerinin yedisi de HTTP 200 döndürdü. OpenAI bağlantısı olmadığı için yerel plan ve hazır ipucu kullanıldı. Math.js yanıt verdi. Son okumada bir haftalık satır ve bir kısa kontrol kaldı.

## 3. V5 zamanlayıcısının hızlandırılmış denemesi

Yalnızca geçici deneme kopyasında taramayı 10 saniyeye indirdim. İzinli saatleri bütün güne genişlettim ve son yanıttan 25 saat geçtiğini varsaydım. Canlı D05 oturumundaki S2 önerisini sabit girdi olarak kullandım. D01’in Gmail düğümünü gerçek mesaj göndermeyen bir işlemle değiştirdim. Bu işlem örnek bir ileti kimliği döndürdü.

İlk okumada bir S2 daveti ve benzetimli kabul kaydı gördüm. Sonraki okumada “44 saatlik aralık dolmadı.” gerekçesi vardı. İkinci davet oluşmadı. Bu sonuç gerçek posta teslimi anlamına gelmez. Yayımlanan akış normal saatleri ve gerçek zamanı kullanır.

## 4. Önceki Gmail bağlantı sınaması

V4 aşamasında aynı n8n Gmail bağlantısı yeniden yetkilendirildi. Tek seferlik ayrı testte Gmail bir ileti kimliği ve `SENT` etiketi döndürdü. Alıcının kutusu kontrol edilmedi. V5 için ikinci bir test iletisi göndermedim. V5’in gerçek saatli bir davetinin uçtan uca teslimini henüz ölçmedim.

## 5. Geri çekilmenin yerel sınaması

İki davet yanıtsız kaldı. İkinci davetten 95 saat sonra beklemenin sürdüğü, 96 saat sonra S0 kararına geçildiği ve toplam davet sayısının ikide kaldığı doğrulandı. Bu sınamada saat aralığı kısıtı kaldırılarak bekleme süresi tek başına incelendi. Süreler ikinci davetten itibaren hesaplanır. Bu kontroller 163 yerel kontrol içinde yer alır.

## 6. Yerel doğrulama

[Otomatik kontroller](test.cjs) iş akışının kendi kodunu ve kurgusal girdileri kullanır. 18 haftalık veri, 54 soru, 27 temas kararı, 14 hata ve bütünlük, 24 e-posta ve 26 karar ajanı kontrolü geçti. [Ayrıntılı sonuçlar](Testler.txt) canlı denemelerden ayrıdır. Bu 163 kontrolün hiçbiri öğrenci sayısı veya öğrenme başarısı ölçümü değildir.
