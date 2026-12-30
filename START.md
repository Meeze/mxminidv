# MxMedia starten

Mit Node.js 22 im Hauptverzeichnis des entpackten Builds starten. Im Quellpaket zuerst `npm ci` und `npm run build` ausführen.

```sh
node server.mjs
```

Im Browser [127.0.0.1:4200](http://127.0.0.1:4200) öffnen. Mit der Umgebungsvariable `PORT` kann der Port angepasst werden. Der Server lauscht nur lokal und benötigt im Build keine weiteren Pakete.

## Optionaler lokaler Posteingang

Ohne Posteingang kann das Formular eine Textdatei speichern. Für einen lokalen Empfang den Server beenden und mit einem privaten Ordner außerhalb des Projekts starten.

PowerShell

```powershell
$env:MX_INBOX = Join-Path $HOME 'MxMedia-Anfragen'
node server.mjs
```

Linux oder macOS

```sh
MX_INBOX="$HOME/MxMedia-Anfragen" node server.mjs
```

Eine bestätigte Anfrage erzeugt eine JSON-Datei im angegebenen Ordner. Der Ordner enthält Namen, E-Mail-Adressen und Nachrichtentexte im Klartext und darf nicht öffentlich zugänglich sein. Es werden weder E-Mails noch Zahlungen ausgelöst. Die separat gelieferte HTML-Datei bleibt immer im Entwurfsmodus.

## Statisches Hosting

Als Webroot nur `dist/mxmedia/browser` verwenden. Die SPA erwartet die Domainwurzel und eine Weiterleitung von Seitenpfaden auf `index.html`. Die Lizenzhinweise in `dist/mxmedia` beibehalten. Vor dem Livebetrieb die Angaben zum Anbieter, den Datenschutz, die Lieferoptionen und den Anfrageempfang im Quellprojekt vervollständigen und neu bauen.
