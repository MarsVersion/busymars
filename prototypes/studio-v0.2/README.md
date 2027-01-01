# Busy Mars · Designstudie 0.4

BM-01 / BM-02 · Stand 1. Januar 2027 · zur gestalterischen Begutachtung

## Öffnen
Die Datei `index.html` herunterladen und lokal im Browser öffnen. Keine Installation, kein Server, keine Registrierung und keine Internetverbindung nötig. In GitHub wird HTML als Quelltext angezeigt.

## Ausprobieren
1. Zwischen Minimal, Editorial und Image First wechseln. Die gewählte Familie ist in der Galerie markiert.
2. Anlass über Eröffnung, Konzert oder Veranstaltung wählen.
3. Titel, Termin, Ort und Absender direkt in der Einladung ändern. Über „Inhalte“ die Inhaltsleiste öffnen, falls Felder bevorzugt werden.
4. Optional Motiv und Logo einsetzen. Für ein eigenes Motiv eine kurze Bildbeschreibung ergänzen. Bilder können auch entfernt werden.
5. Zoom mit −, Einpassen und + steuern. Mobil oder Desktop wählen. Lange Titel, Hochformat und fehlendes Logo prüfen.
6. Bei Minimal die geometrische Dekoration ein- oder ausblenden.
7. „Vorschau prüfen“ nutzen; fehlende Inhalte werden am Entwurf markiert. Über „Bearbeiten“ zurückkehren.

Alle Daten bleiben in der aktuellen Browser-Sitzung. Beim Neuladen gehen Änderungen verloren. Das abstrakte Beispielmotiv und Raum Nord sind synthetisch. Die Studie sendet keine E-Mail, speichert keine Kontakte und erzeugt noch kein versandfertiges HTML.

## Prüfung
`node --test test-model.cjs` führt sechs Tests ohne zusätzliche Pakete aus. Sie prüfen Initialzustand, Layout- und Größenwechsel ohne Datenverlust, Pflichtfelder, Bildbeschreibung, ungültige Eingaben und Syntax/Offline-Struktur.

Ergebnis am 1. Januar 2027: 6/6 Modelltests bestanden. Im Browser geprüft: Layoutwechsel, Live-Vorschau, Anlasswahl ohne Beschnitt, eingeklappte Inhaltsleiste, Zoom und Einpassen, optionale Minimal-Geometrie, Hochformat ohne Beschnitt, Logo, Pflichtfeldmarkierung am Entwurf, Vorschau ohne bearbeitbare Textfelder, Tastaturfokus, schmale Layoutwahl und 320/640 px Lesbarkeit. Der Usability-Test mit Personen bleibt offen.

## Übergabe
Diese eigenständige HTML-Datei zeigt Design und Arbeitsablauf. Sie ist keine Architekturentscheidung für die spätere App. Vor einer Portierung Design besprechen und Usability-Tests durchführen. Das Layout innerhalb des Mailinhalts braucht eine getrennte Rendering-Implementierung und reale Clienttests.
