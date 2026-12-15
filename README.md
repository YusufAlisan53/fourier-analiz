# Fourier Serisi ve Fourier Dönüşümü Analiz Uygulaması

**Canlı Uygulama:** https://yusufalisan53.github.io/fourier-analiz/

Seçilen veya formülü yazılan bir sinyalin Fourier serisini ve Fourier dönüşümünü tarayıcı üzerinde hesaplayıp çizen web aracı. Herhangi bir kütüphane ya da kurulum gerektirmez, doğrudan tarayıcıda çalışır.

![Uygulama Ekran Görüntüsü](screenshot.png)

## Özellikler

- **Hazır Sinyaller:** Kare dalga, üçgen dalga, testere dişi, yarım dalga doğrultulmuş sinüs ve sinüs + kosinüs toplamı.
- **Özel Formül Girişi:** `t`, `A`, `f`, `pi`, `sin`, `cos`, `tan`, `exp`, `abs`, `sqrt` ifadeleriyle özel sinyal tanımlama.
- **Anlık Güncelleme:** Genlik ($A$), temel frekans ($f_0$) ve harmonik sayısı ($N$, 1–50 arası) değiştirildiğinde grafikler ve katsayı tablosu anında yenilenir.
- **Akıllı Eksen Ölçekleme:** Düşük frekanslarda sabit zaman penceresinde dalga sayısı değişimi görünür. Yüksek frekanslarda (6 Hz üstü) grafiğin sıkışmaması için 3 periyot gösterilir ve zaman ekseni otomatik olarak `ms` birimine geçer.
- **Katsayı Tablosu:** Periyot ($T$), açısal frekans ($\omega_0$), DC bileşen ($a_0$) ve seçilen $N$ değerine kadar tüm $a_n$, $b_n$, $|c_n|$ değerleri listelenir.

## Kullanılan Bağıntılar

**Trigonometrik Fourier Serisi**

$$x(t) = a_0 + \sum_{n=1}^{N} \left[ a_n \cos(n\omega_0 t) + b_n \sin(n\omega_0 t) \right]$$

$$a_0 = \frac{1}{T}\int_{0}^{T} x(t)\,dt, \qquad a_n = \frac{2}{T}\int_{0}^{T} x(t)\cos(n\omega_0 t)\,dt, \qquad b_n = \frac{2}{T}\int_{0}^{T} x(t)\sin(n\omega_0 t)\,dt$$

**Fourier Dönüşümü**

$$X(f) = \int_{-\infty}^{\infty} x(t)\,e^{-j2\pi f t}\,dt$$

Dönüşüm sonucu karmaşık değerli olduğu için genlik spektrumu $|X(f)|$ ve faz spektrumu $\angle X(f)$ ayrı grafiklerde gösterilir.

## Çalıştırma

Depoyu indirdikten sonra `index.html` dosyasını herhangi bir tarayıcıda açmanız yeterlidir.

## Dosyalar

- `index.html` — Sayfa yapısı ve kontroller
- `style.css` — Arayüz stilleri
- `app.js` — Sinyal üretimi, Fourier serisi/dönüşümü hesaplamaları ve Canvas çizimleri
