# Änderungen

## 0.1.10

- PDFs werden immer mit abgeschalteter Skript-Ausführung geöffnet, auch bei künftigen Erweiterungen (Schutz gegen präparierte Schriftarten).

## 0.1.9

- Sicherer Export: Sobald eine Seite geschwärzt wird, werden alle Seiten als Bild neu erzeugt. Bisher konnten bei
  manchen PDFs (vor allem Scans) die Bilder einer geschwärzten Seite unsichtbar in einer unveränderten Seite
  mitreisen und mit Spezialwerkzeugen wieder herausgeholt werden. Dokumente ganz ohne Schwärzung bleiben unverändert scharf.
- Die exportierte PDF enthält auf keiner Seite mehr leere Kommentar-Einträge.
- Antworten einer lokalen KI können die Oberfläche nicht mehr manipulieren (Kategorien werden bereinigt).

## 0.1.8

Neustart der Versionierung: BlackMyData erscheint ab jetzt für alle Plattformen gemeinsam als Version 0.1.8.

> Ältere Versionen wurden aus Kompatibilitätsgründen entfernt. Bitte diese Version neu installieren, falls sich die alte nicht aktualisieren lässt.

BlackMyData findet personenbezogene Daten in PDFs und Bildern und schwärzt sie dauerhaft – komplett auf dem eigenen Gerät, ohne Upload. Diese Version enthält alles, was die App kann:

### Dokumente einlesen

- Beliebig viele Dateien per Drag & Drop oder Dateiauswahl, mit Warteschlange und Statusanzeige je Dokument.
- Digitale PDFs, gescannte PDFs und Bilder (PNG, JPEG, WebP, TIFF, BMP); Bilder werden als einseitiges PDF verarbeitet.
- Texterkennung (OCR) mit Tesseract für Deutsch, Englisch oder beides kombiniert, wortgenau bis auf Pixelebene.
- Wahlweise genaue OCR mit 300 DPI, Binarisierung und automatischer Schräglagen-Korrektur; OCR lässt sich für einzelne Seiten erneut ausführen.

### Was erkannt wird

- Namen und Personen, auch mit Titel und Anrede (Herr, Frau, Dr., Prof.) und in Unterschriftenzeilen.
- Anschriften: Straße, Hausnummer, Postleitzahl, Ort.
- E-Mail-Adressen sowie Telefon-, Mobil- und Faxnummern (deutsch und international).
- Bankdaten: IBAN (mit Prüfsummen-Kontrolle), BIC/SWIFT, Kontonummern.
- Steuer-ID, Steuernummer, USt-IdNr., Renten- und Krankenversichertennummern, Ausweisdaten.
- Geburtsdaten und allgemeine Datumsangaben.
- Firmen, Banken und Organisationen (GmbH, AG, e. V. …).
- Eigene Stichwörter oder Regex-Muster, wahlweise mit exakter Groß-/Kleinschreibung.
- Kategorien grob oder fein (z. B. Vorname und Nachname getrennt) an- und abwählbar.
- Ausnahmeliste für Begriffe, die nie geschwärzt werden sollen (z. B. die eigene Firma).

### Echt schwärzen statt übermalen

- Seiten mit Treffern werden gerastert und die Schwärzung eingebrannt; der ursprüngliche Text ist danach nicht mehr im PDF enthalten. Seiten ohne Treffer bleiben unverändert.
- Optional alle Seiten rastern für maximale Sicherheit.
- Seiten, auf denen die Texterkennung fehlschlägt, werden vollständig geschwärzt statt ungeprüft übernommen.
- Formularfelder und Anmerkungen werden mitgeprüft und abgeflacht.
- Verschlüsselte PDFs werden beim Export sicher neu aufgebaut.

### Prüfen und anpassen

- Vorschau mit Seitennavigation, Zoom und farbig sortierter Trefferliste.
- Treffer einzeln an- und abschalten; Logos, Stempel oder Handschrift per gezogenem Rechteck selbst schwärzen.
- Fünf Erkennungsstufen von „Minimal“ bis „Maximal“ und vier Schwärzungsstärken (Leicht, Standard, Streng, Maximal) mit passendem Sicherheitsrand.
- Schwärzungsfarbe frei wählbar, optional mit Textlabel wie `[GESCHWÄRZT]` oder `[{CATEGORY}]`, einstellbarer Rand.
- Schritt-für-Schritt-Assistent für die Ersteinrichtung.
- Dunkles und helles Erscheinungsbild.

### Speichern

- Einzeln als PDF herunterladen oder alle geschwärzten Dokumente gesammelt als ZIP.
- Dateiname wählbar: mit Zusatz „_geschwaerzt“, Originalname oder eigener Name bzw. eigenes Suffix.
- Einstellungen lassen sich speichern; Sitzungsdaten können jederzeit gelöscht werden.

### Lokale KI (optional)

- Ohne KI läuft alles direkt in der App.
- Auf Wunsch hilft ein lokales Sprachmodell: Ollama, LM Studio, oMLX (Apple Silicon) oder ein eigener Server im Netzwerk (OpenAI-kompatibel oder Ollama-Schnittstelle, optional mit API-Schlüssel).
- Automatische Suche nach laufenden KI-Servern und installierten Modellen; Statusanzeige, welche KI bereitsteht.
- Optionale Vision-KI-Korrektur für unsichere Textstellen.
- Empfehlungshilfe, welches Modell zur eigenen Grafikkarte bzw. zum eigenen Mac passt.
- Datenschutz: Für einen Server außerhalb des eigenen Netzes fragt die App vorher ausdrücklich nach.

### Plattformen

- **Android** (ab Android 8.0): eigene App; geschwärzte Dateien werden über den Speichern-Dialog des Systems abgelegt. Zwei Download-Varianten: `arm64-v8a` für fast alle aktuellen Geräte, `armeabi-v7a` für ältere 32-Bit-Geräte.
- **macOS** (ab macOS 12, Apple Silicon und Intel): eigene App im eigenen Fenster, läuft offline.
- **Windows**: Installer ohne Adminrechte oder portable ZIP-Datei; die App öffnet sich als eigenes Fenster in Edge (ersatzweise Chrome oder Standardbrowser) und ist nur auf dem eigenen Computer erreichbar.
- **Linux** (amd64): `.deb`-Paket für Debian/Ubuntu oder portables Archiv zum Entpacken und Starten.
- **Im Browser**: ohne Installation, Dokumente verlassen das Gerät nicht.

### Sicherheit der Downloads

- Android-Apps sind mit dem bekannten Release-Schlüssel signiert, die macOS-App ad hoc. Windows- und Linux-Dateien sind nicht signiert.
- Alle Dateien eines Releases stehen mit ihrer SHA-256-Prüfsumme in `SHA256SUMS.txt`; diese Datei ist zusätzlich mit minisign signiert (`SHA256SUMS.txt.minisig`).
- Lizenz: GNU GPL v3 oder später mit Zusatzbedingungen; die Lizenztexte aller Bestandteile sind in jeder App enthalten.
