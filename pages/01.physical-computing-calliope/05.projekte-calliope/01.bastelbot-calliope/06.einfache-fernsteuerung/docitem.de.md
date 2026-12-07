---
title: 'Einfache Fernsteuerung'
show_pageimage: true
image_width: 300
image_height: 400
taxonomy:
    Voraussetzungen:
        - 'Bau des Fahrgestells'
        - 'Fahren lernen'
        - 'Fahren mit Gedächtnis'
        - Linienverfolgung
    Entwicklungsumgebung:
        - Makecode
        - OpenRoberta
        - Python
    Inhalte:
        - Funk
        - Potentiometer
        - Variablen
        - Zustände
    Niveau:
        - Fortgeschritten
---

[TOC]

**Ziel:** Mit Hilfe eines zweiten Calliope soll der Bastelbot per Funk ferngesteuert werden. Zuerst wird er über die Tasten A und B gelenkt, danach wird zusätzlich seine Motorleistung mit einem Drehregler eingestellt.

**Material pro Gruppe:** fertiger Bastelbot (ohne Sensoren genügt zunächst), ein zweiter Calliope mit Batteriepack als Sender, später ein [Potentiometer](/physical-computing-calliope/bauteilkunde/sensoren-calliope/potentiometer?target="_blank").

<!-- TODO Bild: fernsteuerung-einfach-schematisch.png – Sender-Calliope (Tasten A/B, später Poti) --Funk--> Bastelbot als Empfänger -->

## Konzept: Sender und Empfänger

Ein Garagentoröffner, ein ferngesteuertes Auto oder eine Funkklingel funktionieren alle nach dem gleichen Prinzip: Ein **Sender** verschickt eine Nachricht über Funk, ein **Empfänger** wartet auf Nachrichten und reagiert darauf.

Auch der Calliope besitzt eine Funkschnittstelle. Dabei gilt:

- **Funk ist Rundfunk:** Eine Nachricht wird nicht an einen bestimmten Calliope geschickt, sondern an *alle* Calliopes in der Nähe, die sich in derselben **Funkgruppe** befinden. Die Funkgruppe ist also so etwas wie ein Radiosender, auf den man sich einstellt.
- **Nachrichten haben einen Datentyp:** Verschickt werden können Zahlen oder Texte (siehe [Fahren mit Gedächtnis](/physical-computing-calliope/projekte-calliope/bastelbot-calliope/fahren-mit-gedaechtnis?target="_blank")).
- **Sender und Empfänger müssen sich absprechen:** Der Empfänger bekommt nur eine Zahl, z. B. eine 3. Was diese 3 bedeutet, muss vorher vereinbart werden. Eine solche Vereinbarung heißt **Protokoll**.

<details class="details">
<summary class="details__trigger details__title">Zusammenfassung: Befehle für Funk</summary>
<div class="details__content" markdown="1">
<div class="notices green" markdown="1">

Für die Funkkommunikation werden immer drei Befehle benötigt:

1. **Funkgruppe festlegen** – bei Sender und Empfänger, beim Programmstart.
2. **Senden** einer Nachricht – beim Sender.
3. **Empfangen** einer Nachricht – beim Empfänger.

<!-- Tabs für die Auswahl -->
<div class="tab-group" data-group="programmierumgebung">
<div class="tabs">
  <button class="tab-button" data-umgebung="makecode">Makecode</button>
  <button class="tab-button" data-umgebung="roberta">Open Roberta Lab</button>
  <button class="tab-button" data-umgebung="python">Python</button>
</div>

<!-- Inhalte für jede Programmierumgebung -->
<div class="tab-content">
  <div class="makecode content-block" markdown="1">
<!-- TODO Bild: funk-befehle-mc.png – Blöcke "setze Gruppe", "sende Zahl", "wenn Zahl empfangen", "sende Wertepaar", "wenn Wertepaar empfangen" -->

Die Befehle finden sich in der Kategorie **Funk**:

- `Funk setze Gruppe 1` gehört in den Block `beim Start`.
- `Funk sende Zahl 0` verschickt eine Zahl.
- `wenn Zahl empfangen (receivedNumber)` ist ein **Ereignis**: Der Inhalt wird immer dann ausgeführt, wenn eine Zahl ankommt. Die empfangene Zahl steht in der Variable `receivedNumber`.
- Mit `Funk sende Wertepaar "name" = 0` und `wenn Wertepaar empfangen (name, value)` kann man zusätzlich zur Zahl einen Namen mitschicken. Das wird später noch wichtig.
  </div>
  <div class="roberta content-block" markdown="1">
<!-- TODO Bild: funk-befehle-orl.png – Blöcke "setze Funkkanal", "sende Nachricht Zahl", "empfange Nachricht Zahl" -->

Die Befehle finden sich in der Kategorie **Aktion → Funk** (Expertenmodus):

- `setze Funkkanal auf 1` legt die Funkgruppe fest.
- `sende Nachricht ... Zahl` verschickt eine Zahl.
- `empfange Nachricht Zahl` liefert die zuletzt empfangene Zahl. Ein Ereignis wie in Makecode gibt es nicht, daher muss der Empfang regelmäßig in der Endlosschleife abgefragt werden. **Achtung:** Ist keine Nachricht angekommen, liefert der Block den Wert 0. Die Zahl 0 sollte deshalb in eurem Protokoll nicht als Befehl verwendet werden.
  </div>
  <div class="python content-block" markdown="1">

```python
from calliopemini import *
import radio

radio.on()                  # Funk einschalten
radio.config(group=1)       # Funkgruppe festlegen

# Senden: Es können nur Zeichenketten (Strings) verschickt werden,
# Zahlen müssen daher vorher mit str() umgewandelt werden
radio.send(str(42))

# Empfangen: liefert None, wenn keine Nachricht angekommen ist
nachricht = radio.receive()
if nachricht:
    zahl = int(nachricht)   # Zeichenkette wieder in eine Zahl umwandeln
    display.show(zahl)
```

Ein Ereignis wie in Makecode gibt es nicht, daher muss `radio.receive()` regelmäßig in der Endlosschleife aufgerufen werden.
  </div>
</div>
</div>
</div>
</div>
</details>

<div markdown="1" class="aufgabe">
#### Erster Test: Funk-Ping-Pong

Arbeitet zu zweit mit zwei Calliopes.

1. Programmiert beide Calliopes so, dass beim Drücken von Taste A eine 1 und beim Drücken von Taste B eine 2 gesendet wird. Jede empfangene Zahl soll auf der LED-Matrix angezeigt werden.
2. Testet die Reichweite: Wie weit könnt ihr euch voneinander entfernen? Macht es einen Unterschied, ob eine Wand oder ein Mensch dazwischen ist?
3. Stellt in der ganzen Klasse für eine Minute dieselbe Funkgruppe ein und probiert eure Programme aus. Beschreibt, was passiert, und erklärt es.
4. Legt anschließend fest, welche Gruppe welche Funkgruppe benutzt. Ergänzt euer Programm so, dass die eigene Funkgruppe beim Start kurz auf der LED-Matrix angezeigt wird.

</div>

## Entwicklung der Fernsteuerung

Der Bastelbot soll folgendermaßen gesteuert werden:

| Tasten am Sender | Bastelbot |
| --- | --- |
| keine Taste gedrückt | stoppt |
| A gedrückt halten | dreht nach links |
| B gedrückt halten | dreht nach rechts |
| A und B gedrückt halten | fährt geradeaus |

Dabei soll der Sender eine Nachricht **nur dann schicken, wenn sich etwas ändert**, also beim Drücken und beim Loslassen einer Taste, und nicht ununterbrochen. So bleibt der Funkkanal frei, und der Empfänger muss nicht ständig dieselbe Nachricht verarbeiten.

<div markdown="1" class="aufgabe">
#### Das Protokoll festlegen

1. Legt in einer Tabelle fest, welche Zahl für welchen Befehl an den Bastelbot gesendet wird (Codierungstabelle).
2. Begründet, warum es nicht reicht, nur beim Drücken einer Taste eine Nachricht zu schicken.

*Hinweis: In den folgenden Beispielen wird diese Codierung verwendet: 1 = Stopp, 2 = Linksdrehung, 3 = Rechtsdrehung, 4 = Geradeaus. Ihr dürft auch eure eigene verwenden.*

</div>

<div markdown="1" class="aufgabe">
#### Sender, erster Versuch

Eine erste Idee für den Sender sieht so aus:

```
wenn Taste A gedrückt:
    sende 2 (Linksdrehung)
    solange Taste A gedrückt ist:
        warte kurz
    sende 1 (Stopp)

wenn Taste B gedrückt:
    sende 3 (Rechtsdrehung)
    solange Taste B gedrückt ist:
        warte kurz
    sende 1 (Stopp)

wenn Taste A+B gedrückt:
    sende 4 (Geradeaus)
    solange Taste A oder Taste B gedrückt ist:
        warte kurz
    sende 1 (Stopp)
```

1. Erkläre, wie dafür gesorgt wird, dass die Stopp-Nachricht erst beim Loslassen und nur ein einziges Mal geschickt wird.
2. Setze die Idee für die Tasten A und B um. Lasse jede gesendete Zahl zur Kontrolle auch auf der LED-Matrix des Senders anzeigen.
3. Ergänze nun den Fall A+B und teste ausgiebig. Beschreibe, was passiert, wenn du beide Tasten (fast) gleichzeitig drückst. Erkläre das Problem.

*Hinweis für Makecode: Schleifen innerhalb eines Ereignisses sind eigentlich ein No-Go (siehe [Fahren lernen](/physical-computing-calliope/projekte-calliope/bastelbot-calliope/fahren-lernen?target="_blank")). Wenn du es trotzdem ausprobierst, muss in der Schleife unbedingt ein Block `pausiere (ms) 20` stehen, sonst bleibt das Programm hängen.*
*Hinweis für Open Roberta Lab und Python: Hier gibt es keine Tasten-Ereignisse. Verwende stattdessen eine Verzweigung in der Endlosschleife.*

</div>

<div markdown="1" class="aufgabe">
#### Sender, verbesserte Version

Die Probleme des ersten Versuchs lassen sich mit einem anderen Vorgehen lösen: Der Sender prüft in der Endlosschleife ständig, welcher Befehl *gerade* gelten soll. Er **merkt sich** in einer Variable, welchen Befehl er zuletzt geschickt hat, und sendet nur dann, wenn sich der Befehl geändert hat.

```
alt = 1

wiederhole dauerhaft:
    wenn Taste A und Taste B gedrückt:
        neu = 4
    sonst wenn Taste A gedrückt:
        neu = 2
    sonst wenn Taste B gedrückt:
        neu = 3
    sonst:
        neu = 1

    wenn neu ≠ alt:
        sende neu
        alt = neu

    warte 20 ms
```

1. Erkläre, welche Aufgabe die Variablen `alt` und `neu` haben.
2. Begründe, warum die Bedingung „Taste A und Taste B gedrückt“ als **erste** geprüft werden muss.
3. Setze das Programm um und überprüfe mit der Anzeige auf der LED-Matrix, dass jede Zahl nur einmal gesendet wird.

</div>

<div markdown="1" class="aufgabe">
#### Empfänger

Der Bastelbot braucht eine Variable `zustand`, in der er sich den zuletzt empfangenen Befehl merkt. In der Endlosschleife wird abhängig vom Wert dieser Variable der passende Fahrmodus eingestellt.

<!-- TODO Bild: zustaende-fernsteuerung.png – Kreise STOPP, LINKS, RECHTS, GERADEAUS; Pfeile beschriftet mit den empfangenen Zahlen 1–4. Bildunterschrift: Der Bastelbot befindet sich immer in genau einem Zustand. Eine empfangene Zahl lässt ihn in einen anderen Zustand wechseln. -->

1. Zeichne ein Bild mit einem Kreis für jeden Zustand des Bastelbots (Stopp, Links, Rechts, Geradeaus). Verbinde die Kreise mit Pfeilen und beschrifte die Pfeile mit der Zahl, die den Wechsel auslöst. Erkläre damit, wie der Bastelbot auf die empfangenen Zahlen reagiert.
2. Programmiere den Empfänger. Lasse den aktuellen Zustand zusätzlich als Pfeil auf der LED-Matrix anzeigen. Das hilft bei der Fehlersuche.
3. Teste die Fernsteuerung in einem kleinen Parcours.

<!-- Tabs für die Auswahl -->
<div class="tab-group" data-group="programmierumgebung">
<div class="tabs">
  <button class="tab-button" data-umgebung="makecode">Makecode</button>
  <button class="tab-button" data-umgebung="roberta">Open Roberta Lab</button>
  <button class="tab-button" data-umgebung="python">Python</button>
</div>

<!-- Inhalte für jede Programmierumgebung -->
<div class="tab-content">
  <div class="makecode content-block" markdown="1">
<!-- TODO Bild: empfaenger-zustand-vorlage-mc.png -->
Im Ereignis `wenn Zahl empfangen` wird nur die Variable `zustand` auf `receivedNumber` gesetzt. Das eigentliche Fahren passiert im Block `dauerhaft` mit einer Verzweigung, die den Wert von `zustand` prüft.
  </div>
  <div class="roberta content-block" markdown="1">
<!-- TODO Bild: empfaenger-zustand-vorlage-orl.png -->
In der Endlosschleife wird zuerst mit `empfange Nachricht Zahl` in eine Variable `nachricht` gelesen. Nur wenn `nachricht` ungleich 0 ist, wird `zustand` auf diesen Wert gesetzt. Danach folgt eine Verzweigung, die abhängig von `zustand` die Motoren einstellt.
  </div>
  <div class="python content-block" markdown="1">

```python
from calliopemini import *
import radio

radio.on()
radio.config(group=1)

# Hilfsfunktion: Leistung von -100 bis 100 für Motor M0 und M1
def motoren(l0, l1):
    pin_M_MODE.write_digital(1)
    pin_M0_DIR.write_digital(0 if l0 >= 0 else 1)
    pin_M1_DIR.write_digital(0 if l1 >= 0 else 1)
    pin_M0_SPEED.write_analog(abs(l0) * 1023 // 100)
    pin_M1_SPEED.write_analog(abs(l1) * 1023 // 100)

zustand = 1   # Start im Zustand "Stopp"

while True:
    nachricht = radio.receive()
    if nachricht:
        zustand = int(nachricht)

    if zustand == 1:
        motoren(0, 0)
        display.show(Image.NO)
    # TODO: Zustände 2, 3 und 4 ergänzen
    # (passende Pfeile: Image.ARROW_W, Image.ARROW_E, Image.ARROW_N)

    sleep(20)
```

  </div>
</div>
</div>

</div>

<div markdown="1" class="aufgabe">
#### Nachgedacht: Was passiert, wenn eine Nachricht verloren geht?

Funknachrichten können verloren gehen, z. B. wenn der Bastelbot zu weit weg ist oder viele andere Gruppen gleichzeitig senden.

1. Beschreibe, was passiert, wenn ausgerechnet die Stopp-Nachricht nicht ankommt.
2. Entwickelt zwei Ideen, wie man dieses Problem lösen könnte. Überlegt dabei sowohl Änderungen am Sender als auch Änderungen am Empfänger.
3. **Zusatz:** Setze eine deiner Ideen um.

</div>

## Geschwindigkeitssteuerung

Bisher fährt der Bastelbot immer mit derselben Motorleistung. Nun soll die Leistung mit einem [Potentiometer](/physical-computing-calliope/bauteilkunde/sensoren-calliope/potentiometer?target="_blank") am Sender eingestellt werden. (Genau genommen wird nicht die Geschwindigkeit, sondern die Leistung der Motoren gesteuert. Wie schnell der Bastelbot dadurch tatsächlich fährt, hängt z. B. auch vom Untergrund ab.)

Auch hier gilt: Der Wert wird nur geschickt, wenn er sich geändert hat.

<div markdown="1" class="aufgabe">
#### Vorbereitung: Werte des Potentiometers untersuchen

1. Schließe das Potentiometer wie auf der [Bauteilseite](/physical-computing-calliope/bauteilkunde/sensoren-calliope/potentiometer?target="_blank") beschrieben an den Sender an und lasse seine analogen Werte über die serielle Schnittstelle ausgeben.
2. Drehe nicht am Potentiometer und beobachte die Werte. Beschreibe, was dir auffällt, und erkläre, welches Problem dadurch entsteht, wenn der Wert „bei jeder Änderung“ gesendet wird.
3. Teste mit der bisherigen Fernsteuerung, ab welcher Motorleistung sich der Bastelbot überhaupt bewegt.

</div>

<div markdown="1" class="aufgabe">
#### Teil 1: Fernsteuerung mit einstellbarer Leistung

Erweitere die Programme für Sender und Empfänger so, dass die Motorleistung mit dem Potentiometer eingestellt werden kann.

1. **Umrechnen:** Der Analogwert liegt zwischen 0 und 1023. Finde eine Formel, die ihn in eine sinnvolle Motorleistung umrechnet. Berücksichtige dabei die Mindestleistung aus der Vorbereitung.
2. **Nur bei echter Änderung senden:** Übertrage das Prinzip `alt`/`neu` aus dem Sender auf das Potentiometer. Sorge dafür, dass kleine Schwankungen nicht zum Senden führen.
3. **Zwei Arten von Nachrichten:** Jetzt schickt der Sender Fahrbefehle *und* Leistungswerte. Beschreibe, welches Problem dadurch beim Empfänger entsteht, und erweitere euer Protokoll so, dass der Empfänger beide Arten von Nachrichten unterscheiden kann.
4. **Empfänger:** Der Empfänger braucht eine zweite Variable `leistung`, die in allen Fahrmodi verwendet wird.

<details class="details">
<summary class="details__trigger details__title">Tipps zur Unterscheidung der Nachrichten</summary>
<div class="details__content" markdown="1">

- **Makecode:** Mit `Funk sende Wertepaar` kann jeder Zahl ein Name mitgegeben werden, z. B. `"befehl" = 2` oder `"leistung" = 60`. Der Empfänger prüft im Ereignis `wenn Wertepaar empfangen` zuerst den Namen.
- **Open Roberta Lab und Python:** Man kann die Zahlenbereiche trennen. Die Befehle bleiben 1 bis 4, zur Leistung wird vor dem Senden 1000 addiert. Der Empfänger prüft, ob die Zahl größer als 1000 ist, und zieht in diesem Fall die 1000 wieder ab.

</div>
</details>

</div>

<div markdown="1" class="aufgabe">
#### Teil 2 (Zusatz): Linienverfolgung mit ferngesteuerter Leistung

Der Bastelbot folgt selbstständig einer Linie wie im Kapitel [Linienverfolgung](/physical-computing-calliope/projekte-calliope/bastelbot-calliope/bastelbot-linienverfolgung?target="_blank"). Die Motorleistung wird dabei aber vom Sender mit dem Potentiometer eingestellt.

1. Ändere dein Programm zur Linienverfolgung so, dass alle Motorleistungen von einer Variable `leistung` abhängen. Überlege, wie die Leistungen für die Kurvenfahrt berechnet werden müssen, z. B. als halbe Leistung.
2. Ergänze den Empfang der Leistung. Der Sender aus Teil 1 kann dafür unverändert bleiben.
3. Findet heraus, mit welcher maximalen Leistung der Bastelbot den Parcours noch sicher schafft.

*Hinweis: In Makecode läuft das Ereignis `wenn Wertepaar empfangen` neben dem Block `dauerhaft`. In Open Roberta Lab und Python muss der Empfang in jedem Durchlauf der Endlosschleife der Linienverfolgung abgefragt werden.*

</div>

## Kreative Erweiterungen

<div markdown="1" class="aufgabe">
#### Eigene Ideen umsetzen

Wählt mindestens eine Erweiterung aus oder entwickelt eine eigene Idee:

- **Rückwärtsgang:** Der Bastelbot kann auch rückwärts fahren, z. B. wenn der Sender geschüttelt wird oder ein Pin berührt wird.
- **Neigungssteuerung:** Statt der Tasten wird der Lagesensor des Senders genutzt. Kippt man den Sender nach links, fährt der Bastelbot nach links usw.
- **Hupe und Licht:** Auf Knopfdruck spielt der Bastelbot einen Ton ab oder schaltet die RGB-LED ein. Beim Rückwärtsfahren piept er wie ein Lkw.
- **Rückmeldung an den Sender:** Der Bastelbot misst mit dem [Ultraschallsensor](/physical-computing-calliope/projekte-calliope/bastelbot-calliope/bastelbot-hindernisse-erkennen?target="_blank") den Abstand zu Hindernissen und schickt eine Warnung an den Sender, der daraufhin einen Ton ausgibt oder ein Symbol anzeigt. Nun sind beide Calliopes Sender *und* Empfänger.
- **Wettbewerb:** Wer schafft den Slalom- oder Einparkparcours am schnellsten?

</div>
