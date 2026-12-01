#!/usr/bin/env bash
# The app version has one source: versionName and versionBase in android/app/build.gradle (the release workflow bumps
# them, code review BMD-N3). APK, AAB, web deployment and desktop packages all take it from there:
#   tools/version.sh                  prints the version, e.g. 0.1.8
#   tools/version.sh --base           prints versionBase (versionCode = versionBase*10 + 1/2/3, see build.gradle)
#   tools/version.sh --next           prints the next release: "X.Y.Z+1 versionBase+1"
#   tools/version.sh --set X.Y.Z N    writes versionName X.Y.Z and versionBase N into build.gradle and stamps
#                                     app/static/strato_app.js and app/static/index.html (release workflow)
#   tools/version.sh --stamp FILE...  writes it into copies of strato_app.js (CURRENT_BUILD_VERSION) and index.html
#                                     (the ?v=X.Y.Z cache busters)
# The Android build does the same in Gradle (copyWebApp). The literals in app/static (strato_app.js, index.html) are
# the fallback for running the source folder directly; --set stamps them along with the version bump and
# tests/test_sync.js fails when they differ from versionName (BMD-R6).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
GRADLE="$ROOT/android/app/build.gradle"
STAMP_FILES=("$ROOT/app/static/strato_app.js" "$ROOT/app/static/index.html")
read_version() {
  VERSION=$(sed -n "s/^[[:space:]]*versionName[[:space:]]*['\"]\([^'\"]*\)['\"].*/\1/p" "$GRADLE" | head -n 1)
  BASE=$(sed -n 's/^def versionBase = \([0-9][0-9]*\)$/\1/p' "$GRADLE" | head -n 1)
  if [[ ! "$VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
    echo "tools/version.sh: no X.Y.Z versionName in android/app/build.gradle (found '$VERSION')" >&2
    exit 1
  fi
  if [[ ! "$BASE" =~ ^[0-9]+$ ]]; then
    echo "tools/version.sh: no 'def versionBase = N' in android/app/build.gradle" >&2
    exit 1
  fi
}
read_version
case "${1:-}" in
  --base) echo "$BASE"; exit 0 ;;
  --next)
    IFS=. read -r major minor patch <<< "$VERSION"
    echo "$major.$minor.$((patch + 1)) $((BASE + 1))"
    exit 0 ;;
  --set)
    new_ver=${2:-}; new_base=${3:-}
    [[ "$new_ver" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ && "$new_base" =~ ^[0-9]+$ ]] || {
      echo "usage: tools/version.sh --set X.Y.Z versionBase" >&2; exit 2; }
    sed -E -e "s/^([[:space:]]*versionName[[:space:]]*')[^']*'/\1$new_ver'/" \
      -e "s/^def versionBase = [0-9]+$/def versionBase = $new_base/" "$GRADLE" > "$GRADLE.tmp"
    mv "$GRADLE.tmp" "$GRADLE"
    read_version
    [ "$VERSION" = "$new_ver" ] && [ "$BASE" = "$new_base" ] || {
      echo "tools/version.sh: could not write $new_ver / $new_base into build.gradle" >&2; exit 1; }
    set -- --stamp "${STAMP_FILES[@]}" ;;
esac
if [ "${1:-}" = "--stamp" ]; then
  shift
  for f in "$@"; do
    grep -qE '^const CURRENT_BUILD_VERSION = "|\?v=[0-9]+\.[0-9]+\.[0-9]+"' "$f" || { echo "tools/version.sh: nothing to stamp in $f" >&2; exit 1; }
    sed -E -e "s/^const CURRENT_BUILD_VERSION = \".*\";/const CURRENT_BUILD_VERSION = \"$VERSION\";/" \
      -e "s/\?v=[0-9]+\.[0-9]+\.[0-9]+\"/?v=$VERSION\"/g" "$f" > "$f.tmp"
    mv "$f.tmp" "$f"
  done
  exit 0
fi
# Desktop packages belong to a release tag: warn when this checkout is not exactly vX.Y.Z (the build still runs).
if tag=$(git -C "$ROOT" describe --tags --exact-match HEAD 2>/dev/null) && [ "$tag" = "v$VERSION" ]; then :; else
  echo "tools/version.sh: warning: HEAD is not tagged v$VERSION; this build contains changes after release $VERSION" >&2
fi
echo "$VERSION"
