# 3D maç görünümü

Mini Saha'nın 3D oyuncuları, stadyumu ve kameraları. Oyun motoru `public/index.html` içindedir; bu klasör yalnızca motorun durumunu okuyup çizer (`window.MINISAHA_3D`). WebGL2 yoksa veya bir şey ters giderse oyun 2D sahayla devam eder.

## Derleme

```bash
cd render3d
npm install
npm run build
```

`public/assets/players3d-<özet>.js` (modeller) ve `public/assets/match3d-<özet>.js` (çizici + three.js) üretilir, eski sürümler silinir ve `index.html` içindeki adresler yenilenir. Ardından `SHA256SUMS` güncellenmelidir.

| Dosya | İş |
| --- | --- |
| `src/main.js` | Oyunun kullandığı arayüz |
| `src/match.js` | Kamera, olaylar, seremoni, gol sevinci, tekrar, penaltılar, isimler, radar, kalite ayarı |
| `src/human.js` | Bir futbolcu: gövde, forma, saç, iskelet, malzemeler |
| `src/anim.js` | Koşu, şut, pas, kayma, uzanma, sevinç hareketleri |
| `src/looks.js` | Oyuncu görünümleri (ten, saç, sakal, boy) |
| `src/teams.js` | Forma renkleri ve desenleri |
| `src/kit.js` | Forma dokusu, isim ve numara |
| `src/stadium.js` | Çim, kale, tribün, ışık, reklam panoları |
| `src/viewer.js` | Geliştirme için model önizlemesi |
| `build_model.py` | `model/` dosyalarını MakeHuman verisinden üretir (yalnızca model değişince gerekir; Python, NumPy, Pillow) |

### Bir oyuncunun görünümünü değiştirmek

`src/looks.js` başındaki tabloda `ad kod` biçimindedir: ten (0–9), saç biçimi, saç rengi, sakal (0–9), boy (cm), ek özellikler. Örnek: `erling haaland 1tb0195LM`. Tabloda olmayan oyuncular kimliklerine, yaşlarına ve ülkelerine göre her zaman aynı kalan bir görünüm alır.

## Kaynaklar ve lisans

- Gövde, yüz, saç, kaş, göz, ten ve kumaş verisi: [MakeHuman](http://www.makehumancommunity.org/) topluluğu, CC0 1.0 (kamu malı).
- [three.js](https://threejs.org/) 0.172, MIT lisansı, © 2010–2025 three.js authors.
- Derlemede: [esbuild](https://esbuild.github.io/) ve [meshoptimizer](https://github.com/zeux/meshoptimizer), MIT lisansı.

Yüzler tarama veya fotoğraf değildir; genel özelliklerle hazırlanmış benzetmelerdir. Formalarda yalnızca renk ve desen vardır; arma, sponsor ve üretici logosu kullanılmaz.
