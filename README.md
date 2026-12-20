# 🛡️ BlackMyData

**Finds personal data in PDFs automatically and really redacts it. Local, no upload.** · [Deutsch weiter unten](#deutsch)

BlackMyData reads digital and scanned PDFs, detects names, addresses, bank details and more with OCR and PII detection tuned for German documents, and removes them permanently. A local language model (Ollama or oMLX) can help if you want. For everyone who has to pass on documents without passing on personal data.

<img width="1832" alt="BlackMyData: web app and desktop editor with redaction canvas, automatic GDPR detection and bounding boxes" src="docs/screenshots/bmd-dark.png" />

---

## What BlackMyData does

**Read and detect**
- Any number of PDFs by drag and drop, with a queue and status display.
- Digital PDFs, scans and image files; text recognition with Tesseract OCR (German and English), word-accurate down to the pixel.

**Finds personal data, also in running text**
- Names of persons (e.g. after *Herr*, *Frau*, *Dr.*, in signature lines like *gez.*)
- Postal addresses: streets, house numbers, postcodes, cities
- Contact details: e-mail, phone and mobile numbers (German and international)
- Financial data: IBAN (checksum verified), BIC/SWIFT, account numbers
- Government and tax data: German tax ID, tax number, pension and health insurance number
- Dates and dates of birth in common notations
- Organisations (GmbH, AG, e.V. …)
- Your own keywords or regex patterns

**Real redaction, not painting over**
- Affected pages are rasterised and the redaction is burned in; the original text layer is gone afterwards.
- Pages on which OCR fails are redacted completely instead of being passed on unchecked. Form fields and annotations are flattened and checked as well.
- Findings can be switched on and off one by one in the editor; mark logos, stamps or handwritten notes with a rectangle.
- Download as a single PDF (`filename_geschwaerzt.pdf`) or bundled as a ZIP.

**The way you want it**
- Redaction style: black, dark grey or white, optionally with a text label like `[REDACTED]` or `[{CATEGORY}]`, adjustable padding.
- Data categories can be switched individually; allowlist for terms that must never be redacted.
- Three modes: ⚡ **Turbo** (regex & heuristics, ~0.2 s/page), ⚖️ **Balanced** (automatic scan detection, 200 DPI OCR), 🧠 **AI DeepScan** (a local LLM reads the whole text, 300 DPI OCR).
- Calm interface with dark/light mode, zoom, page navigation and a colour-coded list of findings.

**Local AI**
- Ollama (`http://127.0.0.1:11434`) is detected automatically, including installed models.
- oMLX on port 1060 for Apple Silicon MLX models.

---

## Get started

- **macOS:** open `BlackMyData.app` from the ZIP with a double click. On first start, right-click → "Open" once, because the app is not notarised by Apple. Works offline in its own window.
- **Windows:** installer or portable ZIP; `BlackMyData.exe` starts the app without further installation.
- **Linux:** install the `.deb` package on Debian/Ubuntu, or unpack the portable `.tar.gz` and start `BlackMyData` or `start.sh`.
- **Android:** install the matching APK (Android 8.0 or newer): `arm64-v8a` for current 64-bit devices, `armeabi-v7a` for older 32-bit devices.
- **In the browser:** [allinonemediamanager.de/blackmydata/run/](https://allinonemediamanager.de/blackmydata/run/), runs entirely in the browser, documents never leave the device.
- **Local AI:** run `ollama serve` in a terminal and the app finds the models right away. If oMLX is running, its models appear in the list. The status badge at the top right shows which AI is ready.

## Download

Every release contains 7 public packages (plus `SHA256SUMS.txt` and the minisign signature `SHA256SUMS.txt.minisig`, verifiable with [`minisign.pub`](minisign.pub)):

| Platform | Format | |
| :--- | :--- | :--- |
| **macOS** | `BlackMyData-macOS-<ver>.zip` (`BlackMyData.app`) | Apple Silicon and Intel (ad hoc signed) |
| **Windows** | `BlackMyData-Windows-Setup-<ver>.exe` / `BlackMyData-Windows-Portable-<ver>.zip` | Setup installer or portable |
| **Linux** | `BlackMyData-Linux-amd64-<ver>.deb` / `BlackMyData-Linux-Portable-<ver>.tar.gz` | Debian/Ubuntu package or portable archive (amd64) |
| **Android** | `BlackMyData-Android-arm64-v8a-<ver>.apk` / `BlackMyData-Android-armeabi-v7a-<ver>.apk` | Android 8.0 or newer (`arm64-v8a` / `armeabi-v7a`) |
| **Web** | HTML / JS | in the browser, no upload to a server |

- Project page & downloads: **[allinonemediamanager.de/blackmydata/](https://allinonemediamanager.de/blackmydata/)**
- Directly in the browser: **[allinonemediamanager.de/blackmydata/run/](https://allinonemediamanager.de/blackmydata/run/)**
- All binaries: [Releases](https://git.juliandigitalproducts.de/jdaniels/BlackMyData/releases) (file names include the version, e.g. `BlackMyData-Android-arm64-v8a-0.1.8.apk`)
- Source code: [git.juliandigitalproducts.de/jdaniels/BlackMyData](https://git.juliandigitalproducts.de/jdaniels/BlackMyData) · [GitHub](https://github.com/juliandigitalproducts/BlackMyData)

Building, tests, CI and signing are described in [docs/BUILD.md](docs/BUILD.md).

---

## Privacy

- No telemetry, no analytics, no accounts: documents and settings stay on your device or in your browser.
- The only exception: if you enter an AI server (Ollama, LM Studio, oMLX), the document text goes to exactly that server. The default is `127.0.0.1`. If you enter an address outside your own network (e.g. a cloud provider), page text and, with vision correction, image crops go there; the app explicitly asks once per server.
- Detection is heuristic. BlackMyData helps you redact but does not replace a review: check the results before you pass them on (see the disclaimer of warranty, §§ 15–16 of the [GPL-3.0](LICENSE)).

## License

Versions up to and including v1.0.7: MIT. From the next version on: GPL-3.0-or-later.

BlackMyData is free software under the GNU General Public License, version 3 or (at your option) any later version; full text in [LICENSE](LICENSE). Additional terms under section 7 GPLv3 (trademarks, marking of modified versions) are in [LICENSE-EXCEPTIONS.md](LICENSE-EXCEPTIONS.md). Our own source files carry the header `SPDX-License-Identifier: GPL-3.0-or-later`.

Third-party components and their licenses: [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md); the full texts are in [`app/static/licenses/`](app/static/licenses/) and ship with every package (APK, Windows, macOS, Linux, web).

Contributions: see [CONTRIBUTING.md](CONTRIBUTING.md).

## Trademarks

The license grants no rights to the names "BlackMyData" and "Julian Digital Products" or to the logos, icons and other brand features of the program. Modified versions must be distributed under a different name and with different icons, be marked as modified and must not suggest that they originate from or are endorsed by the original author. Images and graphics in this repository are works of Julian Digital Products and, unless stated otherwise, are not licensed for use outside this program. The binding wording is in [LICENSE-EXCEPTIONS.md](LICENSE-EXCEPTIONS.md).

## Provider

juliandigitalproducts · [juliandigitalproducts.de](https://juliandigitalproducts.de/) · [Imprint](https://juliandigitalproducts.de/impressum/) · [Privacy policy](https://juliandigitalproducts.de/datenschutzerklaerung/)

---

## Deutsch

**Personenbezogene Daten in PDFs automatisch finden und wirklich schwärzen – lokal, ohne Upload.**

BlackMyData liest digitale und gescannte PDF-Dokumente ein, erkennt per OCR und deutscher PII-Erkennung Namen, Adressen, Kontodaten und mehr und entfernt sie dauerhaft. Auf Wunsch hilft ein lokales Sprachmodell (Ollama oder oMLX) mit. Für alle, die Dokumente weitergeben müssen, ohne dabei personenbezogene Daten mitzuschicken.

---

### Was BlackMyData kann

**Einlesen und erkennen**
- Beliebig viele PDFs per Drag & Drop, mit Warteschlange und Statusanzeige.
- Digitale PDFs, Scans und Bilddateien; Texterkennung mit Tesseract OCR (Deutsch und Englisch), wortgenau bis auf Pixelebene.

**Findet personenbezogene Daten – auch im Fließtext**
- Personennamen (z. B. nach *Herr*, *Frau*, *Dr.*, in Unterschriftenzeilen wie *gez.*)
- Anschriften: Straßen, Hausnummern, Postleitzahlen, Orte
- Kontaktdaten: E-Mail, Telefon- und Mobilnummern (deutsch und international)
- Finanzdaten: IBAN (per Prüfsumme geprüft), BIC/SWIFT, Kontonummern
- Behörden- und Steuerdaten: Steuer-ID, Steuernummer, Renten- und Krankenversichertennummer
- Datums- und Geburtsangaben in gängigen Schreibweisen
- Organisationen (GmbH, AG, e.V. …)
- Eigene Stichwörter oder Regex-Muster

**Schwärzt echt – nicht nur übermalt**
- Betroffene Seiten werden gerastert, die Schwärzung eingebrannt; die ursprüngliche Textebene ist danach nicht mehr enthalten. Seiten ohne Fundstelle bleiben unverändert.
- Seiten, auf denen die OCR fehlschlägt, werden vollständig geschwärzt statt ungeprüft übernommen. Formularfelder und Anmerkungen werden abgeflacht und ebenfalls geprüft.
- Treffer lassen sich im Editor einzeln an- und abschalten; Logos, Stempel oder handschriftliche Vermerke markierst du per Freihand-Rechteck.
- Download als einzelnes PDF (`dateiname_geschwaerzt.pdf`) oder gebündelt als ZIP.

**Nach deinen Vorstellungen**
- Schwärzungsstil: Schwarz, Dunkelgrau oder Weiß, optional mit Textlabel wie `[GESCHWÄRZT]` oder `[{CATEGORY}]`, einstellbare Polsterung.
- Datenkategorien einzeln an- und abwählbar; Whitelist für Begriffe, die nie geschwärzt werden sollen.
- Drei Modi: ⚡ **Turbo** (Regex & Heuristik, ~0.2 s/Seite), ⚖️ **Ausgewogen** (automatische Scan-Erkennung, 200-DPI-OCR), 🧠 **KI DeepScan** (lokales LLM liest den ganzen Text, 300-DPI-OCR).
- Ruhige Oberfläche mit Dark/Light Mode, Zoom, Seitennavigation und farbig sortierter Trefferliste.

**Lokale KI**
- Ollama (`http://127.0.0.1:11434`) wird automatisch erkannt, samt installierter Modelle.
- oMLX auf Port 1060 für Apple-Silicon-MLX-Modelle.

---

### Loslegen

- **macOS:** `BlackMyData.app` aus dem ZIP per Doppelklick öffnen. Beim ersten Start einmal Rechtsklick → „Öffnen“, weil die App nicht von Apple notarisiert ist. Läuft offline im eigenen Fenster.
- **Windows:** Installer oder portables ZIP – `BlackMyData.exe` startet die App ohne weitere Installation.
- **Linux:** `.deb`-Paket für Debian/Ubuntu installieren oder das portable `.tar.gz` entpacken und `BlackMyData` bzw. `start.sh` starten.
- **Android:** Passendes APK installieren (ab Android 8.0): `arm64-v8a` für aktuelle 64-Bit-Geräte, `armeabi-v7a` für ältere 32-Bit-Geräte.
- **Im Browser:** [allinonemediamanager.de/blackmydata/run/](https://allinonemediamanager.de/blackmydata/run/) – läuft komplett im Browser, Dokumente verlassen das Gerät nicht.
- **Lokale KI:** `ollama serve` im Terminal starten – die App findet die Modelle sofort. Ist oMLX aktiv, erscheinen dessen Modelle in der Auswahl. Das Status-Badge oben rechts zeigt, welche KI bereitsteht.

### Download

Jedes Release umfasst 7 öffentliche Pakete (sowie `SHA256SUMS.txt` und die minisign-Signatur `SHA256SUMS.txt.minisig`, prüfbar mit [`minisign.pub`](minisign.pub)):

| Plattform | Format | |
| :--- | :--- | :--- |
| **macOS** | `BlackMyData-macOS-<ver>.zip` (`BlackMyData.app`) | Apple Silicon und Intel (ad hoc signiert) |
| **Windows** | `BlackMyData-Windows-Setup-<ver>.exe` / `BlackMyData-Windows-Portable-<ver>.zip` | Setup-Installer oder portabel |
| **Linux** | `BlackMyData-Linux-amd64-<ver>.deb` / `BlackMyData-Linux-Portable-<ver>.tar.gz` | Debian/Ubuntu-Paket oder portables Archiv (amd64) |
| **Android** | `BlackMyData-Android-arm64-v8a-<ver>.apk` / `BlackMyData-Android-armeabi-v7a-<ver>.apk` | ab Android 8.0 (`arm64-v8a` / `armeabi-v7a`) |
| **Web** | HTML / JS | im Browser, ohne Server-Upload |

- Projektseite & Downloads: **[allinonemediamanager.de/blackmydata/](https://allinonemediamanager.de/blackmydata/)**
- Direkt im Browser: **[allinonemediamanager.de/blackmydata/run/](https://allinonemediamanager.de/blackmydata/run/)**
- Alle Binärdateien: [Releases](https://git.juliandigitalproducts.de/jdaniels/BlackMyData/releases) (Dateinamen mit Version, z. B. `BlackMyData-Android-arm64-v8a-0.1.8.apk`)
- Quellcode: [git.juliandigitalproducts.de/jdaniels/BlackMyData](https://git.juliandigitalproducts.de/jdaniels/BlackMyData) · [GitHub](https://github.com/juliandigitalproducts/BlackMyData)

Bauen, Tests, CI und Signatur stehen in [docs/BUILD.md](docs/BUILD.md).

---

### Datenschutz

- Keine Telemetrie, keine Analyse, keine Konten: Dokumente und Einstellungen bleiben auf dem eigenen Gerät bzw. im Browser.
- Einzige Ausnahme: Wer einen KI-Server (Ollama, LM Studio, oMLX) einträgt, schickt den Dokumenttext an genau diesen Server. Standard ist `127.0.0.1`. Wird eine Adresse außerhalb des eigenen Netzes (z. B. ein Cloud-Anbieter) eingetragen, gehen Seitentext und bei der Vision-Korrektur Bildausschnitte dorthin – die App fragt dafür einmal pro Server ausdrücklich nach.
- Die Erkennung ist heuristisch. BlackMyData unterstützt beim Schwärzen, ersetzt aber keine Prüfung: Ergebnisse vor der Weitergabe kontrollieren (siehe Gewährleistungsausschluss, §§ 15–16 der [GPL-3.0](LICENSE)).

### Lizenz

Versionen bis einschließlich v1.0.7: MIT. Ab der nächsten Version: GPL-3.0-or-later.

BlackMyData ist freie Software unter der GNU General Public License, Version 3 oder (nach Wahl) jeder späteren Version – Volltext in [LICENSE](LICENSE). Zusätzliche Bedingungen nach § 7 GPLv3 (Marken, Kennzeichnung veränderter Versionen) stehen in [LICENSE-EXCEPTIONS.md](LICENSE-EXCEPTIONS.md). Eigene Quelldateien tragen den Header `SPDX-License-Identifier: GPL-3.0-or-later`.

Fremdkomponenten und ihre Lizenzen: [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md); die Volltexte liegen in [`app/static/licenses/`](app/static/licenses/) und werden in jedes Paket (APK, Windows, macOS, Linux, Web) mitgeliefert – in der App unter „Datenschutz, Architektur & Lizenzen“.

Beiträge: siehe [CONTRIBUTING.md](CONTRIBUTING.md).

### Marken

Die Lizenz gewährt keine Rechte an den Namen „BlackMyData“ und „Julian Digital Products“ sowie an Logos, Icons und anderen Markenmerkmalen des Programms. Veränderte Versionen müssen unter einem anderen Namen und mit anderen Icons verbreitet werden, als verändert gekennzeichnet sein und dürfen nicht den Eindruck erwecken, vom ursprünglichen Autor zu stammen oder von ihm unterstützt zu werden. Bilder und Grafiken in diesem Repository sind Werke von Julian Digital Products und – sofern nicht anders angegeben – nicht zur Verwendung außerhalb dieses Programms lizenziert. Verbindlich ist der Wortlaut in [LICENSE-EXCEPTIONS.md](LICENSE-EXCEPTIONS.md).

### Anbieter

juliandigitalproducts · [juliandigitalproducts.de](https://juliandigitalproducts.de/) · [Impressum](https://juliandigitalproducts.de/impressum/) · [Datenschutzerklärung](https://juliandigitalproducts.de/datenschutzerklaerung/)
