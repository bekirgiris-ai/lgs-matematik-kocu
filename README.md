# Proaktif LGS Matematik Koçu

**ÖDEV1201 • Proje Geliştirme ve Dokümantasyon • Sürüm 2**

Bir kütüphane dört günde 50 kitap ödünç vermek istiyor. İlk üç gün 9, 15 ve 12 kitap ödünç veriliyor. Öğrenci **36** yazdığında üç günlük toplamı doğru bulmuş olabilir. Koç bu ara sonucu tanır, öğrenciye hedefle toplamın farkını hatırlatır ve ikinci deneme hakkı verir.

[Proje raporu](Rapor.pdf) · [Kurulum kılavuzu](Kilavuz.pdf) · [n8n akışı](Koc.json) · [Çevrimdışı demo](Demo.html) · [Sunum](Sunum.pptx)

## Bir dakikada deneyin

1. GitHub'da **Code → Download ZIP** ile dosyaları indirin ve çıkarın. Bilgisayarda **Demo.html** dosyasını açın.
2. **Kolay** düzeyinde **Fark** yöntemini seçin. Önce `36`, sonra `14` girin. “Düzeldi” sonucunu ve 1/3 hedefini kontrol edin.
3. **Yeni çalışma → Otomatik** ile fidan sorusunu açın. İki kez `39` girin. Hedef 2/3 olur. Otomatik seçim bu kez orta düzeydeki servis sorusunu getirir.

Çevrimdışı demo, ipuçlarını yerel kurallarla seçer. Yenileme geçmişi sıfırlar. n8n sürümü OpenAI ve Google Sheets bağlantılarını kullanır.

## Teslim dosyaları

| Dosya | İçerik |
| --- | --- |
| [Koc.json](Koc.json) | 13 düğümlü n8n akışı, dokuz soru ve yanıt kuralları |
| [Rapor.pdf](Rapor.pdf) | Problem, mimari, istem tasarımı, güvenlik, bulgular, etik ve gelecek çalışmalar |
| [Kilavuz.pdf](Kilavuz.pdf) | Kurulum, cevap anahtarı, kabul denemeleri ve sorun giderme |
| [Makale.docx](Makale.docx) | Raporun düzenlenebilir, Türkçe akademik sürümü |
| [Profil.csv](Profil.csv) | Beş sütunlu boş deneme tablosu |
| [Canli_Testler.md](Canli_Testler.md) | Sürümlere göre canlı gözlemler ve sınırlar |
| [test.cjs](test.cjs) ve [Testler.txt](Testler.txt) | Tekrarlanabilir yerel kontroller ve beklenen çıktı |
| [Sunum.pptx](Sunum.pptx) | Ders sunumu ve konuşmacı notları |

## Öğrenme akışı

```mermaid
flowchart TD
    A[Kod ve düzey] --> B[Sheets profilini oku]
    B --> C[Soru seç ve ilk yanıtı al]
    C --> D[Cevap anahtarıyla karşılaştır]
    D --> E[OpenAI ile ipucu adımı öner]
    E --> F[İzinli veya yerel ipucunu göster]
    F --> G[İkinci yanıtı kontrol et ve hedef belirle]
    G --> H{Kayıt uygun mu?}
    H -->|Evet| I[Profili güncelle]
    I --> J[Özet ve kayıt durumu]
    H -->|Hayır| J
```

- **Mikro öğretim** için model bir ipucu türü önerir. Kod, önceden yazılmış ipucunu seçer. Yanıtları sabit anahtar değerlendirir.
- **Süreç izleme** iki denemedeki doğru alanları karşılaştırır. İki doğru bir üst düzeyi, iki yanlış bir alt düzeyi önerir. Diğer geçerli durumlarda düzey korunur.
- **Proaktif destek** öğrenci en az 72 saat sonra geri döndüğünde tek soruyla başlama önerisi verir. Oturum dışında mesaj göndermez.

## n8n kurulumu ve veri koruma

Yeni bir akışa Koc.json dosyasını aktarın. Yeni bir Google tablosunda **Profil** sekmesini [şablonla](Profil.csv) hazırlayın. İki Sheets düğümünde aynı deneme tablosunu seçip `TABLO_ID` değerini değiştirin. **Mikro öğretim** düğümünde JSON yanıtı destekleyen model ve OpenAI bağlantısı seçin. **Execute workflow** ile sınayın. API kullanımı ücretli olabilir.

Bağlantıları n8n Credentials alanında tutun. Demo kodları D01–D05 kimlik doğrulamaz. Gerçek öğrenci verisi kullanmayın. Güncel profil yalnız kod, düzey, zaman, durum ve soru kimliği içerir. Model çalışmazsa yerel ipucu devreye girer. Hatalı veya gelecekteki profil kaydı, okuma hatası ve geçersiz yanıt biçimi yazmayı engeller.

## Doğrulama

Proje klasöründe güvenilir dosyalarla `node test.cjs` çalıştırın. Node.js 26.14.0 ile **60/60** kontrol geçti. Betik n8n Code düğümlerini ve demo işlevlerini yerel olarak çalıştırır, Testler.txt dosyasını yeniler. Ağ erişimi gerekmez.

13 Aralık 2026 tarihinde v2 ile **iki canlı oturum** tamamlandı. İkinci oturumdaki HTTP 415 hatası form düğmesiyle yeniden gönderilince aşıldı. [Test kaydı](Canli_Testler.md) ve [kılavuzun 3. sayfası](Kilavuz.pdf) ayrıntıları açıklar. Sonuçlar teknik doğrulamayla sınırlıdır. Öğrenme kazanımı veya öğrenci başarısı ölçülmedi.

