# GastroBoard – Website (gastroboard.net)

Statische Seite ohne Build und ohne Bibliotheken: Ordnerinhalt auf GitHub Pages (oder jeden Webspace) legen, fertig.

## Gestaltung

Die Seite ist die **Bonschiene am Pass**: Jede Funktion hängt als Bon an einer Stahlschiene, so wie Bestellungen in der Küche. Farben und Grundsätze kommen aus dem Gastronorm-System der App (siehe `DESIGN.md`): Kühlweiß, Graphit, ein Signalorange für die Hauptaktion und für „jetzt“.

- Schrift: Archivo (variabel, selbst gehostet unter `/fonts/`, kein Google-Fonts-Aufruf)
- Bewegung: Bons laufen beim Laden an der Schiene ein; der Eventtag-Abschnitt läuft mit der echten Uhrzeit; der Portionsregler rechnet das Rezept live um. Mit „Bewegung reduzieren“ ist alles statisch.
- Ohne JavaScript bleibt alles lesbar.

## App-Screenshots

Die Screenshots im Abschnitt „So sieht es in der App aus.“ (Anker #app, Reiter „Ansichten“) liegen unter `assets/screens/`:
   heute, eventtag, menue, rezepte, produktion, haccp – je als WebP, 840 × 1821 px. Zum Austauschen gleich benannte Dateien ablegen.

## Ansehen auf dem eigenen Rechner

```
cd "Website Gastro/gb-site 4"
python3 -m http.server 8000
```
Dann http://localhost:8000 öffnen (die Pfade sind absolut, deshalb ein kleiner Server statt Doppelklick).

## Veröffentlichen

Den Inhalt dieses Ordners in das GitHub-Repository der Seite hochladen (Dateien ersetzen) und committen. `CNAME` muss erhalten bleiben, damit gastroboard.net weiter auf die Seite zeigt.
