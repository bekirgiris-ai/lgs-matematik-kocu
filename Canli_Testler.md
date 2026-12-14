# Yalıtılmış n8n denemeleri

14 Aralık 2026 • n8n 2.42.6 • Yerel Docker • Kurgusal deneme kodları

## Öğrenci yolu

Yeni ve geçici bir n8n örneğine akış içe aktarıldı, yayımlandı ve yerel webhook’a sıralı POST istekleri gönderildi. Test kopyasının sabit bir iş akışı kimliği vardı. Kişisel bağlantı eklenmedi. Panelin gerçek öğrenci kullanımına uygunluğu ölçülmedi.

| Adım | Gözlem |
|---|---|
| D02, üslü ifadeler 20/12/6/2, denklemler 20/18/2/0 | İki satır kalıcı olarak okundu. Koç üslü ifadeleri seçti. Sayılar toplam, doğru, yanlış ve boş sırasındadır. |
| Soru isteği | 2³ × 2² açıldı. |
| 10 girildi | Math.js ile kontrol yapıldı. OpenAI hesabı olmayan ortamda “Tabanlar aynı. Üsleri topla.” yerel ipucu geldi. |
| 32 girildi | Math.js ile kontrol edildi. “İpucuyla düzeldi” kaydedildi. Hedef ipucusuz 3 benzer soru oldu. |
| Yeni okuma | Soru kapalı, iki haftalık konu kaydı ve düzeltilen tanı sonucu görüldü. |
| Ara ve devam | Ara sırasında etkin hedef kayboldu. Devam seçilince hedef geri geldi. |
| 20/13/6/2 | Toplam 21 olduğu için doğrulama uyarısı döndü. |

## Zamanlayıcı yolu

Ayrı bir test kopyasında zamanlayıcı 15 saniyede bir çalıştırıldı ve karar anı 15 Ocak 2027 saat 18.00 olarak benzetildi. D01 için denklem kaydı ve yanıtı verildikten sonra zamanlayıcı güncel hafta kaydı olmadığını saptadı. Günlükte önce S1, sonraki taramada 44 saat sınırı nedeniyle Bekle görüldü. Bu gözlem hızlandırılmıştır. Teslim akışında tarama her saat başındadır ve gerçek sistem saati kullanılır.

## Sınırlar ve düzeltmeler

- İlk kopyada Math.js isteği 4,8 saniyede zaman aşımına uğradı. Yerel anahtar devreye girdi. Son kopyada süre 14 saniyeye çıkarıldı ve D04 ile D02 denemelerinde dış servis kullanıldı.
- D04 için aralıksız okuma isteği bir kez önceki durumu döndürdü. Sonraki istekte yeni kayıt göründü. Panelde yazma sonrasında bir saniye beklendi. D02 denemesinde 1,25 saniye arayla güncel kayıt okundu. Bu önlem eşzamanlılık garantisi vermez.
- Canlı OpenAI yanıtı, gerçek e-posta gönderimi ve bir hafta boyunca kesintisiz çalışma sınanmadı. Öğrenci başarısında gelişim iddiası yoktur. [Yerel sınamalar](Testler.txt) ayrı raporlanmıştır.
