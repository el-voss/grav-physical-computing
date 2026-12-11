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
        - OpenRoberta
        - Makecode
        - Python
    Inhalte:
        - Variablen
        - Potentiometer
        - Funk
        - Zustände
    Niveau:
        - Fortgeschritten
media_order: 'fernsteuerung-zustandsdiagramm.png,fernsteuerung-einfach-schematisch.png,funk-empfaenger-mc.png,funk-sender-orl.png,funk-empfaenger-orl.png,funk-sender-mc.png,empfaenger-zustand-vorlage-mc.png,empfaenger-zustand-vorlage-orl.png'
featured_image: fernsteuerung-einfach-schematisch.png
---

[TOC]

**Ziel:** Mit Hilfe eines zweiten Calliope soll der Bastelbot per Funk ferngesteuert werden. Zuerst wird er über die Tasten A und B gelenkt, danach wird zusätzlich seine Motorleistung mit einem Drehregler eingestellt.

**Material pro Gruppe:** fertiger Bastelbot, ein zweiter Calliope mit Batteriepack als Sender.

![fernsteuerung-einfach-schematisch](fernsteuerung-einfach-schematisch.png?lightbox=1024&resize=600&classes=caption "Schematische Darstellung der Kommunikation per Funk. Der Sender verschickt eine Nachricht; der Empfänger wartet auf die Nachricht und reagiert darauf.")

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
Die Befehle müssen zuerst unter **Erweiterungen → Funk** geladen werden. Sie finden sich dann in der Kategorie **Funk**.

**Demo-Programm für den Sender:** Bei jedem Druck auf Taste A wird eine Zahl um 1 erhöht und verschickt.

![funk-sender-mc](funk-sender-mc.png?lightbox=1024&resize=500&classes=caption "Demo-Programm für den Sender in Makecode: Beim Start wird die Funkgruppe gesetzt. Bei jedem Druck auf Taste A wird die Variable zahl um 1 erhöht, per Funk gesendet und zur Kontrolle angezeigt.")

**Demo-Programm für den Empfänger:** Jede empfangene Zahl wird auf der LED-Matrix angezeigt.

![funk-empfaenger-mc](funk-empfaenger-mc.png?lightbox=1024&resize=500&classes=caption "Demo-Programm für den Empfänger in Makecode: Beim Start wird dieselbe Funkgruppe gesetzt. Immer wenn eine Zahl empfangen wird, wird sie auf der LED-Matrix angezeigt.")

Die verwendeten Blöcke im Überblick:

- `setze Funkgruppe auf 1` gehört in den Block `beim Start`, bei Sender **und** Empfänger.
- `sende Zahl __ über Funk` verschickt eine Zahl.
- `wenn Datenpaket über Funk empfangen (empfangeneZahl)` ist ein **Ereignis**: Der Inhalt wird immer dann ausgeführt, wenn eine Zahl ankommt. Die empfangene Zahl steht in der Variable `empfangeneZahl`.
- Mit `sende Wertepaar Name "__" und __ über Funk` und `wenn Datenpaket über Funk empfangen (name, wert)` kann man zusätzlich zur Zahl einen Namen mitschicken. Das wird später noch wichtig.
  </div>
  <div class="roberta content-block" markdown="1">
Die Befehle finden sich in der Kategorie **Nachrichten** (Expertenmodus).

**Demo-Programm für den Sender:** Bei jedem Druck auf Taste A wird eine Zahl um 1 erhöht und verschickt.

![funk-sender-orl](funk-sender-orl.png?lightbox=1024&resize=500&classes=caption "Demo-Programm für den Sender in Open Roberta Lab: Zu Beginn wird der Funkkanal gesetzt. In der Endlosschleife wird geprüft, ob Taste A gedrückt ist. Dann wird die Variable zahl um 1 erhöht, gesendet und angezeigt. Anschließend wird gewartet, bis die Taste wieder losgelassen wurde, damit pro Tastendruck nur einmal gesendet wird.")

**Demo-Programm für den Empfänger:** Jede empfangene Zahl wird auf der LED-Matrix angezeigt.

![funk-empfaenger-orl](funk-empfaenger-orl.png?lightbox=1024&resize=500&classes=caption "Demo-Programm für den Empfänger in Open Roberta Lab: Zu Beginn wird derselbe Funkkanal gesetzt. In der Endlosschleife wird die empfangene Nachricht in einer Variable gespeichert und nur dann angezeigt, wenn sie nicht 0 ist.")

Die verwendeten Blöcke im Überblick:

- `setze Kanal auf 1` legt die Funkgruppe fest, bei Sender **und** Empfänger.
- `sende Nachricht ...` verschickt eine Nachricht vom angegebenen Datentyp.
- `empfange Nachricht Zahl` liefert die zuletzt empfangene Zahl. Ein Ereignis wie in Makecode gibt es nicht, daher muss der Empfang regelmäßig in der Endlosschleife abgefragt werden. **Achtung:** Ist keine Nachricht angekommen, liefert der Block den Wert 0. Die Zahl 0 sollte deshalb in eurem Protokoll nicht als Befehl verwendet werden.
  </div>
  <div class="python content-block" markdown="1">

**Demo-Programm für den Sender:** Bei jedem Druck auf Taste A wird eine Zahl um 1 erhöht und verschickt.

```python
from calliopemini import *
import radio

radio.on()                  # Funk einschalten
radio.config(group=1)       # Funkgruppe festlegen (bei Sender und Empfänger gleich!)

zahl = 0

while True:
    if button_a.was_pressed():
        # button_a.was_pressed() liefert nur ein Mal pro Tastendruck "wahr", auch wenn das Ereignis mehrfach abgefragt wird
        # erst nach dem Loslassen, kann was_pressed() erneut "wahr" liefern
        zahl = zahl + 1
        # Es können nur Zeichenketten (Strings) verschickt werden,
        # die Zahl muss daher vorher mit str() umgewandelt werden
        radio.send(str(zahl))
        display.show(zahl)  # zur Kontrolle auch beim Sender anzeigen
    sleep(20)
```

**Demo-Programm für den Empfänger:** Jede empfangene Zahl wird auf der LED-Matrix angezeigt.

```python
from calliopemini import *
import radio

radio.on()                  # Funk einschalten
radio.config(group=1)       # Funkgruppe festlegen (bei Sender und Empfänger gleich!)

while True:
    # liefert die empfangene Zeichenkette oder None, wenn keine Nachricht angekommen ist
    nachricht = radio.receive()
    if nachricht:
        zahl = int(nachricht)   # Zeichenkette wieder in eine Zahl umwandeln
        display.show(zahl)
    sleep(20)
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

**Vorbereitung:** Sprecht in der Klasse ab, welche Gruppe welche Funkgruppe benutzt, damit euer Calliope nur eure eigenen Nachrichten empfängt.

Arbeitet zu zweit mit zwei Calliopes.

1. Programmiert den Sender so, dass beim Drücken von Taste A eine 1 und beim Drücken von Taste B eine 2 gesendet wird.
2. Programmiert den Empfänger so, dass jede empfangene Zahl auf der LED-Matrix angezeigt wird.
3. Testet die Reichweite: Wie weit könnt ihr euch voneinander entfernen? Macht es einen Unterschied, ob eine Wand oder ein Mensch dazwischen ist?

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
wiederhole dauerhaft:
    wenn Taste A und Taste B gedrückt:
        sende 4 (Geradeaus)
        solange Taste A oder Taste B gedrückt ist:
            warte kurz
        sende 1 (Stopp)

    sonst wenn Taste A gedrückt:
        sende 2 (Linksdrehung)
        solange Taste A gedrückt ist:
            warte kurz
        sende 1 (Stopp)

    sonst wenn Taste B gedrückt:
        sende 3 (Rechtsdrehung)
        solange Taste B gedrückt ist:
            warte kurz
        sende 1 (Stopp)
```

1. Erkläre, wie dafür gesorgt wird, dass jede Nachricht nur ein einziges Mal geschickt wird und die Stopp-Nachricht erst beim Loslassen kommt.
2. Begründe, warum die Bedingung „Taste A und Taste B gedrückt“ als **erste** geprüft wird.
3. Erkläre, welche Probleme sich bei dem Programm in folgenden Situationen ergeben:
    - **Leicht versetztes Drücken:** Drücke zuerst Taste A und kurz danach zusätzlich Taste B. Halte beide Tasten gedrückt.
    - **Wechsel zwischen Befehlen:** Halte A und B gedrückt (geradeaus) und lasse dann nur Taste A los, um nach rechts zu lenken. Drücke anschließend A wieder dazu.

</div>

<div markdown="1" class="aufgabe">
#### Sender, verbesserte Version

Die Probleme des ersten Versuchs lassen sich mit einem anderen Vorgehen lösen: Der Sender prüft in der Endlosschleife ständig, welcher Befehl *gerade* gelten soll. Er **merkt sich** in einer Variable, welchen Befehl er zuletzt geschickt hat, und sendet nur dann, wenn sich der Befehl geändert hat.

```
alt = 1

wiederhole dauerhaft:
    wenn Taste A und Taste B gedrückt:
        neu = 4 (Geradeaus)
    sonst wenn Taste A gedrückt:
        neu = 2 (Linksdrehung)
    sonst wenn Taste B gedrückt:
        neu = 3  (Rechtsdrehung)
    sonst:
        neu = 1  (Stopp)

    wenn neu ≠ alt:
        sende neu
        alt = neu

    warte 20 ms
```

1. Erkläre, welche Aufgabe die Variablen `alt` und `neu` haben.
2. Setze das Programm um und überprüfe mit der Anzeige auf der LED-Matrix, dass jede Zahl nur einmal gesendet wird.
3. Teste die beiden Abläufe aus dem ersten Versuch (leicht versetztes Drücken, Wechsel zwischen Befehlen) erneut. Erkläre, warum diese Version damit keine Probleme hat.

*Hinweis zu Makecode*: In dieser Programmierumgebung gibt es ein Problem, nämlich dass der Block `Knopf A ist geklickt` erst dann `wahr` liefert, wenn der Knopf *gedrückt und wieder losgelassen* wurde. Stattdessen lässt sich Knopf A über den Pin `C5` abfragen, den Status des Knopfs A erhält man also mit `digitale Werte von Pin C5`. Entsprechend lässt sich Knopf B mit `digitale Werte von Pin C11` abfragen.

</div>

<div markdown="1" class="aufgabe">
#### Empfänger

Der Bastelbot braucht eine Variable `zustand`, in der er sich den zuletzt empfangenen Befehl merkt. In der Endlosschleife wird abhängig vom Wert dieser Variable der passende Fahrmodus eingestellt.

![zustaende-fernsteuerung](fernsteuerung-zustandsdiagramm.png?lightbox=1024&resize=600&classes=caption "Der Bastelbot befindet sich immer in genau einem Zustand. Beim Start ist das der Zustand „Stopp“. Eine empfangene Zahl lässt ihn in einen anderen Zustand wechseln.")

1. Übertrage die Abbildung in dein Heft und notiere neben jedem Pfeil die Zahl, die den Zustandswechsel entlang des Pfeils auslöst. Verwende dazu eure Codierungstabelle.
2. Erkläre mit Hilfe der Abbildung, wie der Bastelbot auf die empfangenen Zahlen reagiert. Was fällt dir auf, wenn du die Beschriftungen aller Pfeile vergleichst, die in denselben Zustand führen?
3. Programmiere den Empfänger. Lasse den aktuellen Zustand zusätzlich als Pfeil auf der LED-Matrix anzeigen. Das hilft bei der Fehlersuche.
4. Teste die Fernsteuerung in einem kleinen Parcours.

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
![empfaenger-zustand-vorlage-mc](empfaenger-zustand-vorlage-mc.png?lightbox=1024&resize=700&classes=caption "Vorlage für den Empfänger in Makecode: Beim Empfang wird nur die Variable zustand gesetzt, im Block dauerhaft wird abhängig von zustand gefahren.")
Im Ereignis `wenn Datenpaket über Funk empfangen` wird nur die Variable `zustand` auf `empfangeneZahl` gesetzt. Das eigentliche Fahren passiert im Block `dauerhaft` mit einer Verzweigung, die den Wert von `zustand` prüft. So wird das Ereignis schnell abgearbeitet und blockiert das Hauptprorgramm nur kurz.
  </div>
  <div class="roberta content-block" markdown="1">
![empfaenger-zustand-vorlage-orl](empfaenger-zustand-vorlage-orl.png?lightbox=1024&resize=700&classes=caption "Vorlage für den Empfänger in Open Roberta Lab: In der Endlosschleife wird zuerst die Nachricht gelesen und bei Bedarf zustand gesetzt, danach wird abhängig von zustand gefahren.")
In der Endlosschleife wird zuerst mit `empfange Nachricht Zahl` in eine Variable `nachricht` gelesen. Nur wenn `nachricht` ungleich 0 ist, wird `zustand` auf diesen Wert gesetzt. Danach folgt eine Verzweigung, die abhängig von `zustand` die Motoren einstellt.
  </div>
  <div class="python content-block" markdown="1">

```python
from calliopemini import *
import radio

radio.on()
radio.config(group=1)

zustand = 1   # Start im Zustand "Stopp"

while True:
    nachricht = radio.receive()
    if nachricht:
        zustand = int(nachricht)

    if zustand == 1:
        # Stoppen
        pin_M_MODE.write_digital(1)

        pin_M0_DIR.write_digital(1)  # Motor M0 rückwärts
        pin_M1_DIR.write_digital(1)  # Motor M1 rückwärts

        pin_M0_SPEED.write_analog(0)  # Motor M0 Stopp (Geschwindigkeit 0)
        pin_M1_SPEED.write_analog(0)  # Motor M1 Stopp (Geschwindigkeit 0)
        
        # Anzeige auf LED Matrix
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
<summary class="details__trigger details__title">Tipp zur echten Änderung</summary>
<div class="details__content" markdown="1">

Eine echte Änderung liegt vor, wenn der aktuelle Potentiometerwert um mehr als z. B. 20 von dem alten Potentiometerwert abweicht. Mathematisch ist der Abstand zwischen zwei Werten $x$ und $y$: $| x - y|$. Die senkrechten Striche stehen für die Betragsfunktion, die ggf. ein Minus entfernt.

</div>
</details>
<details class="details">
<summary class="details__trigger details__title">Tipps zur Unterscheidung der Nachrichten</summary>
<div class="details__content" markdown="1">

- **Makecode:** Mit `Funk sende Wertepaar` kann jeder Zahl ein Name mitgegeben werden, z. B. `"befehl" = 2` oder `"leistung" = 60`. Der Empfänger prüft im Ereignis `wenn Wertepaar empfangen` zuerst den Namen.
- **Open Roberta Lab und Python:** Man kann die Zahlenbereiche trennen. Für die Fahrmodi werden weiterhin die Zahlen 1 bis 4 übertragen. Für die Fahrleistung wird vom Sender die Zahl 1000 addiert. Der Empfänger prüft, ob die Zahl größer als 1000 ist. Wenn das so ist, weiß der Empfänger, dass es sich um die Fahrleistung und nicht um den Fahrmodus handelt. In diesem Fall zieht der Empfänger die 1000 wieder ab, um die Fahrleistung zu erhalten.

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

</div>
