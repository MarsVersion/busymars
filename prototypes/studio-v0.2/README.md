# Busy Mars · Designstudie 0.2

BM-01 / BM-02 · Stand 1. Januar 2027 · zur gestalterischen Begutachtung

## Öffnen
Die Datei `index.html` herunterladen und lokal im Browser öffnen. Keine Installation, kein Server, keine Registrierung und keine Internetverbindung nötig. In GitHub wird HTML als Quelltext angezeigt.

## Ausprobieren
1. Zwischen Minimal, Editorial und Image First wechseln.
2. Titel, Termin, Ort und Absender direkt in der Einladung oder im Inhaltsbereich ändern.
3. Optional Motiv und Logo einsetzen. Für ein eigenes Motiv eine kurze Bildbeschreibung ergänzen. Bilder können auch entfernt werden.
4. Mobil oder Desktop wählen. Lange Titel, Hochformat und fehlendes Logo prüfen.
5. „Vorschau prüfen“ nutzen; fehlende Inhalte werden markiert. Über „Bearbeiten“ zurückkehren.

Alle Daten bleiben in der aktuellen Browser-Sitzung. Beim Neuladen gehen Änderungen verloren. Das abstrakte Beispielmotiv und Raum Nord sind synthetisch. Die Studie sendet keine E-Mail, speichert keine Kontakte und erzeugt noch kein versandfertiges HTML.

## Prüfung
`node --test test-model.cjs` führt sechs Tests ohne zusätzliche Pakete aus. Sie prüfen Initialzustand, Layout- und Größenwechsel ohne Datenverlust, Pflichtfelder, Bildbeschreibung, ungültige Eingaben und Syntax/Offline-Struktur.

Ergebnis am 1. Januar 2027: 6/6 bestanden; HTML-IDs und Label-Zuordnungen statisch geprüft. Ein echter Browsertest konnte in der aktuellen Umgebung nicht durchgeführt werden, da Chromium nicht installiert ist. P04 (320/640 px), Zoom, Tastatur, Bilddekodierung, Layout und vollständige visuelle Bedienung sind daher noch offen; P01–P05 sind noch nicht vollständig abgenommen.

## Übergabe
Diese eigenständige HTML-Datei zeigt Design und Arbeitsablauf. Sie ist keine Architekturentscheidung für die spätere App. Vor einer Portierung Design besprechen und Usability-Tests durchführen. Das Layout innerhalb des Mailinhalts braucht eine getrennte Rendering-Implementierung und reale Clienttests.
