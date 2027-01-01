# Product Requirements · v0.1

Alle Punkte sind Anforderungen. Die Umsetzung steht aus.

## Prototyp ohne Versand

| ID | Aufgabe | Abnahmekriterium |
| --- | --- | --- |
| P01 | Einladung beginnen | Ein Beispiel lässt sich ohne Registrierung oder Kontoeinrichtung bearbeiten. |
| P02 | Inhalte ändern | Titel, Datum, Uhrzeit, Ort, Absender und optionales Bild erscheinen sofort in der Vorschau. |
| P03 | Gestaltung wechseln | Alle drei Layoutfamilien übernehmen Bild, Alternativtext, Logo und Text ohne Verlust. |
| P04 | Ergebnis prüfen | Bei 320 und 640 Pixel Breite bleiben lange Titel und Ortsangaben vollständig lesbar. |
| P05 | Fehler korrigieren | Fehlende Pflichtangaben werden direkt am Feld erklärt. Korrekturen erhalten alle übrigen Eingaben. |

## Voraussetzungen für einen Versandpilot

| ID | Anforderung | Abnahmekriterium |
| --- | --- | --- |
| M01 | Lokale Entwürfe | Nach Neustart sind Entwurf und Bild verfügbar. Änderungen können als Kopie gespeichert werden. |
| M02 | Konten | Ein freigegebenes Testkonto kann verbunden und getrennt werden. Zugangsdaten liegen im geschützten Speicher des Betriebssystems. |
| M03 | Kontakte | CSV-Import zeigt ungültige und doppelte Adressen vor Übernahme. Export und Löschung funktionieren lokal. |
| M04 | Abmeldungen | Abmeldungen lassen sich erfassen. Gesperrte Adressen bleiben auch nach erneutem Import vom Versand ausgeschlossen. |
| M05 | Versandfreigabe | Testmail und Verteiler sind getrennt. Vor dem Versand erscheinen Absender, Betreff und Empfängerzahl. Keine fremde Adresse ist für Empfänger sichtbar. |
| M06 | Unterbrechung | Nach Abbruch sind bestätigte, fehlgeschlagene und unklare Übergaben unterscheidbar. Unklare Fälle werden nie automatisch erneut versendet. |
| M07 | Darstellung | HTML und Textfassung vermitteln dieselben Kerndaten. Ohne Bilder bleiben Anlass, Termin, Ort und Absender verständlich. |

## Technische Grenzen

- Kandidaten sind iCloud Mail, Gmail, Google Workspace, Outlook.com, Microsoft 365 und institutionelles SMTP. Für jede Anbindung sind Anmeldung, Richtlinien, Kontolimits und Fehlerverhalten separat zu prüfen.
- Lokale Adressverwaltung schließt die Verarbeitung durch den gewählten Versanddienst ein, sobald eine Nachricht versendet wird. Keine zentrale Kopie der Kontaktliste bei Busy Mars.
- Die Vorschau ist eine Annäherung. Schrift, Farben und Abstände können je nach Mailprogramm abweichen. Eine Serverbestätigung belegt keine Zustellung im Posteingang.
- Vor einem Verteilerpilot müssen Einwilligung, Abmeldeweg und die Verarbeitung eingehender Abmeldungen geklärt sein. Eine rein lokale Sperrliste löst den Eingang von Abmeldungen noch nicht.

[Roadmap](roadmap.md) · [Zur Übersicht](../README.md)
