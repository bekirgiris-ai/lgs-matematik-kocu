# Canlı testler • 13 Aralık 2026

## Sürüm 2 • Dokuz soruluk akış

Edge üzerinde ayrı bir n8n test akışı ve dönem projesine ayrılmış Google Sheets deneme tablosu kullanıldı. Akış yayımlanmadı. D04 kurgusal bir test kodudur.

| Oturum | Girdi | Ekranda gözlenen |
| --- | --- | --- |
| 1 | D04, Kolay, K2, Fark, 36 ve 14 | Ara toplam tanındı. “Üç günün toplamını doğru buldun. 50 ile bu toplamın farkını al.” ipucu görüldü. Özet “Düzeldi”, 0’dan 1’e eşleşme, hedef 1/3 ve “Profil kaydedildi” gösterdi. |
| 2 | D04, Otomatik, K3, Fark, 39 ve 39 | Önceki düzey 1/3 olarak okundu ve fidan sorusu açıldı. İlk yanıtta 120’ye ulaşma kontrolü istendi. İkinci yanıtın ardından “İki doğru”, hedef 2/3 ve “Profil kaydedildi” görüldü. |

İkinci oturumdaki son gönderim ilk seferde HTTP 415 (Expected multipart/form-data) döndürdü. Akış hâlâ çalışırken aynı forma geri dönüldü, 39 değeri kontrol edildi ve “Gelişimimi göster” düğmesine tıklandı. Ardından özet ve kayıt onayı görüldü. Hatanın nedeni kesinleştirilmedi.

Canlı gözlemler iki form oturumuna dayanır. İlk kaydın okunduğu bir sonraki formdan doğrulandı. İkinci kaydın onayı özet ekranından alındı. Dokuz sorunun tümünü kapsayan yerel kontroller, 71 ve 72 saat sınırı, bozuk profil ve servis hatası örnekleri [Testler.txt](Testler.txt) dosyasındadır. Canlı ortamda kesinti oluşturulmadı.

## Sürüm 1 • Üç soruluk önceki akış


Yerel n8n test formu, OpenAI ve ayrı Google Sheets Profil sekmesi kullanıldı. Aşağıdaki kodlar kurgusaldır.

| Deneme | Gözlem |
|---|---|
| Google oturumu geçersiz | Okuma hatası öğrenciye bildirildi. OpenAI kur adımını döndürdü. Oturum özetinde kayıt atlandı. |
| Yazma hesabı eksik | Kayıt doğrulanamadı uyarısı alındı. Hesap ayrıca yazma düğümünde seçildi ve yeni oturum açıldı. |
| D01 kolay, 14 → 14 | Profil ilk kez kaydedildi. Hedef 2/3 oldu. |
| D01 otomatik, 8,B,9 → 8,A,9 | O2 açıldı. 2/3 eşleşme 3/3 oldu. Düzey 2 kaldı ve aynı satır güncellendi. |
| D02 otomatik, 9 Aralık tarihli test verisi | Üç günlük ara uyarısı çıktı. Zor düzeydeki Z2 sorusu açıldı. |
| D02 geçersiz giriş, abc → 12,96,120,12 | Puan verilmedi. Kayıt atlandı. Önceki tarih ve düzey korundu. İlk çalıştırmada özet sekmesi erken kapatıldığı için bekleme elle durduruldu. Tekrarında başarı bildirimi görüldü. |
| D03, 36 → 14 | Yeniden açılan akışta K2 kaydı Düzeldi olarak yazıldı. Düzey 1 kaldı. |

### Test sonunda doğrudan tablodan doğrulanan değerler

| Kod | Düzey | Tarih (UTC) | Durum | Soru |
|---|---|---|---|---|
| D01 | 2 | 2026-12-13T17:53:43.816Z | Düzeldi | O2 |
| D02 | 3 | 2026-12-09T09:00:00.000Z | İki doğru | O2 |
| D03 | 1 | 2026-12-13T17:55:13.039Z | Düzeldi | K2 |

D02 kaydı, ara uyarısını sınamak için önceden hazırlanmıştır. Örnek sonuçlar eğitimsel etkililik ölçümü değildir. 36 yanıtında koç bazen zaten hesaplanmış toplamı yeniden bulmayı önerdi. Bu ipucunun hangi durumda yararlı olduğu ayrıca değerlendirilmelidir.

