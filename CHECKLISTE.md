# DRUCKFEHLER. – Anforderungskatalog und Prüfprotokoll

**Status:** Implementiert = im Code enthalten. Browserprüfung = nach Hosting und mit Chrome/Edge selbst prüfen. Eine grüne Aussage über Lighthouse/Validator ist ohne echten Lauf nicht möglich.

## Struktur
- [x] S1 fünf Hauptseiten index, programm, story, tickets, infos
- [x] S2 404.html
- [x] S3 Navigation und aria-current auf Hauptseiten
- [x] S4 Header, Logo und Impressum-Link im Footer
- [ ] S5 interne Links im gehosteten Browser prüfen
- [x] S6 Skip-Link als erstes Element im Body

## Inhalt
- [x] I1 eine H1 pro Seite, logische Überschriften
- [x] I2 mindestens drei H2 auf Startseite und zwölf H2/H3 gesamt
- [x] I3 Startseite 250+ Wörter, Website 1200+ Wörter, kein Lorem ipsum
- [x] I4 individuelle Titles und Descriptions (Zeichenlängen automatisiert prüfen)
- [x] I5 time datetime mit Datum und Uhrzeit 2027
- [x] I6 Programmtabelle mit sieben Programmpunkten
- [x] I7 Ticketformular mit Labels, required, type=email
- [x] I8 Infos mit Anfahrt, 7 FAQ, Impressum-Hinweis, Bildnachweis

## Medien
- [x] M1 Favicon und Apple Touch Icon 180x180
- [x] M2 zwölf Rasterbilder, WebP, JPEG und transparentes PNG
- [x] M3 animiertes GIF
- [x] M4 SVG-Logo und drei weitere SVG-Dateien
- [x] M5 Bilder maximal 300KB und 2000px, Startseite unter 3MB (Dateien vorab prüfen)
- [x] M6 alt, width, height und lazy für untere Bilder
- [x] M7 figure und figcaption
- [x] M8 OG-Tags auf der Startseite

## Technik
- [x] T1 Bilder, Fonts, CSS, JS lokal; keine externen Assets
- [x] T2 lokale WOFF2-Schrift via @font-face
- [x] T3 css/style.css gemeinsam, nur ein Inline-Style
- [x] T4 exakte Farbvariablen
- [ ] T5 Farbkontraste mit Browser/Farbchecker abschließend testen
- [ ] T6 responsive Darstellung bei 375px testen
- [x] T7 :focus-visible
- [x] T8 prefers-reduced-motion
- [x] T9 @media print
- [ ] T10 HTML-Validator (Ziel <=3 Fehler je Seite)
- [ ] T11 Browserkonsole (Ziel 0 Fehler)
- [x] T12 lang=de
- [x] T13 Event JSON-LD
- [x] T14 statisches HTML ohne JS lesbar

## Freiwillige Extras
- [x] Countdown (lokal)
- [x] Lightbox (lokal)
- [x] Formular-Danke-Meldung (Demo, kein Versand)
- [x] prefers-color-scheme
- [x] Eye Candy: Marquee, Druckraster, Farbversatz, abstrakte 404
- [ ] Live-Wetter: bewusst NICHT eingebaut; externe Live-Abfrage widerspricht Offline-/Lokal-Anforderung T1 ohne serverseitige Lösung

## Abschließende Prüfung
- [ ] 5-Sekunden-Test: Eröffnung, Studierende und Risografie erkennbar?
- [ ] W3C Validator jede Seite
- [ ] Lighthouse Mobile vier Kategorien
- [ ] 375px, Tablet und Desktop
- [ ] Tab-Taste, Skip-Link, Fokus und Formular
- [ ] DevTools Network: keine externen Domains, keine 404-Assets
- [ ] DevTools Console: keine roten Fehler
- [ ] Print Preview
- [ ] Test ohne JavaScript
- [ ] GitHub Pages 404 Routing und beide Abgabelinks im privaten Fenster
- [ ] KI-Logbuch mit tatsächlichen Prompts, drei echten Fehlern und eigenen Prüfungen vervollständigen

**Hinweis:** Alle Orte, Preise, Personen und das Ereignis sind fiktiv. Das Formular ist eine Simulation. Finale Kunstwerke können die Konzeptmotive ersetzen.


## Foto-Edition
Zehn bereitgestellte Motive lokal eingebunden, JPEG/WebP/PNG mit Transparenz, jeweils unter 300 KB. Originalquellen und Nutzungsrechte offen. Browserprüfung offen.
