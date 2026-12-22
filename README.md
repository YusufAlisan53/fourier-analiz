<div align="center">

<img src="docs/hero-banner.svg" alt="Fourier Analiz — Etkileşimli Fourier Serisi ve Dönüşümü Simülatörü" width="100%" />

<br /><br />

[![Canlı Uygulama](https://img.shields.io/badge/CANLI_UYGULAMA-yusufalisan53.github.io/fourier--analiz-2563EB?style=for-the-badge&logo=githubpages&logoColor=white)](https://yusufalisan53.github.io/fourier-analiz/)

<br />

![JavaScript](https://img.shields.io/badge/Vanilla_JS-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111827)
![HTML5 Canvas](https://img.shields.io/badge/HTML5-Canvas_2D-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Responsive-1572B6?style=for-the-badge)
![Zero Dependencies](https://img.shields.io/badge/Bağımlılık-0_Kütüphane-10B981?style=for-the-badge)
![Harmonik](https://img.shields.io/badge/Harmonik-1--50_Canlı-8B5CF6?style=for-the-badge)

<p>
  <strong>Seçilen hazır dalgaların veya özel <code>x(t)</code> formüllerinin Fourier serisini, genlik spektrumunu ve faz spektrumunu hiçbir kütüphane gerektirmeden tarayıcıda gerçek zamanlı hesaplayıp çizen analiz aracı.</strong>
</p>

<p>
  <a href="https://yusufalisan53.github.io/fourier-analiz/"><strong>🚀 Canlı Uygulama</strong></a> &nbsp;·&nbsp;
  <a href="#-öne-çıkanlar"><strong>Öne Çıkanlar</strong></a> &nbsp;·&nbsp;
  <a href="#-kullanılan-bağıntılar"><strong>Matematiksel Model</strong></a> &nbsp;·&nbsp;
  <a href="#-sistem-mimarisi"><strong>Mimari</strong></a> &nbsp;·&nbsp;
  <a href="#-hızlı-çalıştırma"><strong>Çalıştırma</strong></a>
</p>

<br />

<img src="screenshot.png" alt="Fourier Serisi ve Fourier Dönüşümü Analiz Uygulaması" width="100%" />
<sub><strong>Canlı Simülatör</strong> — Zaman bölgesi yaklaşımı, genlik spektrumu <code>|X(f)|</code>, faz spektrumu <code>∠X(f)</code> ve harmonik katsayı tablosu</sub>

</div>

<br />

## ✨ Öne Çıkanlar

<table>
  <tr>
    <td width="33.3%" valign="top">
      <h3>〰️ 5 Hazır Dalga + Özel Formül</h3>
      <p><strong>Kare, üçgen, testere dişi, yarım dalga sinüs, sinüs+kosinüs</strong> veya <code>t, A, f, pi, sin, cos, tan, exp, abs, sqrt, sign</code> ifadeleriyle kendi <code>x(t)</code> sinyalinizi anında tanımlayın.</p>
    </td>
    <td width="33.3%" valign="top">
      <h3>🎚️ Canlı Harmonik &amp; Akıllı Ölçek</h3>
      <p>Genlik (<code>A</code>), temel frekans (<code>f0</code>) ve harmonik sayısı (<code>N = 1–50</code>) değiştiğinde tüm grafikler anında yenilenir; <strong>6 Hz üzerinde</strong> zaman ekseni otomatik <code>ms</code> birimine ve 3 periyoda geçer.</p>
    </td>
    <td width="33.3%" valign="top">
      <h3>📐 Tam Katsayı &amp; Spektrum Analizi</h3>
      <p>Periyot (<code>T</code>), açısal frekans (<code>ω0</code>), DC bileşen (<code>a0</code>) ile her harmonik için <strong><code>a_n</code>, <code>b_n</code>, <code>|c_n|</code></strong> değerleri ve <strong><code>|X(f)|</code> / <code>∠X(f)</code></strong> grafikleri eşzamanlı hesaplanır.</p>
    </td>
  </tr>
</table>

<br />

## 📐 Kullanılan Bağıntılar

**Trigonometrik Fourier Serisi**

$$x(t) = a_0 + \sum_{n=1}^{N} \left[ a_n \cos(n\omega_0 t) + b_n \sin(n\omega_0 t) \right]$$

$$a_0 = \frac{1}{T}\int_{0}^{T} x(t)\,dt, \qquad a_n = \frac{2}{T}\int_{0}^{T} x(t)\cos(n\omega_0 t)\,dt, \qquad b_n = \frac{2}{T}\int_{0}^{T} x(t)\sin(n\omega_0 t)\,dt$$

**Fourier Dönüşümü**

$$X(f) = \int_{-\infty}^{\infty} x(t)\,e^{-j2\pi f t}\,dt$$

<sub>Dönüşüm sonucu karmaşık değerli olduğu için genlik spektrumu $|X(f)|$ ve derece cinsinden faz spektrumu $\angle X(f)$ ayrı Canvas grafiklerinde çizilir.</sub>

<br />

## 🏗️ Sistem Mimarisi

<div align="center">
  <img src="docs/architecture.svg" alt="Fourier Analiz Sistem Mimarisi" width="100%" />
</div>

<br />

## ⚡ Hızlı Çalıştırma

Kurulum yapmadan tarayıcıda hemen açmak için 👉 **[yusufalisan53.github.io/fourier-analiz](https://yusufalisan53.github.io/fourier-analiz/)**

```bash
# Yerel çalıştırma (hiçbir bağımlılık veya sunucu gerekmez)
git clone https://github.com/YusufAlisan53/fourier-analiz.git
cd fourier-analiz
# index.html dosyasını herhangi bir tarayıcıda açmanız yeterlidir
```

<table>
  <thead>
    <tr>
      <th width="25%" align="left">Dosya</th>
      <th width="75%" align="left">Görev</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><code>index.html</code></td><td>Sayfa düzeni, parametre kontrolleri, katsayı tablosu ve 3 Canvas alanı</td></tr>
    <tr><td><code>style.css</code></td><td>Duyarlı (responsive) arayüz stilleri ve grafik kartı tasarımı</td></tr>
    <tr><td><code>app.js</code></td><td>Sinyal/formül üretici, sayısal Fourier serisi &amp; dönüşümü ve Canvas çizim motoru</td></tr>
  </tbody>
</table>

<br />

<div align="center">
  <sub>Saf JavaScript + HTML5 Canvas · Sıfır Harici Kütüphane · Geliştiren: <strong>Yusuf Talha Alişan</strong></sub>
</div>
