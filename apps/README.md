# Windows ve Android uygulaması

İkisi de `public/` klasörünü olduğu gibi içine alır (`copy-game.mjs`) ve çevrim dışı sürüm olarak açar: hızlı maç ve kariyer internetsiz çalışır, çevrimiçi maç yalnızca sitededir. Oyun değişince yeniden derlemek yeterlidir; çıktı dosyaları depoya konmaz.

## Windows: `Mini-Saha.exe`

Electron ile tek dosyalık, kurulumsuz program (64 bit, Windows 10 ve üstü). Kayıtlar `%APPDATA%\Mini Saha` içindedir. **F11** tam ekran.

```bash
cd apps/windows && npm ci && npm run build   # dist/Mini-Saha.exe (sıkıştırma birkaç dakika sürer)
```

Linux'ta derlenir. Program kod imzalı değildir; Windows SmartScreen ilk açılışta uyarır.

## Android: `Mini-Saha.apk`

Sistemin WebView'ini kullanan küçük bir uygulama (Android 7 ve üstü). İnternet izni yoktur. 3D görünüm için WebView/Chrome 103+ gerekir, eskisinde 2D saha açılır. Geri tuşu maçı duraklatır, ana menüde iki kez basınca çıkar.

```bash
export ANDROID_HOME=…            # platforms;android-35 ve build-tools;35.0.0
export MINISAHA_KEYSTORE=…/mini-saha.jks MINISAHA_KEYPASS=…
apps/android/build.sh            # dist/Mini-Saha.apk
```

Her sürüm **aynı anahtarla** imzalanmalı ve `AndroidManifest.xml` içindeki `versionCode` artmalıdır; yoksa telefon güncellemeyi kabul etmez. Anahtar depoya konmaz.
