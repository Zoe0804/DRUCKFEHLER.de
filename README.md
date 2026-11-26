# DRUCKFEHLER. – Ausstellungseröffnung (Studienprojekt)

Öffne `index.html` im Browser. Für einen realistischen Test und korrektes 404-Routing auf einem lokalen Server oder GitHub Pages veröffentlichen. Alle fünf Seiten sind echtes HTML; CSS und JS liegen lokal. Keine Installation und kein Build nötig.

**Fiktive Angaben:** 22. Mai 2027, 18:00 Uhr, Atelier Hafenpapier (fiktiv), Hamburg. Keine echte Veranstaltung oder Ticketbuchung.

**Bildwechsel:** Bilder unter `images/` austauschen und Dateinamen, Größen, Alt-Texte und Bildnachweis anpassen. Bildformatvielfalt (WebP/JPEG/transparentes PNG) erhalten. Die generierten Konzeptgrafiken sind keine echten Ausstellungsfotos.

**Wichtig:** `404.html` muss vom Hosting als Fehlerseite ausgeliefert werden. GitHub Pages unterstützt eine `404.html` im Root. Das Formular speichert und sendet nichts. Live-Wetter ist nicht implementiert, da es eine echte Datenquelle bräuchte. `CHECKLISTE.md` vor Abgabe abarbeiten. `logbuch.pdf` ist eine vorbereitete Vorlage, die eigene Erfahrungen und echte Prüfungen erfordert.

## Suchleiste und 404-Test
Auf jeder Seite im Header suchen: „Tickets“, „Programm“, „Anfahrt“ oder „Story“ führen zu den jeweiligen Seiten. Ein unbekannter Begriff wie „Banane“ führt zur abstrakten 404-Seite. Die Suche ist eine einfache Stichwortnavigation, keine Volltextsuche. Für echte ungültige URLs muss beim Hosting zusätzlich die 404-Fehlerseite konfiguriert werden.

## Logo-Update
Entwurf 1 als komprimiertes Startseitenplakat in images/logo-plakat.webp und passende reduzierte SVG-Variante in icons/logo.svg. Das Headerlogo ist bewusst als Vektor neu umgesetzt und keine exakte Vektorisierung des Plakats.

## Design-Revision
Header-Suchfeld ohne sichtbare Überschrift; Suchfeld bleibt per aria-label zugänglich. Das SVG-Headerlogo hat einen transparenten Hintergrund und enthält ausschließlich DRUCKFEHLER. Die eindeutige Kennzeichnung „Ausstellungseröffnung“ bleibt im Hero. Stockfotos wurden noch nicht integriert; vor Einbau Lizenz, Bildnachweis und lokale Speicherung prüfen.


## Neues interaktives Falt-Zine
Auf `programm.html` kann man die sieben Programmpunkte nacheinander wie ein Leporello aufklappen. Ohne JavaScript sind alle Programmpunkte direkt sichtbar. Auf `index.html` führt ein eigener illustrativer Teaser zur Programmseite. Das Programm ist eine semantische Beschreibungsliste-Alternative zur Tabelle: Die Faltflächen sind visuell gestaltet, aber die Zeitangaben und Beschreibungen stehen als echte HTML-Elemente im Dokument.


## Site-wide Risografie-Gestaltung (November 2026)
Alle sechs Seiten nutzen jetzt ein gemeinsames visuelles System mit gerissenen Papierkanten, Riso-Rastern, Illustrationen und Collage-Elementen. Die Originalinhalte und die interaktive Programm-Faltung bleiben erhalten. Neue Illustrationen: `icons/eye-riso.svg`, `icons/burst-riso.svg`, `icons/squiggle-riso.svg`, `icons/arrow-riso.svg`; vier lokal erzeugte Collage-WebP-Dateien. Dies sind eigene grafische Assets und keine kopierten Referenzbilder. Vor der Abgabe: Browser, 375-px-Ansicht, W3C-Validator und Lighthouse selbst prüfen.


Google Maps: interaktive externe Karteneinbindung; Ausnahme von der lokalen Ressourcenanforderung.
