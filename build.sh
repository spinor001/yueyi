#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
TOOLS=${TOOLS:-$ANDROID_HOME/build-tools/35.0.0}
PLATFORM=${PLATFORM:-$ANDROID_HOME/platforms/android-35/android.jar}
BUILD=$(mktemp -d)
trap 'rm -rf "$BUILD"' EXIT
mkdir -p "$BUILD/classes"
javac -encoding UTF-8 -source 8 -target 8 -bootclasspath "$PLATFORM:$TOOLS/core-lambda-stubs.jar" -d "$BUILD/classes" android/Reader.java
"$TOOLS/d8" --lib "$PLATFORM" --min-api 26 --output "$BUILD" "$BUILD"/classes/site/thinkingmachine/reader/*.class
"$TOOLS/aapt2" compile --dir android/res -o "$BUILD/res.zip"
"$TOOLS/aapt2" link -I "$PLATFORM" --manifest android/AndroidManifest.xml -A www -o "$BUILD/reader.apk" "$BUILD/res.zip"
(cd "$BUILD" && zip -q reader.apk classes.dex)
"$TOOLS/zipalign" -f 4 "$BUILD/reader.apk" "$BUILD/aligned.apk"
"$TOOLS/apksigner" sign --ks "$SIGNING_KEY" --ks-pass env:KEY_PASS --out ThinkingMachine.apk "$BUILD/aligned.apk"
"$TOOLS/apksigner" verify --verbose ThinkingMachine.apk
