#!/usr/bin/env bash
# Downloads the latest WebdriverIO native demo app (open source, MIT) into apps/:
#   apps/wdio-demo.apk  - Android build
#   apps/wdio-demo.app  - iOS simulator build
# Source: https://github.com/webdriverio/native-demo-app/releases
set -euo pipefail

REPO="webdriverio/native-demo-app"
APPS_DIR="$(cd "$(dirname "$0")/.." && pwd)/apps"
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

mkdir -p "$APPS_DIR"
echo "Looking up the latest release of $REPO ..."
urls="$(curl -fsSL "https://api.github.com/repos/$REPO/releases/latest" \
  | grep -o '"browser_download_url": *"[^"]*"' | cut -d'"' -f4)"

apk_url="$(echo "$urls" | grep -iE 'android.*\.apk$' | head -n1 || true)"
ios_url="$(echo "$urls" | grep -iE 'ios.*sim.*\.zip$' | head -n1 || true)"

if [[ -z "$apk_url" || -z "$ios_url" ]]; then
  echo "Could not find the Android .apk or iOS simulator .zip in the latest release." >&2
  echo "Assets found:" >&2
  echo "$urls" >&2
  exit 1
fi

echo "Android: $apk_url"
curl -fL --progress-bar "$apk_url" -o "$APPS_DIR/wdio-demo.apk"

echo "iOS simulator: $ios_url"
curl -fL --progress-bar "$ios_url" -o "$TMP_DIR/ios.zip"
unzip -q "$TMP_DIR/ios.zip" -d "$TMP_DIR/ios"
app_dir="$(find "$TMP_DIR/ios" -maxdepth 3 -name '*.app' -type d | head -n1)"
if [[ -z "$app_dir" ]]; then
  echo "No .app bundle inside the iOS zip." >&2
  exit 1
fi
rm -rf "$APPS_DIR/wdio-demo.app"
mv "$app_dir" "$APPS_DIR/wdio-demo.app"

echo "Done:"
ls -la "$APPS_DIR"
