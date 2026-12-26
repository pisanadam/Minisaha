# Mini Saha

Telefon ve bilgisayarda çalışan HTML futbol oyunu. 5'e 5 / 11'e 11, yapay zekâ, otomatik kaleci, klavye tuş atamaları ve gömülü Türkçe erkek spiker içerir. Tek oyunculu maçlara ek olarak sunucu servisi kurulduğunda iki kişi çevrimiçi karşılaşabilir.

## Çevrimiçi eşleştirme

Ana menüde takımını seç, **Arkadaşlarla / çevrimiçi oyna** düğmesine bas ve oyuncu adını gir. **Host ol** ile en fazla 20 karakter başlık ve 50 karakter açıklamayla oda aç; arkadaşın **Hosta katıl** listesinden seni seçsin. **Rastgele eşleşme** diğer rastgele bekleyen oyuncuyu bulur; arkadaş odaları kuyruğa karışmaz. Rastgele sırada 5 ve 11 tercihi farklı oyuncular da eşleşebilir: sıraya önce girenin oyuncu sayısı teklif ekranında gösterilir. Boş arkadaş odaları maç kapasitesini tüketmez.

**Oyun bulundu!** ekranı kendi takımını, rakip takımını, rakibin oyuncu adını ve gerçek ilk 5 / ilk 11’i ad, mevki ve puanla gösterir. **Kabul et / İptal et** vardır. İki taraf kabul edene kadar maçın süresi ve fiziği başlamaz. Teklif 30 saniye geçerlidir; iptal veya zaman aşımında bekleyen diğer rastgele oyuncu tekrar sıraya alınır.

Oyuncu adı hesap değildir ve her sayfa yenilemede boşalır; derece ve istatistikler tarayıcıdaki anonim profile bağlıdır (aşağıya bakın). Aynı normalleştirilmiş ad sunucuda eşzamanlı kullanılamaz. Ayrılınca ad serbest kalır; beklenmedik kopuşta en geç 8 saniye içinde temizlenir. Host ayrılınca oda kapanır. Bağlantı isteği 10 saniyede zaman aşımına uğrar; beklerken **Ayrıl / iptal et** ile çıkılabilir.

Maçlar üç dakikadır; beraberlikte uzatma ve otomatik penaltılar vardır. İki ekran da kendi takımını soldan sağa hücum ederken gösterir. Sunucu 60 Hz fizik hesaplar ve 30 Hz durum yayınlar. Tarayıcılar durum üretmez; hareket ve tuş geçişlerini sürekli WebSocket üzerinden gönderir. Kısa dokunuşun basma/bırakma geçişi ve gerçek tutma gücü korunur; önceki HTTP yanıtı beklenmez. WebSocket açılamazsa SSE/HTTP yedeği kullanılır; bu yol daha fazla gecikme yapabilir. İnternet gecikmesi tamamen ortadan kalkmaz.

### Dereceli profil, sıralama, rövanş ve hızlı sohbet

- İlk çevrimiçi maçta tarayıcı rastgele bir profil kimliği ve gizli anahtar üretir (`localStorage`). Sunucu yalnızca anahtarın SHA-256 özetini, son kullanılan adı ve maç istatistiklerini `MINISAHA_DATA/profiles.json` dosyasında tutar; e-posta veya hesap yoktur. Tarayıcı verisi silinirse profil yeniden başlar.
- **Rastgele eşleşmeler derecelidir** (ELO, başlangıç 1000; ilk 10 maçta K=40, sonra 24). Arkadaş odaları galibiyet/beraberlik/mağlubiyet sayar, dereceyi değiştirmez. Süren maçtan ayrılan oyuncu hükmen kaybeder. Maç sonunda derece değişimi gösterilir.
- **Çok Oyunculu → Profil ve sıralama**: kendi derecen, sıran ve ilk 20 oyuncu.
- **Rövanş**: maç bitince iki oyuncu 30 saniye içinde **Rövanş iste**’ye basarsa aynı takımlarla, taraflar ve başlama vuruşu değişerek yeni maç hemen başlar. **Ana Menü** veya süre dolması oturumu kapatır.
- **Hızlı sohbet (💬)**: yalnızca sekiz hazır mesaj (“İyi oyun!”, “GG” …) gönderilir; serbest metin yoktur, 1,5 saniyede en fazla bir mesaj.

### Duraklatma ve oyuncu değişiklikleri

**Duraklat → Oyuncu değiştir** ile sahadan çıkacak oyuncuyu ve gerçek kadrodaki yedeği seç. Kadro kaynağı önceki sürümle aynıdır: 2026–27 kadroları; FC26 veya tahmini puanlar. FC27 / eFootball’dan yeni resmî veri çekildiği iddia edilmez.

- 11’e 11’de her takım 5 oyuncu değiştirebilir; çıkan oyuncu geri giremez. 5’e 5’te dönüşümlü değişiklik yapılabilir.
- Kaleci yerine kaleci, saha oyuncusu yerine saha oyuncusu seçilir. Giren oyuncu kendi adı ve puanıyla, tam enerjiyle gelir; skor ve zaman korunur. Değişiklikler gol sonrası santrada da korunur.
- Çevrimiçi duraklatma iki oyuncunun maçını birlikte durdurur. Yalnızca duraklatan kişi kendi takımını değiştirebilir veya maçı devam ettirebilir. 45 saniye sonunda oyun otomatik devam eder. Çevrimiçi simülasyon yoktur.
- Spiker çıkan ve giren oyuncuyu isimleriyle söyler; iki tarayıcı da aynı değişikliği görür.

### Saha görünümünde oyuncu değişiklikleri

Duraklatma ekranında ilk 5 / ilk 11, seçilen dizilişte saha üzerinde kartlarla görünür. Kartlarda isim, mevki, puan ve enerji gösterilir; çıkacak oyuncuyu kartına dokunarak seç. Aşağıdaki yedek kartlarında doğal/alternatif mevkiler ve puanlar yer alır. O mevkinin doğal veya yakın alternatiflerinde oynayan uygun yedekler önce sıralanır; en uygun seçenek **Önerilen** olarak işaretlenir. Mevki dışı oyuncular ayrıca belirtilir. Kaleci/saha uyumsuzluğu, 11’e 11 yeniden giriş ve değişiklik sınırı, çevrimiçi duraklatma sahibi kuralları korunur.

### Lig sezonu · 2026–27

Ana menüde **Lig sezonu** bölümünden ligini ve kulübünü seç. FC kariyer ekranı düzenini izleyen ayrı kulüp merkezi **Genel Bakış, Puan Tablosu, Fikstür, Kadro** sekmeleri içerir. Sonraki maç, sıra, puan ve hafta ana ekrandadır; puan tablosunda ülkenin iki ligi arasında geçiş yapılır.

Altı ülkenin üst ve ikinci ligleri: Süper Lig / Trendyol 1. Lig, Premier League / Championship, La Liga / Hypermotion, Serie A / Serie B, Bundesliga / 2. Bundesliga, Ligue 1 / Ligue 2. 2026–27 kadro anlık görüntülerinden çift devreli oyun fikstürü üretilir; gerçek resmî maç takvimi değildir. 18/20/22/24 takımlı ligler 34/38/42/46 haftadır.

**Maça çık** ile takımını 11’e 11 yönet veya duraklatıp simüle et. Normal lig maçında beraberlik korunur. Diğer maçlar gerçek kadroların bitiricilik, pas, savunma ve kaleci puanlarıyla simüle edilir. Sıralama puan, averaj ve atılan goldür; bu sade oyun kuralıdır.

Sezon sonunda yükselme/düşme ve ülkeye göre play-off/baraj sonuçları hesaplanıp kaydedilir. Türkiye, İngiltere, İspanya ve İtalya’da üç; Almanya/Fransa’da iki doğrudan değişim, baraj sonucuna göre üçüncü değişim vardır. Türkiye 3–7 ve İngiltere 2026–27’de 3–8 play-off modelidir. Play-off maçları otomatik simüle edilir, sonuçları merkezde gösterilir. İspanyol rezerv takımlar yükselmez. **Sonraki sezona geç** seçilen kulübü ve kadrosunu korur, yeni lig üyeleriyle yeni fikstür kurar. Alt lige düşsen de kariyer devam eder. İki kademeli kariyer üçüncü lige düşmeyi modellemez; resmî başa baş eşitlik, rezerv takım ana kulüp sınırlamaları ve alt kademelerin tamamı kapsam dışıdır.

Sezon bu tarayıcıda otomatik kaydedilir. Bitmemiş maçı bırakmak veya sayfayı yenilemek puan yazmaz; bitmiş maç tekrar puan yazmaz. Normal maç/çevrimiçi mod ayrıdır. Kontroller: `tests/league.cjs`, `tests/league-promotion.cjs`.

### Kalecinin elindeki top

Kaleci erişebildiği, tutmaya uygun topu yakalar; çok sert veya yetişilemeyen vuruşları otomatik garantiyle tutmaz. Top elindeyken klavye/joystick ile kendi ceza sahası içinde hareket edebilir; sınırların dışına çıkamaz, top elinde kalır ve rakip müdahale edemez. Kendi takımında pas alıcısını korner ve taçtaki gibi **sahadaki oyuncuya dokunarak** seç: ardından **Pas**. Seçilen oyuncunun çevresinde sarı halka görünür. Kaleci topu eliyle yüksekten seçilen hedefe atar; şut atmaz veya topu sürmez. Aynı davranış yerel ve çevrimiçi maçta kullanılır.

### Faul, serbest vuruş, penaltı, kartlar ve devre arası

- Topa değil adama giden ayakta/kayarak müdahaleler, araya giren gövdeye yapılan müdahaleler ve özellikle arkadan kaymalar faul olur. Yapay zekâ ve otomatik müdahalelerde de faul ihtimali vardır; top kapma puanı yüksek oyuncu daha az faul yapar.
- Faul yerinden **serbest vuruş** kullanılır; rakipler topa yaklaşamaz, kaleye yakın vuruşlarda 2–3 kişilik **baraj** kurulur ve en iyi bitirici topun başına geçer. Serbest vuruştan pas veya doğrudan şut çekilebilir.
- Ceza sahasındaki faul **penaltı**dır: atıcı penaltı noktasında, kaleci kalede, diğer herkes ceza sahası dışında bekler. İnsan atıcı yalnızca **Şut** kullanabilir; yön çubuğuyla köşe seçilir, kaleci aynı fizik modeliyle kurtarmaya çalışır ve dönen top oyunda kalır.
- **Sarı kart** müdahalenin sertliğine göre verilir; ikinci sarı kırmızıdır. Son adamın gol şansını faulle engellemesi kırmızı karta, arkadan sert kayma nadiren doğrudan kırmızıya yol açabilir. Kartlar oyuncunun üstünde, maç sonu istatistiğinde ve zaman çizelgesinde görünür.
- 11’e 11’de atılan oyuncunun yeri boş kalır, yerine oyuncu alınamaz ve takım eksikken diziliş değiştirilemez; takım 7 kişinin altına düşürülmez. 5’e 5’te futsal kuralı uygulanır: eksik takım 30 saniye veya gol yiyene kadar eksik oynar, sonra yedekten başka bir oyuncu girer; atılan oyuncu geri dönmez.
- Maçın yarısında **devre arası** verilir: oyun 2,4 saniye durur, oyuncular enerji toplar ve ikinci yarıya diğer takım başlar. Her ekran kendi takımını soldan sağa hücum ederken gösterdiği için kale değişimi yapılmaz.
- Bu kurallar ortak motorda olduğundan çevrimiçi maçta da aynı çalışır; iki tarayıcı kartları, eksik oyuncuyu ve duran topları aynı görür. Kontrol: `tests/fouls-cards.cjs`.

### 3.060 replik ve duygulu spiker

Olaylara göre seçilen **3.060 benzersiz replik** vardır. Faul, sarı/kırmızı kart, penaltı kararı ve devre arası için ayrı havuzlar eklendi. Gol, kurtarış, kaçan fırsat, baskı, son dakikalar ve oyuncu değişikliği ayrı havuzlardan seçilir. Golde daha canlı tempo ve ton, kaçan fırsatta daha düşük ton, yakın skorlu son anlarda daha fazla heyecan; isim ve değişiklik anonsunda açık ve sakin telaffuz kullanılır. Sıradan paslarda gol coşkusu uygulanmaz. Replik torbası ve bekleme aralıkları tekrar/üst üste konuşmayı azaltır.

**Spikerin tuttuğu taraf** menüsünde Tarafsız / Bizim takım / Rakip takım seçilebilir. Tek oyunculuda desteklediği takımın golüne sevinir, kaçan fırsatına üzülür; rakip golünde tonu düşer. Çok oyunculuda seçim devre dışıdır ve her zaman tarafsız anlatır. Çevrimiçi maçtan çıkınca kaydedilen tek oyunculu tercihi geri gelir.

146 yabancı oyuncu adı için Türkçe okunuş düzeltmeleri vardır; görünen gerçek isimler değişmez. Yeni replikler ve isimler, gömülü sesle aynı **Piper tr_TR-dfki-medium** modeliyle VPS’de üretilir ve MP3 önbelleğine alınır. 3.060 repliğin tümü önceden kaydedilmiş dosyalar değildir; eksik parçalar ilk kullanımda oluşturulur. Ses modeli ayrı işlemde ve tek CPU iş parçacığında çalışır. Telefona Türkçe ses kurulması gerekmez. GitHub Pages veya sunucusuz HTML’de yalnızca önceden gömülü kayıtlar tam çalışır; yeni sesler için çevrimiçi servis gerekir.

### Şut ve koşu temposu

- **Şut tuşunu tutma süresi vuruşu belirler.** Dokunup bırakmak yerden plase, yarıdan biraz fazlası sert ve yükselen şuttur; güç çubuğundaki yeşil bölge en iyi vuruştur. Sonuna kadar (kırmızı) tutulan şut üst direğe gidebilir veya auta çıkabilir.
- Yukarı/aşağı yön köşeyi seçer; yön verilmezse oyuncu kalecinin açık bıraktığı köşeye vurur. Doğru güçteki şut seçilen köşeye, direğin hemen içine gider; mesafe, yakındaki rakip, tam hızda koşmak ve kaleye ters durmak isabeti azaltır. Sonucu nişan, güç ve mesafe belirler: ortaya, cılız veya uzaktan vurulan şutu kaleci kurtarır, ceza sahasının içinden ve çizgisinden köşeye giden iyi şutta geç kalır. Çaprazdan vurulan orta güçteki şut falso alır; savunmacı gövdesiyle şutu kesebilir.
- Topsuz oyuncular yerindeyse durur, yakındaysa yürür, uzaksa koşar; yalnızca pres yapan, boştaki topa giden ve savunma arkasına kaçan oyuncu tam hıza çıkar. Senin oyuncun joystick tam itiliyken koşar, yaklaşık bir saniye sonra depara kalkar.
- Kamera son bölgede kaleyi kadraja alır ve şutu sonuna kadar izler.
- Kontrol: `tests/shooting-tempo.cjs`, `tests/shot-aim.cjs`.

### Topun izlenmesi

- Pas ve şutlar gözle izlenebilecek hızdadır; kaleci refleksleri aynı tempoya göre ayarlıdır. Top küçük ekranda belirli bir boyun altına düşmez, hızlıyken arkasında kısa bir iz bırakır, havadayken gölgesi ve düşeceği yer (sarı halka) görünür.
- Kamera topun gideceği yöne yumuşakça kayar, uzun paslarda hafifçe uzaklaşır.

### Savunmada oyuncu değişimi

- Otomatik seçim, topa en yakın oyuncuyu değil topa veya kaleyle rakibin arasına **en erken girebilecek** oyuncuyu verir: koşu yönü, hız, enerji, topun yolu, havadan topun düşeceği yer ve geçilmiş olmak hesaba katılır. Rakip pas verdiğinde top yoldayken alıcıyı karşılayacak oyuncuya geçer.
- İkili mücadeledeyken veya topa doğru koşarken seçim elinden alınmaz; iki yakın aday arasında gidip gelmez. Geçiş anında basılı duran yön yeni oyuncuyu ters yöne savurmaz.
- **Değiştir** (Q) başının üstünde boş üçgen olan oyuncuya geçer; art arda basınca sıradakilere ilerler, yön verirken basınca o yöndeki oyuncuyu öne alır.
- **Ayarlar → Savunmada oyuncu değişimi:** açık, yalnız boş ve havadan toplar, kapalı. Çevrimiçi maçta akıllı seçim her zaman açıktır.
- Kontrol: `tests/player-switch.cjs`.

### Kontrolcü (Xbox, PlayStation)

- Oyunun tamamı kontrolcüyle oynanır: menüler, kariyer, oyuncu değişikliği, maç, penaltılar, çevrimiçi. Kabloyla veya Bluetooth ile bağla, bir tuşa bas; tarayıcı kontrolcüyü ilk basışta tanır.
- **Maç:** A/✕ pas ve pres, B/○ şut ve ayakta müdahale, X/□ orta ve kayarak müdahale, Y/△ ara pas ve ikinci pres, LB/L1 oyuncu değiştir, RT/R2 koş, Menü/Options duraklat, sağ–sol yön tuşu taktik. Sağ analog savunmada o yöndeki oyuncuya geçer; kaleci atışında ve duran topta alıcıyı seçer. Seremoni ve tekrar dört ana tuştan biriyle geçilir.
- **Menüler:** yön tuşları veya sol analog gezdirir, A/✕ seçer, B/○ geri döner, LB–RB / L1–R1 sekme değiştirir. Listeler, yazı alanları ve onay soruları kontrolcü için oyunun kendi pencerelerinde açılır.
- Tuşlar **Ayarlar → Kontrolcü** bölümünden değiştirilir. Ekrandaki tuş adları bağlı kontrolcüye uyar. Kontrolcü maçta koparsa oyun durur. Titreşim, tarayıcı desteklerse çalışır.
- Tarayıcılar ses ve tam ekran için kontrolcü tuşunu yeterli saymayabilir; bir kez tıklamak veya dokunmak gerekir.
- Kontrol: `tests/gamepad.cjs`.

### 3D maç görünümü

- Maçlar 3D stadyumda, insan modelli futbolcularla oynanır. Oyuncular gerçek adları, forma numaraları, boyları, ten, saç ve sakal özellikleriyle; takımlar kendi renk ve desenleriyle sahaya çıkar. Fizik, yapay zekâ, kariyer ve çevrimiçi kurallar 2D görünümle aynıdır.
- Maç öncesi kadro seremonisi, gol sevinci ve iki açılı ağır çekim tekrar vardır; dokunarak veya bir tuşa basarak geçilir. Bu sahnelerde maç saati durur. Çevrimiçi maçta sahne oyunu bekletmediği için gösterilmez.
- **Ayarlar → Maç görüntüsü:** 3D açık/kapalı, kamera (Yayın, Yakın, Geniş), kalite (Otomatik, Yüksek, Orta, Düşük) ve seremoni/tekrar seçimi. Otomatik kalite kare hızı düşünce çözünürlüğü ve ayrıntıyı azaltır.
- WebGL2 gerekir (Chrome 103+, Safari 16.4+, Firefox 113+). Desteklenmeyen cihazda oyun kendiliğinden 2D sahada açılır. Modeller ilk açılışta yaklaşık 3,2 MB indirir ve çevrim dışı da çalışır.
- Yüzler tarama veya fotoğraf değil, elle hazırlanmış benzetmelerdir. Arma ve sponsor logosu yoktur; oyunun EA veya kulüplerle bağlantısı yoktur. Kaynak, lisans ve derleme: [`render3d/README.md`](render3d/README.md). Kontrol: `node tests/view3d.cjs`.

### Uygulama olarak yükle ve cihaz ayarları

- **Windows programı ve Android uygulaması:** kaynak ve derleme [`apps/README.md`](apps/README.md) içinde. İkisi de çevrim dışı çalışır.

- Site HTTPS üzerinden açılınca tarayıcı menüsünden **Ana ekrana ekle / Uygulamayı yükle** ile tam ekran uygulama gibi açılır (`manifest.webmanifest`, `icons/`). `sw.js` sayfayı ağdan önce dener, içerik özetli kadro/ses dosyalarını önbellekte tutar; ilk açılıştan sonra hızlı maç ve kariyer internetsiz de açılır. Çevrimiçi maç, profil ve yeni spiker sesleri her zaman ağdan gelir. Eski sürümün dosyaları yeni sayfa yüklenince önbellekten silinir.
- **Ayarlar → Cihaz:** gol, şut, top kapma, faul ve maç sonunda kısa **titreşim**; maç sürerken **ekranı açık tutma** (Screen Wake Lock); **maç sonu sürprizi** aç/kapa. Destekleyen tarayıcılarda çalışır, ayarlar kaydedilir.
- **Ayarlar → Başarımlar:** 14 başarım (ilk galibiyet, farklı galibiyet, gol yemeden galibiyet, hat-trick, geri dönüş, penaltı kahramanı, centilmen, 10 maç, çevrimiçi galibiyet, 1100 derece, kupa, şampiyonluk, yükselme, yeni kulüp). Yalnızca bu tarayıcıda saklanır; yenileri maç sonu ekranında gösterilir.
- Telefonda hızlı maç düğmeleri artık kesilmez: **Sahaya çık** tam genişlikte, diğer üç düğme altında yan yana durur.

Kontrol: `tests/device-achievements.cjs`, `tests/online-profiles.cjs`, `tests/online-post-match.cjs`.

### Server.pro güncelleme

Shell’e tek seferde yapıştır:

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/pisanadam/Minisaha/main/deploy/update.sh) minisaha.pisankus.dedyn.io
```

Güncelleme önce çalışan servise `SIGUSR2` gönderir: yeni maç başlatılmaz, yeni oyunculara “Sunucu güncelleniyor” denir ve süren maçların bitmesi en fazla 10 dakika beklenir (`install-online.py --drain-timeout SANİYE`). Profiller `/var/lib/minisaha-online-data` (systemd `StateDirectory`) içinde kalıcıdır ve güncellemelerde korunur. Güncelleme temiz geçici checkout kullanır; kurulum düzenini ve bağlantı testlerini kontrol eder, Python sanal ortamına Piper 1.8.0 ve Türkçe ses modelini, gerekiyorsa Node.js 18+ ve FFmpeg’i kurar. Ardından ses hazır durumunu doğrulayıp çevrimiçi servisi ve oyunu günceller. İlk ses kurulumu model indirdiği için daha uzun sürebilir. Aktif maçlar servis yeniden başlatıldığında sonlanır.

- Servis: `sudo systemctl status minisaha-online`
- Hata kaydı: `sudo journalctl -u minisaha-online -n 50 --no-pager`
- Sağlık: `https://minisaha.pisankus.dedyn.io/online/health` → `version: 3`, `voiceReady: true`, süren maç sayısı `matches`, `draining`.
- WebSocket: aynı alan adındaki `/online/socket`; Nginx yükseltme başlıklarını aktarır. Backend yalnızca `127.0.0.1:8787` dinler.
- Kurulum mevcut Mini Saha TLS ayarlarını ve diğer siteleri korur. Maçlar/odalar RAM’de tutulur; güncelleme sırasında süren maçlar beklenir, beklenmedik yeniden başlatmada sonlanır.

Doğrulama: `tests/online.cjs`, `tests/lobbies.cjs`, `tests/online-socket.cjs`, `tests/online-client.cjs`, `tests/keeper-hands.cjs`, `tests/substitutions.cjs`, `tests/online-deploy.py`. İki gerçek bağlantı; teklif/kabul, karışık oyuncu sayısı, iptal/zaman aşımı, hareket ve tuş geçişleri, ortak duraklatma ve yetkili değişiklikleri sınar.

Ses altyapısı: [Piper Python API](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/API_PYTHON.md), [Türkçe DFKI model ve lisans bilgileri](https://huggingface.co/rhasspy/piper-voices/tree/v1.0.0/tr/tr_TR/dfki/medium). Piper GPL-3.0; DFKI ses verisinin CC BY-NC-SA 4.0 atfı oyun içinde korunmuştur.

## Kadrolar ve maç simülasyonu (28.09.2026)

- Seçilebilir **284 takımın tamamı**, toplam **8.145 takım-oyuncu kaydı**: kulüpler için 2026–27, millî takımlar için 2026 kadroları. Bu sayı benzersiz futbolcu sayısı değildir; bir futbolcu kulübünde ve millî takımında bulunabilir.
- Kaynak anlık görüntüleri ve takım kimlikleri `roster-source/` içinde. ESPN takım kadroları esas alındı; Gençlerbirliği 28 kişilik tescil listesi ve kulüp sayfasıyla ayrıca düzeltildi. Millî takım listeleri 2026 oyuncu havuzudur; her maçın birebir çağrı listesi olduğu iddia edilmez.
- Eski rastgele isim havuzu, başka kulüpten isim aktaran eşleştirme ve tarayıcıdaki FC26 kadro önbelleği kaldırıldı. Kadrolar ağ bağlantısı gerekmeden yüklenir.
- **Saha oyuncu sayısına göre büyür:** 5’e 5 küçük sahada, 11’e 11 her yönde yaklaşık %30 daha büyük (alan olarak yaklaşık 1,7 kat) sahada oynanır. Kaleler aynı boydadır; ceza sahası, orta yuvarlak, dizilişler, duran toplar ve 3D stadyum sahayla birlikte ölçeklenir.
- **5’e 5 için 6 diziliş:** 1–2–1, 2–2, 2–1–1, 1–1–2, 1–3, 3–1. **11’e 11 için 11 diziliş:** 4–3–3, 4–2–3–1, 4–4–2, 4–1–4–1, 4–1–2–1–2, 3–5–2, 3–4–3, 5–3–2, 5–4–1, 4–3–2–1, 4–2–2–2. Her maç türünün menü seçimi ayrı kaydedilir.
- **Duraklat → Diziliş ve oyuncu değiştir → Dizilişi uygula** ile maç içinde de değiştirilir. Mevcut oyuncular en uygun yeni mevkilere atanır; oyuncuların anlık konumu, enerjisi, skor, süre ve değişiklik hakları korunur. Rakibin dizilişi değişmez; sonraki santrada yeni düzen korunur. Çok oyunculuda sunucu yalnızca maçı duraklatan oyuncunun kendi takımına izin verir; iki istemci aynı düzeni görür.
- İlk 11 ve ilk 5, bütün kadro içinden mevkiler ve puanlar birlikte değerlendirilerek seçilir. Kadro ekranı gerçek sahadaki oyuncuları ve kalan bütün yedekleri gösterir; takım değişimi önceki oyuncuları taşımaz.
- **3.608 kaydın puanları FC26 verisidir**, kalan **4.537 kayıt oyun içi tahminidir** ve ekranda belirtilir. Resmî FC27 reytingi iddiası yoktur. Güncel kulüp üyeliği eski FC26 CSV'sinden alınmaz. Kaynağın yalnızca genel D/M/F mevkisi verdiği oyuncuda ayrıntılı doğal mevki uydurulmaz; uygun mevki ailesi içinde dizilişe atanır.
- Duraklatma menüsünde **Maçı simüle et**: iki takımı aynı seviyede yapay zekâ yönetir; aktif oyuncuların bitiricilik, şut, pas, hız, top sürme, savunma puanları ve mevki uyumu davranışı belirler. Haaland’ın bitiriciliği gol fırsatlarında, Barış Alper’in hızı koşularda avantaj sağlar. Yedekler sahaya girince takım gücü yeniden hesaplanır; skor farkına göre gerideki takıma bonus verilmez. Güçlü takım daha fazla fırsat ve farklı galibiyet üretebilir; sonuç önceden atanmaz. **Kontrolü geri al** ile oyuna dönülür.
- **Maç sonuna simüle et**: mevcut skor, geçen süre ve goller korunur; aynı fizik motoru sabit adımlarla kalan maçı tamamlar. Uzatma, kadro gücüne bağlı otomatik penaltılar, golcü/zaman kayıtları, istatistik ve maç geçmişi dahil.

Kontroller: `node tests/rosters-simulation.cjs`, `node tests/defense.cjs`, `node tests/pronunciation.cjs`.

Kadroları yeniden üretmek için manifestteki SHA256 ile doğrulanan FC26 CSV'sini indirin; `python3 tools/build_rosters.py /path/to/players.csv` çalıştırın. Kaynak JSON'ları bilinçli olarak takım kimliğiyle eşleştirilir; otomatik bulanık kulüp eşleştirmesi yoktur. Üretilen dosyalarda içerik özeti kullanıldığı için eski tarayıcı önbelleği kadroyu geri getirmez. Sonra `SHA256SUMS` dosyasını güncelleyin.

## Savunma güncellemesi

- Otomatik seçim pas alıcısını, topun tahmini gidişini ve kaleye yakın savunmacıyı dikkate alır. Manuel değişim kısa süre korunur.
- Top rakipte veya boşta: **Pas → basılı tutarak pres**, **Şut → ayakta müdahale**, **Orta → kayarak müdahale**, **Ara pas → ikinci pres**.
- Ayakta müdahale erişilebilen topa yapılır. Kayma yönü hamle başlayınca sabitlenir; kaçırınca toparlanma süresi vardır. İkinci pres 2,5 saniye ile sınırlıdır.
- Top kazanılınca hücum tuşları geri gelir; basılı savunma tuşu istemeden şut/pas üretmez.
- Manuel kaleci kurtarış tuşu kaldırıldı. İki kaleci de aynı otomatik modelle çalışır; reaksiyon, uzanma ve top tutma gücü azaltıldı, kadro puanına bağlı farklar korunur.

Kontroller: `node tests/defense.cjs` (Node.js; ek paket gerekmez).

## Spiker telaffuzu

Liverpool dahil 54 takım adı için Türkçe telaffuz sözlüğü eklendi. 0–100 sayıları ve bin sözcüğü rakam yerine Türkçe yazıyla yeniden seslendirildi: toplam 156 düzeltilmiş gömülü MP3 kaydı. Skor sayıları ve düzeltilen takım adları daha yavaş, aralarında belirgin duraklamayla okunur. 100 üzerindeki skorlar mevcut sayı kayıtlarından birleştirilir. Aynı telaffuz ve sayı dönüşümü isteğe bağlı cihaz seslerine de uygulanır; ekrandaki gerçek takım adları değişmez.

Kontrol: `node tests/pronunciation.cjs`. Kayıt metinleri: `audio-source/pronunciations.json`.

## Dosyalar

- `public/index.html`: oyun.
- `public/sw.js`, `public/manifest.webmanifest`, `public/icons/`: yüklenebilir uygulama ve çevrim dışı önbellek.
- `server/profiles.cjs`: anonim çevrimiçi profiller, ELO ve sıralama.
- `public/assets/players3d-*.js`, `public/assets/match3d-*.js`: 3D oyuncu modelleri ve maç çizicisi; kaynağı `render3d/`.
- `public/assets/voice-*.js`: 1.776 gömülü ses kaydı. Tamamı oyunla birlikte yayımlanmalıdır.
- `deploy/install.py`: mevcut Debian/Ubuntu Nginx sunucusuna ayrı site kurulumu ve güncelleme.
- `SHA256SUMS`: yayımlanan dosyaların bütünlük kontrolü.

Sesler bu repodan yüklenir; ziyaretçinin cihazında erkek ses kurulması gerekmez. Oyun ayarları tarayıcıda tutulur; farklı alan adına geçince eski alanın kayıtları otomatik taşınmaz.

## Server.pro VPS / Nginx kurulumu

Hedef IPv4: **43.226.0.124**. deSEC ekranında `minisaha` A kaydı bu IP'ye yönlendirilmiştir. Tam adres: **minisaha.pisankus.dedyn.io**. Genel DNS sorgusu bu adresin `43.226.0.124` IP'sine yönlendiğini doğrulamıştır.

Bu kurulum Linux terminali ve sudo yetkisi olan, Nginx'in hâlihazırda çalıştığı VPS içindir. Sadece oyun sunucusu paneli, Apache, Caddy veya panelin yönettiği farklı bir web düzeni varsa önce o düzene uygun sanal sunucu ayarı gerekir. Script farklı web sunucularını kaldırmaz ve paket kurmaz.

```bash
git clone https://github.com/pisanadam/Minisaha.git
cd Minisaha
sudo python3 deploy/install.py minisaha.pisankus.dedyn.io --check
sudo python3 deploy/install.py minisaha.pisankus.dedyn.io
```

Script yalnızca `/var/www/minisaha/` ve `/etc/nginx/sites-available/minisaha.conf` ile buna ait etkinleştirme bağlantısını kullanır. Varsayılan siteye ve diğer alan adlarına dokunmaz. Alan adı zaten kullanılıyorsa veya hedef başka bir kuruluma aitse durur. Yeni sürüm ayrı dizine kopyalanır, bağlantı atomik değiştirilir. Nginx yapılandırma testi başarısız olursa önceki bağlantı geri yüklenir. Eski sürümler korunur.

Nginx aynı IP'deki siteleri `server_name` ile ayırır. deSEC'teki diğer A kayıtları ve NS kayıtları korunmalıdır. Ağ güvenlik duvarında HTTP için 80, HTTPS için 443 erişilebilir olmalıdır. Başka bir hizmetin port ayarını değiştirmeyin.

## HTTPS

DNS yayıldıktan ve HTTP üzerinden oyun açıldıktan sonra, sunucuda Certbot'un Nginx eklentisi kuruluysa:

```bash
sudo certbot --nginx -d minisaha.pisankus.dedyn.io
```

Sunucuda başka sertifika yöneticisi/panel varsa onun alan adına özel HTTPS seçeneğini kullanın. Güncelleme scripti mevcut Mini Saha Nginx dosyasını yeniden yazmaz; sertifika ayarları korunur.

## Sonraki güncellemeler

GitHub'a yüklemek sunucudaki dosyaları kendiliğinden güncellemez. Sunucudaki repo klasöründe:

```bash
git pull --ff-only
sudo python3 deploy/install.py minisaha.pisankus.dedyn.io
```

Sunucuda açılışı doğrulayın:

```bash
curl -I -H 'Host: minisaha.pisankus.dedyn.io' http://127.0.0.1/
```

## GitHub Pages alternatifi

VPS yerine GitHub Pages kullanılacaksa deponun **Settings → Pages → Source → GitHub Actions** ayarını seçin. Sonra **Actions → Publish Mini Saha → Run workflow** çalıştırın. İşlem başarılı olunca yayın adresi Actions çıktısında görünür. `public/` klasörü yayımlanır; kurulum scriptleri yayımlanmaz.

Özel alan adını Pages'e taşımak ayrıca DNS değişikliği gerektirir. Mevcut `43.226.0.124` A kaydını Pages için kullanmayın. Server.pro kurulumu tercih ediliyorsa DNS'i değiştirmeyin.

## Yerel kontrol

```bash
python3 -m http.server 8080 --directory public
```

Tarayıcıda `http://localhost:8080` adresini açın. Ses tarayıcı kuralları nedeniyle oyunu başlatma/önizleme tıklamasından sonra çalışır.

## Ses kaynağı

Piper `tr_TR-dfki-medium` ile üretilmiş, kırpılmış ve MP3'e dönüştürülmüş sentetik erkek ses kayıtlarıdır. Kaynak veri: © 2009 DFKI GmbH, [DFKI Turkish audio data](https://github.com/marytts/dfki-ot-data/). Ses verileri ve dönüştürülmüş kayıtlar **CC BY-NC-SA 4.0** koşullarındadır. Bu bildirim ve oyun içindeki kaynak açıklaması korunmalıdır.

## Resmî belgeler

- [Nginx sunucu adları](https://nginx.org/en/docs/http/server_names.html)
- [Nginx yapılandırma testi ve reload](https://nginx.org/en/docs/switches.html)
- [GitHub Pages yayın kaynağı](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [deSEC DNS kayıtları](https://desec.readthedocs.io/en/latest/dns/rrsets.html)

### Maç sonu sürprizi

Yerel takım (çevrimiçi maçta da kendi takımın) maç sonunda en az 10 gol farkla kazanırsa üç yerleşik fotoğraftan biri rastgele tam ekran gösterilir. Maç başına bir kez çalışır; 2,5 saniyede veya dokunma/Escape ile kapanır. Kısa ses, Efekt ayarına uyar. Görsel yüklenemezse sonuç ekranı kullanılmaya devam eder. `node tests/jumpscare.cjs` sınır skorlarını, tekrar tetiklemeyi, sıfırlamayı ve sunucu ayrımını doğrular.

Alt lig verileri: `roster-source/lower.json`. Türkiye 1. Lig kadroları TFF’nin 7–8. hafta resmî maç kağıtlarının birleşimidir; tam tescil listesi olarak sunulmaz. Eşleştirilemeyen saha oyuncularında ayrıntılı mevki yerine geniş M sınıfı, bilinmeyen puanlarda etiketli oyun tahmini kullanılır. Diğer beş alt ligin kadroları ESPN anlık görüntüleridir. İncelenmiş alt lig asset’i ana kadro yeniden derlemesinde korunur.

Ana menü: Hızlı Maç, Lig Kariyeri, Çok Oyunculu, Ayarlar sekmeleri. Takım/saha düzeni hızlı maç ve çok oyunculuda ortaktır; çevrimiçi maçta yerel süre/zorluk ayarları gizlenir. Spiker, klavye ayarları ve yardım Ayarlar’da; lig kurulumu ve kayıtlı kariyere devam Lig Kariyeri’ndedir. Mobilde tek sütun, yatay ekranda iki takım sütunu, kaydırma sırasında sabit sekme çubuğu ve klavyede odak işareti kullanılır.

Dokunmatik kaydırma: varsayılan `touch-action:auto`; yalnızca saha, joystick ve maç aksiyon tuşlarında `none`. Menü/pause/kariyer/teklif/sonuç/penaltı kartları ve alt öğeleri doğal kaydırmaya izin verir. Puan tablosu yatay ve dikey, üst maç düğmeleri yatay kaydırılır; yedek listesi kendi sınırından sonra dış karta kaydırmayı aktarır.

Kaleci çapraz şut düzeltmesi: şut öncesi yerleşim topun Y konumunun sabit yüzdesiyle değil kale-top açısıyla hesaplanır. Serbest top kale ağzına yöneliyorsa 1,1 saniyelik varış penceresinde okunur; top sürtünmesinden kaynaklanan yavaşlama zamanlamaya dahil edilir. Reytinge bağlı tepki, dalış mesafesi ve fiziksel el/gövde teması korunur. `tests/keeper-angles.cjs`: iki taraf ve 5/11 için 72 yakın/uzak köşe şutu, yakından erişilemeyen goller ve kale dışı şut kontrolü.

Oyuncu değişikliği GUI: lig ve normal maçın ortak duraklatma ekranında kulüp başlığı, diziliş araç çubuğu, saha yerleşimi, çıkan/giren oyuncu karşılaştırması ve yatay kaydırılabilir yedek kulübesi. Altı özellik, puan, doğal mevkiler, enerji ve hedef mevki uyumu birlikte gösterilir. Seçim onay düğmesine kadar uygulanmaz; küçük ekranda karşılaştırma sahanın altına geçer.

Lig kariyeri kayıtları: aynı tarayıcıda 30 bağımsız otomatik kayıt yuvası. Menüde kulüp, sezon, hafta ve son kayıt zamanı görünür; kayıt yüklenebilir veya onayla silinebilir. Yeni kariyer dolu bir yuva seçiliyken boş yuva varsa onu kullanır; tümü doluysa seçilen yuvanın üzerine yazmadan önce onay ister. Eski tek kariyer 1. yuvaya aktarılır. Fikstür eşleşmeleri yeniden üretilir, yalnızca oynanan skorlar saklanarak 30 kariyerin depolama yükü azaltılır. Depolama hatası önceki kayıtları değiştirmez. Kayıtlar cihaza/tarayıcıya özeldir. Test: `tests/league-slots.cjs`.

### Teknik direktör kariyeri

Kariyer menüsünden **Teknik direktör kariyeri** seç, adını ve kulübünü gir. 30 kayıt yuvası, iki kademeli ligler ve yükselme/düşmeyle devam eder. Kulüp merkezinde **Transferler, Yönetim, Gelişim** sekmeleri açılır. Bu özgün, FC tarzından esinlenen oyun modudur; FC27'nin bütün sistemlerinin birebir kopyası değildir.

Transfer bütçesi, haftalık maaş sınırı, oyuncu satın alma/satma, sözleşme yenileme ve imza ücretleri vardır. Ücretler/reel kontratlar resmî veri olarak sunulmaz; oyun için genel puandan hesaplanır. İlk üç hafta ve sezon ortasındaki üç haftalık pencere transfer dönemidir. İşlemler maç dışında yapılır. Satıcı ve alıcı kadroları kariyer içinde güncellenir; normal/çevrimiçi maçların kadroları etkilenmez. Kadro en az 11, en çok 60 oyuncu ve en az bir kaleci olarak korunur.

Her lig haftası 550.000 € oyun geliri eklenir, haftalık maaşlar düşülür. Bütçe sıfırın altına inmez. Yönetimin hedefi kulübün başlangıç gücüne göre lig sırasıdır; maçlar ve sezon sonucu yönetim güvenini etkiler. Dört antrenman odağı oyunculara her tamamlanan haftada 10 gelişim puanı verir. 100 puanda genel puan (95'e kadar) ve çalışılan özellikler yükselir. Transfer/gelişim oyuncuları gerçek maç, santra, yeniden başlatma ve değişiklik ekranında kullanılır.

Yeni yılda sözleşmeler bir yıl azalır, bitebilen kontratlar kadrodan ayrılır; minimum kadroyu bozacak bitişler bir yıl uzatılır. Kulübe 15 M € yeni sezon bütçesi gelir. Menajer, kadro, sözleşmeler, gelişim, finans, transfer geçmişi ve haberler aynı kayıt yuvasında korunur. Maçlarını kontrol edebilir, yapay zekâyı izleyebilir veya maç sonuna simüle edebilirsin.

Transfer görüşmesi iki aşamalıdır: önce kulüple bedel, ardından oyuncuyla haftalık ücret ve 1–5 yıllık sözleşme konuşulur. Düşük teklifler karşı teklif alır; üç reddedilen kulüp teklifi görüşmeyi bitirir. Para ve kadro ancak iki taraf kabul edince değişir. Özgün toplantı görseli ve diyalog ekranı kullanılır. Bir sezonluk kiralanan oyuncu sezon sonunda kaynak kulübüne geri döner; kiralık oyuncu satılamaz veya sözleşmesi uzatılamaz.

Hücum, savunma ve pas antrenörleri ile izleme uzmanı üç seviyeye kadar geliştirilebilir. İşe alım bedeli bütçeden, haftalık personel ücreti maaş giderinden düşülür. Antrenörler ilgili çalışma gelişimini hızlandırır; izleme uzmanı kulübün pazarlık talebini düşürür. Oyuncu araması isim, mevki uyumu, genel puan ve bedel filtrelerini kullanır. En fazla 30 oyunculuk izleme listesi, personel ve kiralamalar kariyer kaydında saklanır.

**Sakatlık, ceza ve moral:** Maçta forma giyen oyuncular sakatlanabilir (1–6 hafta). Kırmızı kart sonraki maçlarda ceza getirir (ikinci sarı 1, doğrudan kırmızı 2 maç). Sakat/cezalı oyuncular ilk 11’e ve yedeklere alınmaz; geçerli bir kadro için gerekirse en az etkilenen oyuncu döner. Galibiyetler ve süre alan oyuncuların morali yükselir; yedekte kalan yıldızların morali düşer. Yüksek moral genel puanı ve özellikleri maç için +1/+2, düşük moral −1/−2 etkiler; kayıtlı oyuncu puanı değişmez. Durumlar **Gelişim** sekmesinde görünür.

**Yönetim, kovulma ve iş teklifleri:** Yönetim güveni %30’un altına düşünce uyarı verilir; %12 veya altında ya da sezon hedefi güven düşükken kaçırılınca görevden alınırsın. Ofis sekmesinde aynı ligden gelen tekliflerden birini kabul ederek aynı sezonda yeni kulüple devam edersin; eski kulübün kadrosu orada kalır, kiralıklar sahibine döner. Hedefi aşıp güveni %85’e çıkarırsan daha güçlü kulüplerden teklif gelebilir; reddedebilirsin.

Avrupa kupaları kapsam dışıdır. Kontrol: `tests/manager-career.cjs`, `tests/manager-negotiation.cjs`, `tests/career-cup-fitness.cjs`.

### Ülke kupası

Her iki kariyer modunda da sezona bir ülke kupası eklenir: Türkiye Kupası, FA Cup, Copa del Rey, Coppa Italia, DFB-Pokal, Coupe de France. İki ligin bütün kulüpleri (yükselemeyen rezerv takımlar hariç) tek maçlık eleme oynar; gerekiyorsa üst lig kulüpleri ilk turu bay geçer. Turlar lig haftalarının arasına dağıtılır; kupa maçın geldiğinde **Maça çık** kupa maçını açar. Beraberlikte uzatma ve penaltılar oynanır, lig haftası ilerlemez. Diğer kupa maçları kadro gücüyle simüle edilir. Teknik direktör kariyerinde her geçilen tur ve şampiyonluk bütçeye ödül ve yönetim güveni getirir. Eski kayıtlarda kupa kaldığın haftadan itibaren planlanır.

### Transfer fiyat danışmanı

Görüşme odasında tahmini piyasa değeri, önerilen ilk teklif, makul bedel aralığı, haftalık maaş, imza ücreti ve toplam başlangıç gideri gösterilir. Öneri mevcut bütçe ve maaş sınırına göre kontrol edilir; kaynak yetmiyorsa uygulama düğmesi kapanır. Öneriyi kullanmak sadece alanı doldurur; işlem teklif sunulmadan gerçekleşmez. Yazılan bedel/maaş için düşük teklif, fazla ödeme ve bütçe geri bildirimi anlık güncellenir. Kiralama ve yenileme hesapları ayrı uygulanır. Satış ekranı mevcut alıcı teklifini, piyasa tahminini ve maaş tasarrufunu gösterir. Bunlar resmî FC27 fiyatları değildir; oyunun ekonomik modelinden hesaplanır. Kontrol: `tests/manager-price-advice.cjs`.

### Genel hata incelemesi ve taktik kayıtları

Kadro sekmesinde 11 diziliş ve dengeli/hücum/savunma yaklaşımı seçilir. Her kariyerin seçimi kendi kayıt yuvasında tutulur; maç, yeniden başlatma, maç içi değişiklik ve sonraki sezon boyunca korunur. Eski kayıtlarda 4-3-3/dengeli varsayılanı kullanılır. Lig ve play-off simülasyonları menüdeyken de transfer/gelişim kadrolarını ve seçili kulübün kariyer dizilişini hesaba katar; normal maç kadroları değişmez.

Çevrimiçi korner/taç hedefi artık sahadan seçilip sunucuya gönderilir; gelen kareler seçimi yeni duran top başlayana kadar korur. Pencere odağı kaybolduğunda ortak maç duraklatılmaz, yüklenen aksiyon güvenli iptal edilir. Tek oyunculuda otomatik duraklatma devam eder. Sunucunun gelen komut tamponu dolduğunda son bırakma komutu kaybolmaz. WebSocket kontrol kuyruğu HTTP yedeği gibi sınırlandırılır; uzun süre biriken eski aksiyonlar oynatılmaz. Duraklatılmış maça yeniden bağlanma ilk karede duraklatan oyuncuyu ve kalan süreyi gösterir.

Kadro atama önbelleği 256 girdiye sınırlandırıldı. Transfer sonrası eski arama sonucu farklı oyuncu seçemez; satın alınan oyuncu izleme listesinden çıkarılır. Dengeli antrenmanda izleme uzmanı oyuncu gelişimini artırmaz; yalnızca antrenör seviyeleri sayılır. Sözleşmesi biten oyuncunun eski gelişim kaydı temizlenir.

Tüm testler: `python3 tools/check_game.py`. Tek komutlu güncelleme bütün testleri kurulumdan önce çalıştırır. GitHub push/PR kontrolü Node 18 ve 22 üzerinde aynı paketi çalıştırır; Pages yayını ayrıca testleri geçmek zorundadır. `tests/audit-regressions.cjs`, `tests/league-tactics.cjs` ve `tests/engine-stress.cjs` yeni regresyonları kapsar. Stres kontrolü altı senaryoda 14.400 sunucu adımı, iki maç boyutu, eşzamanlı aksiyonlar, sonlu fizik, kadro sahipliği ve enerji sınırlarını denetler. Bunlar otomatik kontrollerdir; gerçek cihaz ve internet gecikmesi altında kullanıcı deneyimi ayrıca denenmelidir.

### En güçlü ilk 11 · milli takımlar ve kulüpler

Hızlı maçtaki **En güçlü ilk 11** düğmesi, iki takıma ayrı ayrı 11 dizilişi karşılaştırır. Her dizilişte benzersiz oyuncuları genel puan eksi mevki uyumsuzluğu toplamını en yüksek yapacak şekilde atar; ardından en iyi toplamı seçer. Kaleci kalede kalır. Sonuç ilk 11, diziliş ve ortalama puanla gösterilir; gerçek maç ve santralara uygulanır. 5'e 5'te altı düzenle aynı seçim yapılır. Manuel diziliş seçimi kullanılmaya devam eder. Çevrimiçi güncel kadrolar sunucunun standart düzenini kullanır; tüm zamanlar kadrolarında sunucu en güçlü dizilişi ayrıca seçer. Kadro öneri düğmeleri çevrimiçi maçta devre dışıdır.

Kariyerin Kadro sekmesindeki öneri, transfer/gelişim dahil kendi kariyer havuzundan hesaplanır; seçilen diziliş o kayıt yuvasına kaydedilir. Kulüp oyuncuları başka kulüplere taşınmaz. 48 milli takımın oyun havuzu ise incelenmiş kulüp kaynaklarındaki ülke bilgisi ve mevcut milli takım oyuncu kimlikleriyle genişletildi: 415 ek oyuncu kaydı, toplam 8.560 takım-oyuncu kaydı. Hakan Çalhanoğlu, Mbappé, Musiala ve Alisson gibi mevcut kulüp verisindeki eksik milli takım oyuncuları kullanılabilir. Havuz resmî çağrı veya gerçek maç kadrosu değildir; sakatlık ve güncel milli takım seçimini modellemez. Puanlar mevcut FC26/tahmini oyun verileridir.

Havuz üretimi: `python3 tools/build_national_pool.py`; temel kadroları yeniden ürettikten sonra bu komutu da çalıştır. Kaynak ve ek kayıt sayısı `roster-source/manifest.json` içindeki `nationalGamePool` alanında tutulur. Kontrol: `tests/best-lineups.cjs`.

Türkiye ek kadro: TFF 2026 geniş kadrosunda doğrulanan Ersin Destanoğlu (73), Ahmetcan Kaplan (75) ve Yusuf Akçiçek (73), kaynak veride eksik oldukları için tahmini oyun puanlarıyla eklendi. Mustafa Eskihellaç ve Semih Kılıçsoy mevcut puanlarıyla havuza dahil edildi. Tahmini puanlar resmî FC27 puanı değildir. Kaynak: `roster-source/national-additions.json`. Toplam oyun kadro kaydı 8.565 oldu.

### Emekli efsaneler ve tüm zamanlar ilk 11

Hızlı maçta **Efsanelerle en güçlü ilk 11** düğmesi iki seçili takımı kendi **Tüm zamanlar** karşılığına geçirir ve mevki uyumuyla en güçlü kadroyu/dizilişi seçer. 5'e 5'te ilk 5 seçilir. Takım listesinde aynı kadrolar ayrı bir grupta bulunur; çevrimiçi host, katılma ve rastgele eşleşmede de seçilebilir. Tarihî havuzu henüz bulunmayan takım mevcut kadrosunu korur ve bu durum ekranda belirtilir.

Havuzda **387 tarihî zirve kartı, bunların içinde 349 emekli efsane**, **118 tüm zamanlar takımı** ve bütün tarihî kartları barındıran **Dünya Efsaneleri** vardır. Ülke kadroları millî aidiyete, kulüp kadroları geçmişte oynanan kulüplere göre oluşturulur. Güncel oyuncular da havuzda kalır; aynı kişinin güncel ve zirve kartı aynı takımda iki kez bulunmaz. Tahmini zirve puanları resmî EA/FC27 puanları değildir. Kariyer ligleri ve transfer pazarı güncel sezon kadrolarını kullanmaya devam eder. Bu seçilmiş havuz bütün futbol tarihindeki her profesyonel oyuncunun eksiksiz arşivi değildir.

Kaynak tablolar: `roster-source/legends.tsv` (emekli), `roster-source/legends-active.tsv` (emeklilik iddiası olmadan zirve kartları). Derleyici: `python3 tools/build_legends.py`; önce normal kadrolar ve `tools/build_national_pool.py` hazırlanır. Dosyalar yeniden üretildiğinde `SHA256SUMS` da güncellenmelidir. Tarihî profil başvuru kaynakları: [FIFA Pelé arşivi](https://www.fifa.com/en/articles/a-tribute-to-pele-brazil-santos-new-york-cosmos-legend-fifa-world-cup), [Barcelona efsaneleri](https://www.fcbarcelona.com/en/club/history/legendary-players), [Real Madrid tarihî oyuncuları](https://www.realmadrid.com/en-US/the-club/history/football-legends). Puanlar ve mevkiye göre oyun özellikleri projeye özgü tahminlerdir.

Kontroller: `tests/legends.cjs`, `tests/legends-online.cjs`, `python3 tools/check_game.py`. Çevrimiçi test iki gerçek HTTP istemcisinin efsaneli ilk 11 tekliflerini görmesini, karşılıklı kabulünü ve ortak sunucu durumunu doğrular.

### Resmî FC27 veritabanı · 4 Ekim 2026

Oyunun aktif kadroları artık [EA’nın resmî FC27 puan veritabanına](https://www.ea.com/games/ea-sports-fc/ratings) dayanır. FC27 olduğu doğrulanan 198 sayfada 19.789 benzersiz kimlik kontrol edildi; oyunun erkek takımları için 17.849 oyuncu kaydedildi. Kaynak ve alan şeması: `roster-source/fc27-source.json.meta`; sıkıştırılmış alan düzenindeki gerçek kayıtlar: `roster-source/fc27-players.ndjson`. Son iki dosya ağ olmadan yeniden derlemeyi sağlar. Bunlar FC27’nin çıkıştaki standart kart puanlarıdır; kariyerin canlı form puanları, ICON kartları ve yayımlanmayan potansiyel/maaş/sözleşme alanları değildir.

**215 kulüp ana kadrosu** doğrudan EA oyuncu listesiyle değiştirildi. **9.207 takım-oyuncu kaydının 8.319’u FC27 puanlarıyla** geliyor; milli havuzlar kayıtlı oyuncuları koruyarak FC27’deki güçlü vatandaşları ekler. Genel puan, mevki ve alternatif mevkiler, hız/şut/pas/savunma/top sürme/fizik, güç/sıçrama/bitiricilik ve kaleci özellikleri aktarılır. Kaleci kartındaki altı yüz istatistiği saha oyuncusundakinden farklı anlam taşır; kaleci hareket/şut/pas modeli buna göre dönüştürülür, gerçek uzanma/tutuş/refleks/ayak/yer tutma puanları kadro ekranında ayrı gösterilir. Forma numarası EA’nın bu yayımında bulunmadığından önceki kayıt/default oyun numarası kullanılır.

TFF 1. Lig’in EA yayımında bulunmayan 20 kulübü ve kalecisi olmayan Celta Fortuna listesi mevcut kayıtlı 2026–27 kadrolarıyla kalır; bulunan oyuncularda FC27 puanları kullanılır. Eski FC26 puanları ve oyun tahminleri kendi kaynak etiketiyle kalır, FC27 diye yeniden etiketlenmez. Oyun lig kataloglarında aynı kulübün iki eski bölüm anahtarı olabilmektedir; bunların EA kimliği eşleştirme raporunda belirtilir. Bu güncelleme yeni sezon fikstürlerinin resmî takvim olduğunu iddia etmez.

EA kimliği üzerinden eşleştirme yapılır; eski kayıt numarasını paylaşan aynı adlı farklı oyuncular için ayrı oyun kimliği oluşturulur. Tüm zamanlar kadroları yeni FC27 güncel havuzundan yeniden üretildi; emekli efsane/zirve tahminleri ayrı kaldı. Alisson/Alisson Becker, Neymar/Neymar Jr. ve Son’un farklı ad biçimleri aynı takımda ikinci oyuncu yaratmaz. Yeni kariyerler yeni başlangıç kadrolarını kullanır; kaydedilmiş menajer kadroları transfer/gelişim ilerlemesini korur.

Yeniden üretim sırası:

```bash
python3 tools/fetch_fc27.py
python3 tools/build_fc27.py
python3 tools/build_legends.py
python3 tools/check_game.py
```

Üretim dosyaları değiştiğinde `SHA256SUMS` da güncellenir. `tools/fetch_fc27.py` FC27 sürümü, sayfa sayısı ve benzersiz kimlikleri doğrulamadan çıktıları değiştirmez. Genel EA API adresi eski sürüm döndürebildiğinden körü körüne kullanılmaz. Kulüp kısaltmaları/lisanslı alternatif adlar `roster-source/fc27-club-map.tsv` ile açık eşleştirilir. `tests/fc27-rosters.cjs` kaynak SHA’sını, resmî kimlik/üyelik/mevki/puanları, tüm kaynak etiketlerini, kaleci/oyuncu ayrımını, yedekleri ve ortak çevrimiçi motoru denetler.

### Çevrim dışı HTML indirme

Ana menünün altında **Çevrim dışı oynamak için HTML indir** bulunur. Temiz oyun HTML’i, FC27/tüm zamanlar kadroları, gömülü sesler ve maç sonu görselleri internet bağlantısıyla tek dosyaya paketlenir. İndirilen `Mini-Saha-Cevrimdisi.html` tarayıcıda açılır; hızlı maç ve kariyer kullanılabilir. Çok oyunculu kapalıdır; sunucuda üretilen yeni spiker replikleri çevrim dışı üretilemez. Mevcut sitedeki kayıtlar dosyaya otomatik taşınmaz. Eksik dosyada kısmi indirme yapılmaz, tekrar denenebilir. Kontrol: `tests/offline-download.cjs`.
