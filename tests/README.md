# Tests

| Command | What | Needs |
|---|---|---|
| `npm test` | Unit tests of the web engine (PII rules, OCR helpers, export, form fields, file selection), also run in CI (`test.yml`) | Node ≥ 18, `npm ci` |
| `npm run test:harness` | Redaction harness: generates a corpus of test PDFs and sends each through the app's real pipeline | Node, Google Chrome |
| `npm run test:e2e` | Browser E2E through the interface, desktop (1280 px) and phone (412 px) | Node, Google Chrome |
| `npm run test:browser` | Harness + E2E | as above |

Harness and E2E run headless with the installed Google Chrome (Playwright channel `chrome`, macOS and Linux);
use another Chrome/Chromium with `CHROME_PATH=/path/to/chrome`. `HEADED=1` shows the window. They are deliberately not
part of `npm test` (the Pi runner has no Chrome and little RAM). Duration: harness with OCR about 5–13 min (OCR of every page in four orientations), E2E about 1–2 min.

## Harness (`tests/harness/`)
`corpus.js` uses pdf-lib to generate (invented persons only): form fields (text field, multiline, combo box with
display text ≠ export value, list box), a FreeText comment, 4 pages with findings only on 1 and 4, rotated pages
(/Rotate 90/270 with a form field), a pure scan (image only → OCR), info dictionary + XMP metadata, embedded files
with Unicode names, Unicode names and a Unicode file name. Two additional bitmap-only pages cover
a skewed low-contrast form in English, French and Spanish and a simulated pen note with a varying baseline.
The second case exercises uneven printed text. Actual cursive handwriting still requires manual review. `run_harness.js` loads each PDF through the app's file input,
redacts with `batchRedactAll()` and checks the download:

- no personal data in the text layer (pdf.js), in `pdftotext` (if installed), in the OCR of every page (the app's
  Tesseract, page rendered upright including annotations), in annotations, info/XMP, attachments and all raw PDF objects
  (strings, names, decompressed streams); comparison ignores case, spaces and accents;
- no AcroForm, no attachments; the export's file name keeps the Unicode name;
- network: everything except the app's own origin is aborted and logged; external requests = failure. The local AI
  auto-detection (127.0.0.1:11434/1234/1060) is only counted.

Positive control: every value searched for must be found in the **input** (for `ocrControl` by OCR), otherwise the case
is invalid. Any match in the export fails the run, including names with diacritics.
Results: `tests/harness/out/` (`report.json`, input/output PDFs, not versioned).

Options: `BMD_HARNESS_NO_OCR=1` (faster, but does not check text burned into page images),
`BMD_APP_DIR=/path/app/static` (test another state, e.g. `git archive main app/static | tar -x -C /tmp/old`).

## E2E (`tests/e2e/e2e_ui.js`)
Close the assistant with ✕ → PDF through the drop zone (file picker) → "Vorschau & Detailprüfung" (analysis) → check the
findings list, toggle a finding off/on → page 2 (form field value as a finding) → "Schwärzen & PDF herunterladen" →
check the download as in the harness → "Sitzungsdaten löschen" → pick the same file again (it loads). No page errors, no
external requests. `BASE_URL=<start URL of the running Go launcher>` tests the launcher instead (with CSP and session cookie).

## Android (WebView shell)
The app itself is the same web app (`app/static`, copied at build time); the Android shell only has JVM unit tests
(`cd android && ./gradlew testDebugUnitTest lintDebug assembleDebug`). Runtime test in the emulator (Mac):

```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
npm run test:harness        # also generates the input PDFs in tests/harness/out/input/
adb push tests/harness/out/input/. /sdcard/Download/bmd-harness/
adb shell am start -n de.juliandigitalproducts.blackmydata/.MainActivity
# then in the app: pick files from Download/bmd-harness, redact, save; pull the export and check it:
adb pull /sdcard/Download/ ./android-exports/ && pdftotext android-exports/<file>_geschwaerzt.pdf -
```
