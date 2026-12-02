# MINTorials-Theme für Grav

Eigenständiges, modernes Theme für die MINTorials-Seite. Es ersetzt `my-theme`
(eine Learn2-Ableitung) und übernimmt alle Seitentemplates und Inhaltsbausteine.

## Seitentemplates

| Template            | Zweck                                                        |
|---------------------|--------------------------------------------------------------|
| `default`           | Normale Inhaltsseite                                         |
| `docs`              | Dokumentationsseite (wie `default`)                          |
| `chapter`           | Kapitelstartseite mit großem Titelbereich                    |
| `chapter-overview`  | Kapitel mit aufklappbaren Abschnitten (je eine Übersicht)    |
| `overview`          | Kachelübersicht der Unterseiten (`docitem`)                  |
| `docitem`           | Einzelnes Tutorial mit Taxonomie-Angaben                     |

## Inhaltsbausteine (CSS-Klassen)

`aufgabe`, `projekt`, `flex-box`, `overview-card`, `example-card`, `details`,
`tabs`/`tab-button`/`content-block` (Programmierumgebungen), `video` (YouTube mit
Einwilligung), `notices` (markdown-notices), `clearfix`.

## Konfiguration

Siehe `mintorials.yaml` bzw. die Theme-Einstellungen im Admin-Panel:
Menütiefe, Speichern des Menüzustands, Markierung besuchter Seiten und Farbschema.

## Struktur

- `css/theme.css` – Grundgerüst, Layout, Seitenleiste, Typografie, Farbvariablen
- `css/components.css` – Inhaltsbausteine und Plugin-Anpassungen
- `js/theme.js` – Seitenleiste, Menübaum, Dunkelmodus, Kopierbuttons, Lightbox, Vollbild für Aufgaben
