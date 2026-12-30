# MxMedia MiniDV

Angular 19 standalone SPA. Grundlage ist `website/mxmediacam` bei `68bb56d`.

## Entwicklung

Node.js 22 mit npm nutzen. Für Karma wird Chrome benötigt.

```sh
npm ci
npm start
```

```sh
npm test -- --watch=false --browsers=ChromeHeadless
npm run test:server
npm run preview
npx prettier@3.5.3 --check src tools/preview.mjs angular.json server.mjs server.test.mjs .github
```

Der letzte Build liegt in `dist/mxmedia/browser/`. Die interaktive Einzeldatei `dist/mxminidv-demo.html` enthält Schriften, Grafiken, Anwendung und beide Sprachen. Sie verwendet Hash-Routing und speichert nur lokale Textentwürfe. Es findet kein Serverversand statt. Die Auswahl der Sprache wird bei verfügbarem Browserspeicher lokal gemerkt.

Optional ergänzt `python tools/static-preview.py` einen statischen ersten Bildschirm für Dateibetrachter ohne JavaScript. Dafür Python mit Playwright und Chromium verwenden. `CHROME_BIN` kann auf ein vorhandenes Chrome zeigen. Dieser Schritt betrifft nur die Einzeldatei.

## Aufbau

| Ort | Zuständigkeit |
| --- | --- |
| `src/app/` | App-Shell, Routen, Seiten, Sprachwahl und Konfiguration |
| `src/app/home/home.content.ts` | Reine Abbildung von Konfiguration und Sprache auf Stage, Aktionen und Schritte |
| `src/component/sections/` | Stage, Ablauf und Anfrageformular |
| `src/component/standalone/` | Navigation, Footer, Dialog und Icons |
| `src/component/content.ts` | Typisierte Verträge für Eingaben und Anfragen |
| `src/services/inquiry.service.ts` | HTTP, Zeitlimit und Bestätigung |
| `src/style/` | Gemeinsame Farben, Typografie, Verhalten und Breakpoints |

Die Pfade `/home`, `/services`, `/projects`, `/contact`, `/impress` und `/attention` bleiben erreichbar. Die leere Route führt zur Startseite. Sonstige Pfade laden die Fehlerseite. Der Webserver muss direkte Seitenaufrufe an die SPA weitergeben.

## Konfiguration und Veröffentlichung

- In `src/app/site.config.ts` die Anbieterangaben, Kontaktadresse und erlaubten Profile eintragen. Platzhalter für fremde Konten sind entfernt. Fehlende Profile bleiben ausgeblendet. In den Auswahllisten jeweils mindestens eine Option belassen.
- Beide Dateien in `src/app/locales/` gemeinsam pflegen. Die Angaben zum Angebot, zur Bandrückgabe und zur Lieferung vor einer Veröffentlichung bestätigen. Die Kontaktstrecke nimmt unverbindliche Anfragen an. Es gibt keine Preisberechnung, Zahlung oder verbindliche Bestellung.
- Lokale Bilder aus dem ursprünglichen Projekt bleiben im Quellpaket erhalten. Im Build werden die historischen PNG-, JPG- und ICO-Dateien ausgelassen. Bei einem Bildwechsel auch die Zuordnung in `tools/preview.mjs` anpassen. Das Kassettenmotiv wurde für die Vorschau generiert. Mx-Zeichen, lokale Schriften und SVG-Icons ersetzen die externen Platzhalter. Schrift- und Iconlizenzen liegen in `public/`.
- Im statischen Betrieb ist der Versand deaktiviert. Für einen eigenen Dienst kann `inquiryEndpoint` auf einen API-Pfad derselben Domain zeigen. Er erhält per POST ein JSON-Objekt vom Typ `Inquiry` und muss nach Annahme mit HTTP 2xx und `{"accepted":true}` antworten. Ohne Bestätigung bleiben die Eingaben bestehen.
- Alternativ den mitgelieferten lokalen Posteingang wie in `START.md` aktivieren. Vor einem öffentlichen Einsatz Zugriffsschutz, Aufbewahrung, Datenschutzinformationen, HTTPS und Begrenzungen für eingehende Anfragen einrichten. Keine privaten Daten oder Zugangsschlüssel in die Frontend-Konfiguration übernehmen.
