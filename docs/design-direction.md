# Design Direction · v0.4

## Art Direction

Die Benutzeroberfläche ist eine ruhige, editoriale Arbeitsumgebung. Die Einladung steht im Mittelpunkt. Der Editor hat eine größere Layoutgalerie, eine zentrale Arbeitsfläche mit Zoom, eine standardmäßig eingeklappte Inhaltsleiste und eine hervorgehobene Vorschauaktion. Wenig Chrom, großzügige Abstände, zurückhaltende Farbe. Keine Marketingtexte oder dekorative Metriken.

## Drei Layoutfamilien

| Layout | Gestaltungsprinzip |
| --- | --- |
| Minimal | Typografie, Hell-Dunkel-Kontrast, großzügige Abstände. Geometrische Dekoration ist optional. |
| Editorial | Asymmetrische Typografie, kräftige Farbfläche, klare Hierarchie, bewusst gesetztes Motiv. |
| Image First | Maximales Werkmotiv, zurückhaltende Textgestaltung, unbeschnittenes Werk im Originalverhältnis. |

Die Inhalte bleiben beim Wechsel erhalten. Die Miniaturen zeigen die Layoutidee anhand eines festen Beispiels. Die Palette und die endgültige Schriftwahl sind gestalterische Vorschläge, keine verbindlichen Markenstandards. Ein eigenes Logo wird separat vom Absendernamen angezeigt. Kein Busy-Mars-Branding in der Einladung.

## Bedienung

- Inhalte direkt in der Arbeitsfläche ändern. Die Inhaltsleiste ist zunächst geschlossen und über „Inhalte“ erreichbar.
- Der Anlass wird über eine kompakte Auswahl mit Eröffnung, Konzert und Veranstaltung gesetzt.
- Zoom und Einpassen ändern nur die Darstellung der Arbeitsfläche. Die Einladung selbst bleibt bei 320 bzw. 640 Pixel Breite prüfbar.
- Hochformatige Werke bleiben unbeschnitten und behalten ihr Seitenverhältnis. Das Bild wird nicht auf die volle Breite gezwungen.
- Farben, Schriftgrößen und Abstände werden durch das Layout bestimmt. Keine professionellen Satzwerkzeuge im ersten Test.
- Layoutwechsel und Mobilvorschau ändern lediglich die Darstellung.
- Originalbild wird standardmäßig vollständig sichtbar eingesetzt. Motivauswahl und Bildbeschreibung erscheinen im Zusammenhang mit Bildern.
- Fehlende Kerndaten werden beim Prüfen am Entwurf angezeigt. Keine echte Versandaktion.
- Der Prototyp nutzt Systemschriften und ein synthetisches Beispiel ohne externe Ressourcen.

## Gestalterische Entscheidung und technische Grenze

Die Referenzen sind eine Orientierung für Arbeitsablauf und gestalterisches Niveau. Busy Mars erhält eine eigene Oberfläche und eigene Layouts. Browserdarstellung und endgültige E-Mail-Darstellung werden getrennt bewertet, da Mailprogramme unterschiedliche HTML/CSS-Funktionen unterstützen. Die Mailimplementierung muss insbesondere Schriftalternativen, Darstellung ohne Bilder und lesbare mobile Anordnung überprüfen.

## Offene Fragen
- Wird die direkte Bearbeitung verstanden oder bevorzugen Testpersonen die Inhaltsleiste?
- Wirkt jede Layoutfamilie ausreichend eigenständig und professionell bei realen Kunstmotiven?
- Reichen diese drei Familien für den ersten Test? Erst nach Beobachtung weitere Varianten hinzufügen.
