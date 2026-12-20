# Changelog

## 0.1.11

### English

- On small phones, the setup steps, detection options and privacy information fit the screen.
- Scanned email addresses can now be detected even when text recognition adds spaces around the @ sign.
- English, French and Spanish salutations and labelled fields now help identify names. Double surnames and irregular spacing are handled more reliably. Check every scan before sharing, especially handwriting.
- Names with accents are now better detected in salutations and name fields.
- Use Enter or Space to open the file picker with your keyboard.
- Settings now fit on narrow phone screens without sideways scrolling.

### Deutsch

- Auf kleinen Smartphones passen die Einrichtungsschritte, Erkennungsoptionen und Datenschutzhinweise jetzt auf den Bildschirm.
- Die App erkennt E-Mail-Adressen in Scans auch dann, wenn die Texterkennung Leerzeichen am @-Zeichen einfügt.
- Englische, französische und spanische Anreden und Feldnamen helfen jetzt bei der Erkennung. Doppelnamen und unregelmäßige Abstände werden zuverlässiger berücksichtigt. Prüfen Sie vor der Weitergabe jeden Scan, besonders handschriftliche Stellen.
- Die Erkennung erfasst Namen mit Akzenten in Anreden und Namensfeldern jetzt zuverlässiger.
- Mit der Eingabetaste oder der Leertaste öffnen Sie die Dateiauswahl.
- Auf schmalen Handys passen die Einstellungen jetzt ohne seitliches Scrollen auf den Bildschirm.

## 0.1.10

### English

- PDFs are always opened with script execution turned off, also with future extensions (protection against manipulated fonts).

### Deutsch

- BlackMyData öffnet PDFs mit deaktivierter Skriptausführung. Das schützt auch bei manipulierten Schriften.

## 0.1.9

### English

- Safer export: as soon as one page is redacted, all pages are recreated as images. Before, with some PDFs (mostly
  scans) the images of a redacted page could travel along invisibly in an unchanged page and be recovered with special
  tools. Documents without any redaction stay sharp and unchanged.
- The exported PDF no longer contains empty comment entries on any page.
- Answers from a local AI can no longer manipulate the interface (categories are sanitised).

### Deutsch

- Sobald Sie eine Seite schwärzen, erstellt BlackMyData alle Seiten als Bilder neu. Das verhindert, dass Bilder geschwärzter Seiten unbemerkt in anderen Seiten erhalten bleiben. Ohne Schwärzungen bleibt das Dokument unverändert.
- Beim Export werden leere Kommentare entfernt.
- Antworten lokaler KI-Modelle können die Oberfläche nicht mehr durch manipulierte Kategorien verändern.

## 0.1.8

### English

Versioning restart: from now on BlackMyData is released for all platforms together as version 0.1.8.

> Older versions were removed for compatibility reasons. Please reinstall this version if the old one cannot be updated.

BlackMyData finds personal data in PDFs and images and redacts it permanently, entirely on your own device and without any upload. This version contains everything the app can do:

#### Reading documents

- Any number of files by drag and drop or file picker, with a queue and a status for each document.
- Digital PDFs, scanned PDFs and images (PNG, JPEG, WebP, TIFF, BMP); images are processed as a one-page PDF.
- Text recognition (OCR) with Tesseract for German, English or both combined, word-accurate down to the pixel.
- Optional precise OCR at 300 DPI with binarisation and automatic deskewing; OCR can be run again for single pages.

#### What is detected

- Names and persons, also with titles and forms of address (Herr, Frau, Dr., Prof.) and in signature lines.
- Postal addresses: street, house number, postcode, city.
- E-mail addresses as well as phone, mobile and fax numbers (German and international).
- Bank details: IBAN (with checksum validation), BIC/SWIFT, account numbers.
- German tax ID, tax number, VAT ID, pension and health insurance numbers, ID document data.
- Dates of birth and general dates.
- Companies, banks and organisations (GmbH, AG, e. V. …).
- Your own keywords or regex patterns, optionally case-sensitive.
- Categories can be switched on and off coarsely or finely (e.g. first and last name separately).
- An exception list for terms that must never be redacted (e.g. your own company).

#### Real redaction instead of painting over

- Pages with findings are rasterised and the redaction is burned in; the original text is no longer part of the PDF. Pages without findings stay unchanged.
- Optionally rasterise all pages for maximum safety.
- Pages on which text recognition fails are redacted completely instead of being passed on unchecked.
- Form fields and annotations are checked too and flattened.
- Encrypted PDFs are rebuilt safely on export.

#### Review and adjust

- Preview with page navigation, zoom and a colour-coded list of findings.
- Switch findings on and off one by one; redact logos, stamps or handwriting yourself by drawing a rectangle.
- Five detection levels from "Minimal" to "Maximum" and four redaction strengths (Light, Standard, Strict, Maximum) with a matching safety margin.
- Free choice of redaction colour, optionally with a text label like `[REDACTED]` or `[{CATEGORY}]`, adjustable margin.
- Step-by-step assistant for the first setup.
- Dark and light appearance.

#### Saving

- Download single PDFs or all redacted documents together as a ZIP.
- Selectable file name: with the suffix "_geschwaerzt", the original name, or your own name or suffix.
- Settings can be saved; session data can be deleted at any time.

#### Local AI (optional)

- Without AI, everything runs directly in the app.
- A local language model can help if you want: Ollama, LM Studio, oMLX (Apple Silicon) or your own server on the network (OpenAI-compatible or Ollama API, optionally with an API key).
- Automatic search for running AI servers and installed models; a status shows which AI is ready.
- Optional vision AI correction for uncertain text.
- Help choosing a model that fits your graphics card or your Mac.
- Privacy: for a server outside your own network the app explicitly asks first.

#### Platforms

- **Android** (8.0 or newer): native package; redacted files are saved through the system's save dialog. Two downloads: `arm64-v8a` for almost all current devices, `armeabi-v7a` for older 32-bit devices.
- **macOS** (12 or newer, Apple Silicon and Intel): an app in its own window, works offline.
- **Windows**: installer without admin rights or a portable ZIP; the app opens as its own window in Edge (otherwise Chrome or the default browser) and is only reachable on your own computer.
- **Linux** (amd64): `.deb` package for Debian/Ubuntu or a portable archive.
- **In the browser**: no installation, documents never leave the device.

#### Security of the downloads

- Android apps are signed with the known release key, the macOS app ad hoc. Windows and Linux files are not signed.
- All files of a release are listed with their SHA-256 checksum in `SHA256SUMS.txt`; that file is also signed with minisign (`SHA256SUMS.txt.minisig`).
- License: GNU GPL v3 or later with additional terms; the license texts of all components are included in every app.

### Deutsch

- Ab Version 0.1.8 haben alle Plattformen eine gemeinsame Versionsnummer. Ältere Versionen wurden aus Kompatibilitätsgründen entfernt. Falls die Aktualisierung fehlschlägt, installieren Sie die App neu.
- Öffnen Sie PDFs, Scans und Bilder einzeln oder in der Warteschlange. Die deutsche und englische Texterkennung bietet einen präzisen Modus mit automatischer Ausrichtung.
- Prüfen Sie Vorschläge für Namen, Adressen, Kontaktdaten, Bankdaten, Kennnummern, Datumsangaben und Organisationen. Eigene Suchbegriffe, Suchmuster und Ausnahmen ergänzen die Auswahl.
- In der Vorschau können Sie Treffer einzeln anpassen und Bereiche wie Unterschriften von Hand markieren. Wählen Sie Farbe, Beschriftung und Sicherheitsabstand.
- Geschwärzte Seiten werden als Bilder neu erstellt. Bei fehlgeschlagener Texterkennung wird die betroffene Seite vollständig geschwärzt. Formularfelder und Anmerkungen werden ebenfalls geprüft.
- Speichern Sie einzelne PDFs oder ein ZIP mit mehreren Dokumenten. Dateinamen lassen sich anpassen, Einstellungen speichern und Sitzungsdaten löschen.
- Die Verarbeitung läuft standardmäßig auf dem Gerät. Optional können Sie ein lokales Sprachmodell oder einen eigenen Server verbinden. Vor dem Zugriff auf einen Server außerhalb des eigenen Netzwerks fragt die App nach.
- BlackMyData ist für Android, macOS, Windows, Linux und im Browser verfügbar. Android-Pakete sind mit dem Veröffentlichungsschlüssel signiert. Für macOS gibt es eine Ad-hoc-Signatur. Windows- und Linux-Dateien sind unsigniert. Die Prüfsummenliste ist mit minisign signiert.
