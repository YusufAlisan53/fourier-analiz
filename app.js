const turEl = document.getElementById("sinyalTuru");
const genlikEl = document.getElementById("genlik");
const frekansEl = document.getElementById("frekans");
const sliderEl = document.getElementById("harmonikSlider");
const harmonikEl = document.getElementById("harmonikSayi");
const formulEl = document.getElementById("ozelFormul");
const ozelAlanEl = document.getElementById("ozelAlan");
const hataEl = document.getElementById("hataKutusu");

// Ozel formul derleme
function ozelFonksiyonOlustur(ifade) {
  const temiz = ifade.trim().replace(/\^/g, "**");
  if (!temiz || /[^0-9a-zA-Z_+\-*/().,\s]/.test(temiz)) {
    throw new Error("Geçersiz formül ifadesi.");
  }
  const fn = new Function(
    "t", "A", "f", "pi", "sin", "cos", "tan", "exp", "sqrt", "abs", "sign",
    "return (" + temiz + ");"
  );
  return (t, A, f0) => fn(t, A, f0, Math.PI, Math.sin, Math.cos, Math.tan, Math.exp, Math.sqrt, Math.abs, Math.sign);
}

// Giris sinyali uretimi
function sinyalDegeri(tur, t, A, f0, ozelFn) {
  const T = 1 / f0;
  const faz = (((t % T) + T) % T) / T;

  if (tur === "kare") return faz < 0.5 ? A : -A;
  if (tur === "ucgen") return A * (1 - 4 * Math.abs(faz - 0.5));
  if (tur === "testere") return A * (2 * faz - 1);
  if (tur === "yarim_sinus") {
    const s = A * Math.sin(2 * Math.PI * f0 * t);
    return s > 0 ? s : 0;
  }
  if (tur === "karisik") {
    return A * Math.sin(2 * Math.PI * f0 * t) + 0.5 * A * Math.cos(6 * Math.PI * f0 * t);
  }
  return ozelFn(t, A, f0);
}

// Fourier serisi hesabi
function fourierSerisiHesapla(tur, A, f0, N, tDizi, ozelFn) {
  const T = 1 / f0;
  const w0 = 2 * Math.PI * f0;
  const M = 1000;
  const dt = T / M;

  const tPer = [];
  const xPer = [];
  let toplamX = 0;
  for (let i = 0; i < M; i++) {
    const t = (i + 0.5) * dt;
    const x = sinyalDegeri(tur, t, A, f0, ozelFn);
    tPer.push(t);
    xPer.push(x);
    toplamX += x;
  }

  const a0 = toplamX / M;
  const anList = [];
  const bnList = [];
  const yaklasim = new Array(tDizi.length).fill(a0);

  for (let n = 1; n <= N; n++) {
    let topCos = 0;
    let topSin = 0;
    for (let i = 0; i < M; i++) {
      const aci = n * w0 * tPer[i];
      topCos += xPer[i] * Math.cos(aci);
      topSin += xPer[i] * Math.sin(aci);
    }
    const an = (2 * topCos) / M;
    const bn = (2 * topSin) / M;
    anList.push(an);
    bnList.push(bn);

    for (let j = 0; j < tDizi.length; j++) {
      const aci = n * w0 * tDizi[j];
      yaklasim[j] += an * Math.cos(aci) + bn * Math.sin(aci);
    }
  }
  return { a0, anList, bnList, yaklasim };
}

// Fourier donusumu hesabi
function fourierDonusumuHesapla(tur, A, f0, fSinir, ozelFn) {
  const sure = 4 / f0;
  const M = 256;
  const dt = sure / M;

  const tOrnek = [];
  const xOrnek = [];
  for (let k = 0; k < M; k++) {
    const t = -sure / 2 + (k + 0.5) * dt;
    tOrnek.push(t);
    xOrnek.push(sinyalDegeri(tur, t, A, f0, ozelFn));
  }

  const df = 1 / sure;
  const maxAdim = Math.min(80, Math.ceil(fSinir / df));
  const frekanslar = [];
  const genlik = [];
  const faz = [];
  let maxG = 0;

  for (let m = -maxAdim; m <= maxAdim; m++) {
    const f = m * df;
    let re = 0;
    let im = 0;
    for (let k = 0; k < M; k++) {
      const aci = 2 * Math.PI * f * tOrnek[k];
      re += xOrnek[k] * Math.cos(aci);
      im -= xOrnek[k] * Math.sin(aci);
    }
    re /= M;
    im /= M;
    const g = Math.hypot(re, im);
    if (g > maxG) maxG = g;
    frekanslar.push(f);
    genlik.push(g);
    faz.push((Math.atan2(im, re) * 180) / Math.PI);
  }

  const esik = maxG > 0 ? 0.002 * maxG : 1e-6;
  for (let i = 0; i < faz.length; i++) {
    if (genlik[i] < esik) faz[i] = 0;
  }
  return { frekanslar, genlik, faz, maxG };
}

function eksenFormat(deger, aralik) {
  if (Math.abs(deger) < 1e-9) return "0";
  if (aralik >= 80) return Math.round(deger).toString();
  if (aralik >= 8) return Number(deger.toFixed(1)).toString();
  if (aralik >= 0.4) return Number(deger.toFixed(2)).toString();
  return Number(deger.toFixed(3)).toString();
}

// Grafik cizimi
function grafikCiz(canvasId, ayar) {
  const canvas = document.getElementById(canvasId);
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth || 800;
  const H = canvas.clientHeight || 205;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);

  const sol = 58, sag = 16, ust = 12, alt = 32;
  const alanW = W - sol - sag;
  const alanH = H - ust - alt;
  const xAralik = ayar.xMax - ayar.xMin;
  const yAralik = ayar.yMax - ayar.yMin;
  const mapX = (x) => sol + ((x - ayar.xMin) / xAralik) * alanW;
  const mapY = (y) => ust + (1 - (y - ayar.yMin) / yAralik) * alanH;

  ctx.strokeStyle = "#e2e8f0";
  ctx.font = "11px Segoe UI, Arial, sans-serif";
  ctx.fillStyle = "#475569";

  for (let i = 0; i <= 8; i++) {
    const xv = ayar.xMin + (i / 8) * xAralik;
    const px = mapX(xv);
    ctx.beginPath(); ctx.moveTo(px, ust); ctx.lineTo(px, ust + alanH); ctx.stroke();
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText(eksenFormat(xv, xAralik), px, ust + alanH + 5);
  }

  const yListe = ayar.yDegerler || [0, 1, 2, 3, 4].map((i) => ayar.yMin + (i / 4) * yAralik);
  for (const yv of yListe) {
    const py = mapY(yv);
    ctx.beginPath(); ctx.moveTo(sol, py); ctx.lineTo(sol + alanW, py); ctx.stroke();
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText(eksenFormat(yv, yAralik), sol - 6, py);
  }

  ctx.strokeStyle = "#94a3b8";
  if (ayar.yMin <= 0 && ayar.yMax >= 0) {
    ctx.beginPath(); ctx.moveTo(sol, mapY(0)); ctx.lineTo(sol + alanW, mapY(0)); ctx.stroke();
  }
  if (ayar.xMin <= 0 && ayar.xMax >= 0) {
    ctx.beginPath(); ctx.moveTo(mapX(0), ust); ctx.lineTo(mapX(0), ust + alanH); ctx.stroke();
  }
  ctx.strokeStyle = "#64748b";
  ctx.strokeRect(sol, ust, alanW, alanH);

  ctx.save();
  ctx.beginPath(); ctx.rect(sol, ust, alanW, alanH); ctx.clip();
  for (const s of ayar.seriler) {
    ctx.beginPath();
    ctx.strokeStyle = s.renk;
    ctx.lineWidth = s.kalinlik || 1.7;
    ctx.setLineDash(s.kesikli ? [6, 4] : []);
    for (let i = 0; i < s.x.length; i++) {
      const px = mapX(s.x[i]), py = mapY(s.y[i]);
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.restore();

  ctx.fillStyle = "#334155";
  ctx.textAlign = "center"; ctx.textBaseline = "bottom";
  ctx.fillText(ayar.xEtiket, sol + alanW / 2, H - 2);
  ctx.save();
  ctx.translate(10, ust + alanH / 2); ctx.rotate(-Math.PI / 2);
  ctx.textBaseline = "top"; ctx.fillText(ayar.yEtiket, 0, 0);
  ctx.restore();
}

function temizSayi(v, basamak) {
  return Math.abs(v) < 5e-4 ? (0).toFixed(basamak) : v.toFixed(basamak);
}

function periyotYaz(T) {
  if (T < 0.01) return (T * 1000).toFixed(2) + " ms";
  if (T < 0.1) return (T * 1000).toFixed(1) + " ms";
  return T.toFixed(3) + " sn";
}

// Ana hesaplama ve guncelleme
function hesaplaVeCiz() {
  hataEl.style.display = "none";
  if (genlikEl.value.trim() === "" || frekansEl.value.trim() === "" || harmonikEl.value.trim() === "") {
    return;
  }

  const tur = turEl.value;
  const A = parseFloat(genlikEl.value);
  const f0 = parseFloat(frekansEl.value);
  const N = parseInt(harmonikEl.value, 10);

  if (!Number.isFinite(A) || A <= 0) {
    hataEl.textContent = "Genlik (A) sıfırdan büyük olmalıdır.";
    hataEl.style.display = "block";
    return;
  }
  if (!Number.isFinite(f0) || f0 <= 0 || f0 > 100000 || !Number.isInteger(N) || N < 1 || N > 50) {
    hataEl.textContent = "Frekans 0-100000 Hz, harmonik sayısı 1-50 arası olmalıdır.";
    hataEl.style.display = "block";
    return;
  }

  let ozelFn = null;
  if (tur === "ozel") {
    try { ozelFn = ozelFonksiyonOlustur(formulEl.value); }
    catch (err) { hataEl.textContent = err.message; hataEl.style.display = "block"; return; }
  }

  const T = 1 / f0;
  const tSon = (f0 >= 1 && f0 <= 6) ? 1.0 : 3.0 * T;
  const msGoster = tSon < 0.1;
  const zamanCarpan = msGoster ? 1000 : 1;

  const tDizi = [];
  const tGosterim = [];
  const xDizi = [];
  for (let i = 0; i < 800; i++) {
    const t = (i / 799) * tSon;
    tDizi.push(t);
    tGosterim.push(t * zamanCarpan);
    xDizi.push(sinyalDegeri(tur, t, A, f0, ozelFn));
  }

  const seri = fourierSerisiHesapla(tur, A, f0, N, tDizi, ozelFn);
  const fSinir = (f0 >= 1 && f0 <= 4) ? 24 : 10 * f0;
  const dft = fourierDonusumuHesapla(tur, A, f0, fSinir, ozelFn);

  document.getElementById("degerT").textContent = periyotYaz(T);
  document.getElementById("degerW0").textContent = (2 * Math.PI * f0).toFixed(1) + " rad/s";
  document.getElementById("degerA0").textContent = temizSayi(seri.a0, 4);
  document.getElementById("degerN").textContent = N;
  document.getElementById("lejantSeri").textContent = "Fourier Serisi (N=" + N + ")";

  const govde = document.getElementById("katsayiGovde");
  govde.innerHTML = "";
  for (let i = 0; i < seri.anList.length; i++) {
    const an = seri.anList[i], bn = seri.bnList[i];
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${i + 1}</td><td>${temizSayi(an, 3)}</td><td>${temizSayi(bn, 3)}</td><td>${temizSayi(Math.hypot(an, bn), 3)}</td>`;
    govde.appendChild(tr);
  }

  const tepeZaman = Math.max(A, ...xDizi.map(Math.abs), ...seri.yaklasim.map(Math.abs));
  const yLimZaman = Math.max(2.5, tepeZaman * 1.2);
  const yLimSpek = Math.max(1.5, dft.maxG * 1.2);

  grafikCiz("canvasZaman", {
    xMin: 0, xMax: tSon * zamanCarpan, yMin: -yLimZaman, yMax: yLimZaman,
    xEtiket: msGoster ? "Zaman t (ms)" : "Zaman t (sn)",
    yEtiket: "Genlik",
    seriler: [
      { x: tGosterim, y: xDizi, renk: "#1d4ed8", kalinlik: 1.8 },
      { x: tGosterim, y: seri.yaklasim, renk: "#dc2626", kalinlik: 1.7, kesikli: true }
    ]
  });

  grafikCiz("canvasGenlik", {
    xMin: -fSinir, xMax: fSinir, yMin: 0, yMax: yLimSpek,
    xEtiket: "Frekans f (Hz)", yEtiket: "|X(f)|",
    seriler: [{ x: dft.frekanslar, y: dft.genlik, renk: "#0f766e", kalinlik: 1.7 }]
  });

  grafikCiz("canvasFaz", {
    xMin: -fSinir, xMax: fSinir, yMin: -190, yMax: 190,
    yDegerler: [-180, -90, 0, 90, 180],
    xEtiket: "Frekans f (Hz)", yEtiket: "Faz (Derece)",
    seriler: [{ x: dft.frekanslar, y: dft.faz, renk: "#7c3aed", kalinlik: 1.5 }]
  });
}

turEl.addEventListener("change", () => {
  ozelAlanEl.style.display = turEl.value === "ozel" ? "block" : "none";
  hesaplaVeCiz();
});
genlikEl.addEventListener("input", hesaplaVeCiz);
frekansEl.addEventListener("input", hesaplaVeCiz);
formulEl.addEventListener("input", hesaplaVeCiz);
sliderEl.addEventListener("input", () => { harmonikEl.value = sliderEl.value; hesaplaVeCiz(); });
harmonikEl.addEventListener("input", () => { sliderEl.value = harmonikEl.value; hesaplaVeCiz(); });
document.getElementById("btnHesapla").addEventListener("click", hesaplaVeCiz);
document.getElementById("btnSifirla").addEventListener("click", () => {
  turEl.value = "kare"; genlikEl.value = "1"; frekansEl.value = "2";
  sliderEl.value = "7"; harmonikEl.value = "7"; ozelAlanEl.style.display = "none";
  hesaplaVeCiz();
});

window.addEventListener("resize", hesaplaVeCiz);
window.addEventListener("load", hesaplaVeCiz);
