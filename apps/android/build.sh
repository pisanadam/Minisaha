#!/usr/bin/env bash
# Builds and signs Mini-Saha.apk with the plain Android SDK tools (no Gradle).
# Needs: JDK 17+, node, ANDROID_HOME with platforms;android-35 and build-tools;35.0.0.
# MINISAHA_KEYSTORE + MINISAHA_KEYPASS sign the app. Use the same key for every
# version: a phone only updates an app that is signed with the key it knows.
set -euo pipefail
cd "$(dirname "$0")"
: "${ANDROID_HOME:?}" "${MINISAHA_KEYSTORE:?}" "${MINISAHA_KEYPASS:?}"
export MINISAHA_KEYPASS
T="$ANDROID_HOME/build-tools/35.0.0" A="$ANDROID_HOME/platforms/android-35/android.jar"
rm -rf build && mkdir -p build/{assets,classes,dex} dist
node ../copy-game.mjs build/assets/game
mkdir -p build/res && cp -r res/. build/res/ && cp ../../public/icons/icon-512.png build/res/mipmap-xxxhdpi/icon.png
"$T/aapt2" compile --dir build/res -o build/res.zip
"$T/aapt2" link -I "$A" --manifest AndroidManifest.xml -A build/assets -o build/app.apk build/res.zip
javac -nowarn -source 11 -target 11 -classpath "$A" -d build/classes $(find src -name '*.java')
"$T/d8" --release --min-api 24 --lib "$A" --output build/dex $(find build/classes -name '*.class')
(cd build/dex && jar uf ../app.apk classes.dex)
"$T/zipalign" -f -p 4 build/app.apk build/aligned.apk
"$T/apksigner" sign --ks "$MINISAHA_KEYSTORE" --ks-pass env:MINISAHA_KEYPASS --out dist/Mini-Saha.apk build/aligned.apk
"$T/apksigner" verify --verbose dist/Mini-Saha.apk
