# Reisebuch

Reisetagebuch und Reisekasse als installierbare Web-App (PWA).

- Reisen mit Tagebuch, Ausgaben (Diverses, Nacht, Benzin, Maut) und Abrechnung
- Hauptwährung CHF, jede Ausgabe in eigener Währung mit automatischem EZB-Tageskurs (offline erfasst: wird nachgeholt)
- Tankungen mit Liter und Kilometerstand, Verbrauch von Volltankung zu Volltankung
- Stellplätze mit Bewertung, durchsuchbar über alle Reisen
- Wetter-Tagebuch
- Erinnerung an das Backup
- Läuft offline, Daten bleiben nur auf dem Gerät (Backup als JSON-Datei)

## Installieren (Android)
Link in Chrome öffnen → Menü ⋮ → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.

## Update veröffentlichen
Dateien ändern und in `sw.js` die `VERSION` erhöhen, damit installierte Apps die neue Version laden.
