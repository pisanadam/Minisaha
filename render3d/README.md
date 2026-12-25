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
| `src/anim.js` | Hareketler: kayıtların hıza göre harmanı, yatış, bakış, yere basma; kaleci uzanışı, kayma ve sevinçler |
| `src/motion.json` | Hareket kayıtlarından üretilen klipler (`motion/convert.py`) |
| `src/poster.js` | Menü afişindeki oyuncu portreleri |
| `src/looks.js` | Oyuncu görünümleri (ten, saç, sakal, boy) |
| `src/teams.js` | Forma renkleri ve desenleri |
| `src/kit.js` | Forma dokusu, isim ve numara |
| `src/stadium.js` | Çim, kale, tribün ve seyirciler, çatı, dev ekranlar, yedek kulübeleri, ışık, gökyüzü, panolar |
| `src/viewer.js` | Geliştirme için model önizlemesi |
| `build_model.py` | `model/` dosyalarını MakeHuman verisinden üretir (yalnızca model değişince gerekir; Python, NumPy, Pillow) |

### Bir oyuncunun görünümünü değiştirmek

`src/looks.js` başındaki tabloda `ad kod` biçimindedir: ten (0–9), saç biçimi, saç rengi, sakal (0–9), boy (cm), ek özellikler. Örnek: `erling haaland 1tb0195LM`. Tabloda olmayan oyuncular kimliklerine, yaşlarına ve ülkelerine göre her zaman aynı kalan bir görünüm alır.

### Hareketleri yeniden üretmek

`motion/convert.py`, BVH kayıtlarını oyunun iskeletine çevirir ve `src/motion.json` dosyasını yazar (Python, NumPy):

```bash
cd render3d/motion
python3 convert.py <bvh klasörü> ../src/motion.json
```

Kullanılan kayıtlar: 07_01, 09_01, 09_03, 09_05, 09_12, 10_02, 10_03, 10_05, 11_01, 16_35, 35_01, 35_17, 35_18, 82_08, 113_21, 127_05, 127_07, 127_08, 143_06.

Tribündeki seyirci resimleri (`model/crowd.webp`) oyunun kendi oyuncu modellerinden çizilmiştir: üstteki üç satır bekleyen, alkışlayan ve coşan on iki kişi; alttaki üç satır forma maskesi.

## Kaynaklar ve lisans

- Gövde, yüz, saç, kaş, göz, ten ve kumaş verisi: [MakeHuman](http://www.makehumancommunity.org/) topluluğu, CC0 1.0 (kamu malı).
- Koşu, vuruş, duruş, sıçrama ve bekleme hareketleri: "The data used in this project was obtained from mocap.cs.cmu.edu. The database was created with funding from NSF EIA-0196217." BVH dönüşümü: B. Hahne (cgspeed). Veri ürünlerde serbestçe kullanılabilir; ham verinin kendisi satılamaz.
- [three.js](https://threejs.org/) 0.172, MIT lisansı, © 2010–2025 three.js authors.
- Derlemede: [esbuild](https://esbuild.github.io/) ve [meshoptimizer](https://github.com/zeux/meshoptimizer), MIT lisansı.

Yüzler tarama veya fotoğraf değildir; genel özelliklerle hazırlanmış benzetmelerdir. Formalarda yalnızca renk ve desen vardır; arma, sponsor ve üretici logosu kullanılmaz.
