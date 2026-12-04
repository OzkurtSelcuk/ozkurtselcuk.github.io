# Selçuk Özkurt — Portfolyo

Junior backend geliştirici olarak kişisel portfolyo sitem. Projelerimi, deneyimimi ve iletişim bilgilerimi tek sayfada toplar.

🌐 **Canlı:** https://selcukozkurt.vercel.app/ · English: https://selcukozkurt.vercel.app/?lang=en

![Önizleme](img/og.png)

## İçerik

- **Projeler:** [BlindTrade](https://github.com/OzkurtSelcuk/blindtrade) (sunucuda çalışan oyun motoru, kimlik doğrulama, 46 test) ve [Nereyiz?](https://github.com/OzkurtSelcuk/nereyiz) (sunucuda süre ölçen hile koruması, günlük meydan okuma)
- **Deneyim:** stajlar (veri mühendisliği ve .NET backend)
- **Eğitim ve sertifikalar:** üniversite, sertifikalar ve yabancı diller
- **Yetenekler:** diller, backend, konular ve araçlar
- **İki dil:** Türkçe / English. Sağ üstteki düğmeyle ya da adrese `?lang=en` ekleyerek değişir; seçim tarayıcıda hatırlanır.

## Teknik

Çerçeve (framework) ve derleme adımı yok: sade HTML, CSS ve JavaScript.

| Dosya | Görevi |
|---|---|
| `index.html` | Sayfanın tamamı. Her metnin Türkçe ve İngilizcesi yan yana durur (`data-l="tr"` / `data-l="en"`). |
| `style.css` | Görünüm. Seçili dilde olmayan metinleri CSS gizler; mobil uyumlu. |
| `script.js` | Dil seçimi (adres parametresi → kayıtlı tercih → Türkçe), kaydırırken belirme animasyonu ve e-posta kopyalama. |
| `fonts/` | Inter yazı tipi. Google Fonts yerine sitenin kendi dosyalarından yüklenir; ziyaretçinin bilgisi dış sunucuya gitmez. |
| `img/` | Fotoğraf, proje ekran görüntüleri (WebP), paylaşım önizleme görseli (`og.png`) ve sekme simgesi. |

Dil değiştirmenin JavaScript'te metin sözlüğü yerine CSS ile yapılması bilinçli bir tercih: JavaScript çalışmasa bile sayfa Türkçe olarak eksiksiz görünür ve arama motorları iki dildeki içeriği de okuyabilir.

## Yerelde çalıştırma

```bash
python -m http.server 8000
```

Sonra tarayıcıda http://localhost:8000 adresini aç. (Ya da `index.html` dosyasına çift tıkla; bu sitede modül kullanılmadığı için doğrudan da açılır.)

## Yayın

`main` dalına yapılan her gönderim Vercel tarafından otomatik yayınlanır: https://selcukozkurt.vercel.app/

Eski adres `ozkurtselcuk.github.io` (GitHub Pages) da açık kalır ve ziyaretçiyi Vercel adresine yönlendirir. Böylece daha önce paylaşılmış linkler kırılmaz. Aynı kullanıcı altındaki diğer projeler (`/nereyiz/`, `/blindtrade/`) kendi repolarından yayınlandığı için bu yönlendirmeden etkilenmez.

## İletişim

- E-posta: selcukozkurt668@gmail.com
- LinkedIn: https://www.linkedin.com/in/selcukozkurt/
