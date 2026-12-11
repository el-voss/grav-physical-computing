---
title: 'Fahren mit Gedächtnis'
show_pageimage: true
image_width: 300
image_height: 400
taxonomy:
    Entwicklungsumgebung:
        - OpenRoberta
        - Makecode
        - Python
    Inhalte:
        - Variablen
        - Zählschleife
        - 'Lokale Variablen'
        - 'Globale Variablen'
    Niveau:
        - Fortgeschritten
media_order: 'countdown-orl.png,countdown-mc.png,variablen-mc.png,variablen-orl.png,debugging-countdown-mc.png,debugging-countdown-orl.png,spirale-schematisch.png,zebrastreifen-schematisch.png,lauflicht-while-mc.png,lauflicht-while-orl.png,lauflicht-for-mc.png,lauflicht-for-orl.png,zaehlschleife-mc.png,zaehlschleife-orl.png,blinker-schematisch.png,pfeil-schematisch.png,led-matrix-koordinaten.png'
featured_image: zebrastreifen-schematisch.png
---

[TOC]

**Ziel:** Der Bastelbot soll sich Werte merken können. Mit Hilfe von Variablen zählt er rückwärts, fährt wachsende Strecken und zählt schwarze Linien. Anschließend steuert er mit Zählschleifen Lauflichter und Pfeile auf der LED-Matrix.

## Variablen

### Einstieg: Countdown

Beim Start einer Rakete läuft vorher ein Countdown. Genau das soll der Bastelbot nachbilden: Nach dem Start zeigt er auf der LED-Matrix eine Zahl an, zählt in Sekundenschritten herunter und fährt erst beim Erreichen der 0 los.

<div markdown="1" class="aufgabe">
#### Countdown verstehen

1. Beschreibe, wie der Countdown im unten abgebildeten Programm umgesetzt wird.
2. Erkläre, warum die Zahl erst nach dem Befehl "Zeige Zahl" verändert wird und nicht vorher.
3. Beschreibe, wie das Programm geändert werden muss, damit der Countdown nicht von 10 bis 0, sondern von 20 bis 0 zählt.
4. Beschreibe, wie das Programm geändert werden muss, damit der Countdown in Zweierschritten herunterzählt (20, 18, 16, ...).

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
![countdown-mc](countdown-mc.png?Lightbox=1024&resize=700&classes=caption "Das Countdown-Programm in Makecode.")
  </div>
  <div class="roberta content-block" markdown="1">
![countdown-orl](countdown-orl.png?Lightbox=1024&resize=700&classes=caption "Das Countdown-Programm in Open Roberta Lab.")
  </div>
  <div class="python content-block" markdown="1">

<pre><code class="language-python">
from calliopemini import *

zaehler = 10                        # Initialisierung
while zaehler > 0:                
    display.show(zaehler)      
    sleep(1000)                    
    zaehler = zaehler - 1       # Änderung wird von rechts nach links ausgeführt
display.scroll("Los!")            
</code></pre>
  </div>
</div>
</div>
</div>

<details class="details">
<summary class="details__trigger details__title">Zusammenfassung: Variablen und Datentypen</summary>
<div class="details__content" markdown="1">
<div class="notices green" markdown="1">
#### Variablen

Eine Variable ist ein benannter Speicherplatz im Gedächtnis des Calliope. Man kann sich eine Variable wie eine Schublade mit einer Beschriftung vorstellen: In der Schublade liegt genau ein Wert, und die Beschriftung sorgt dafür, dass man den Wert jederzeit wiederfindet. Der Wert kann jederzeit *gelesen*, *ersetzt* und *verändert* werden.

Mit Variablen sind drei Grundoperationen verbunden:

1. **Festlegen (Initialisieren):** Die Variable wird angelegt und erhält einen Startwert.
2. **Lesen:** Der aktuelle Wert wird verwendet, z. B. für eine Anzeige.
3. **Verändern:** Der gespeicherte Wert wird ersetzt oder geändert, z. B. um 1 verkleinert.

**Achtung Verwechslungsgefahr:** Das Gleichheitszeichen `=` hat in Python die Bedeutung einer Zuweisung. Der Wert rechts das Gleichheitszeichens wird der Variable links zugewiesen. Es ist keine mathematische Gleichung.

#### Datentypen

In einer Variable wird immer ein Wert eines bestimmten Datentyps gespeichert. Die drei wichtigsten Datentypen sind:

- **Zahlen (integer):** Ganze Zahlen wie 0, 10 oder -3.
- **Text (string):** Eine Zeichenkette wie "Los!".
- **Wahrheitswerte (boolean):** Genau zwei mögliche Werte, nämlich wahr und falsch. Wahrheitswerte entstehen z. B. beim Vergleich zweier Zahlen (wie: zaehler > 0) und werden als Bedingung für Verzweigungen und Schleifen verwendet.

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
![variablen-mc](variablen-mc.png?Lightbox=1024&resize=700&classes=caption "Festlegen und Verändern einer Variable in Makecode.")

In Makecode legst du über die Kategorie „Variablen" eine neue Variable mit einem Namen an, z. B. `zaehler`. Der Block „setze" speichert einen Wert in der Variable, der Block „ändere" erhöht oder verringert den gespeicherten Wert. Die ovale Variable kannst du überall dort einsetzen, wo eine Zahl erwartet wird, z. B. in der LED-Matrix, in Warte-Blöcken oder in Motor-Blöcken.

Um in einer Variable einen Text abzuspeichern, musst du unter Fortgeschritten -> Text den Block für Text (zwei Anführungsstriche) in die setzen-Block der Variable ziehen.
  </div>
  <div class="roberta content-block" markdown="1">
![variablen-orl](variablen-orl.png?Lightbox=1024&resize=700&classes=caption "Festlegen und Verändern einer Variable in Open Roberta Lab.")

In Open Roberta Lab legst du über die Kategorie „Variablen" eine neue Variable mit einem Namen an, z. B. `zaehler`. Der Block „schreibe <Variable>" speichert einen Wert in der Variable. Die Variable kannst du überall dort einsetzen, wo der Datentyp passt (dargestellt über die Farbe der "Nase").
  </div>
  <div class="python content-block" markdown="1">

<pre><code class="language-python">
from calliopemini import *

zaehler = 10                        # Zahl (integer)
name = "Los!"                      # Text (string)

while zaehler > 0:                  # Vergleich liefert einen Wahrheitswert (boolean)
    display.show(zaehler)
    sleep(1000)
    zaehler = zaehler - 1          # oder kürzer: zaehler -= 1
display.scroll(name)
</code></pre>

In Python legst du eine Variable an, indem du einfach einen Wert zuweist. Einen Datentyp musst du dabei nicht angeben; Python erkennt den Typ automatisch anhand des Wertes (10 → Zahl, "Los!" → Text). Der Wert wird mit `=` gespeichert. Mit `type(zaehler)` kannst du den Datentyp einer Variable abfragen.
  </div>
</div>
</div>
</div>
</div>
</details>

### Programmierung

<div markdown="1" class="aufgabe">
#### Eckige Spirale

Der Roboter soll eine quadratische Spirale fahren: Er fährt zunächst 1 Sekunde geradeaus und dreht sich dann um 90 Grad. Danach fährt er 2 Sekunden geradeaus, dreht sich wieder um 90 Grad, fährt 3 Sekunden geradeaus und so weiter. Die Seitenlänge wächst also mit jeder Seite um 1 Sekunde.

1. Überlege dir, welche Werte sich beim Fahren verändern und welche Werte gleich bleiben. Welche Variable benötigt dein Programm?
2. Programmiere den Roboter so, dass er die Spirale fährt.
3. Erweitere das Programm so, dass die Spirale nach 10 Seiten endet und der Roboter stehen bleibt.

![spirale-schematisch](spirale-schematisch.png?lightbox=1024&resize=500&classes=caption "Schematische Darstellung der quadratischen Spirale, die der Roboter fahren soll.")
</div>

<div markdown="1" class="aufgabe">
#### Zebrastreifen zählen

Vor dem Roboter liegt eine unbekannte Anzahl schwarzer Linien übereinander wie ein Zebrastreifen, getrennt durch weiße Zwischenräume. Der Roboter soll mit einem Infrarot-Sensor darüber fahren und am Ende die Anzahl der schwarzen Linien anzeigen.

1. Begründe, warum es nicht ausreicht, einfach jede schwarze Messung zu zählen. Denke daran, dass der Sensor viele Messwerte pro Sekunde liefert.
2. Programmiere den Roboter so, dass er über den Zebrastreifen fährt und am Ende die Anzahl der schwarzen Linien auf der LED-Matrix anzeigt.

![zebrastreifen-schematisch](zebrastreifen-schematisch.png?lightbox=1024&resize=500&classes=caption "Schematische Darstellung des Zebrastreifens mit einer unbekannten Anzahl schwarzer Linien.")
</div>

<div markdown="1" class="aufgabe">
#### Fehler finden: Der verwirrte Countdown

Das folgende Programm soll einen Countdown von 10 bis 0 anzeigen. Leider verändert sich die angezeigte Zahl nie. Finde den Fehler und erkläre, warum die Variable nicht kleiner wird.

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
![debugging-countdown-mc](debugging-countdown-mc.png?Lightbox=1024&resize=700&classes=caption "Fehlerversion des Countdown-Programms in Makecode: Innerhalb der Schleife wird die Variable immer wieder auf 10 gesetzt statt verkleinert.")
  </div>
  <div class="roberta content-block" markdown="1">
![debugging-countdown-orl](debugging-countdown-orl.png?Lightbox=1024&resize=700&classes=caption "Fehlerversion des Countdown-Programms in Open Roberta Lab: Innerhalb der Schleife wird die Variable immer wieder auf 10 gesetzt statt verkleinert.")
  </div>
  <div class="python content-block" markdown="1">

<pre><code class="language-python">
from calliopemini import *

zaehler = 10
while zaehler > 0:
    display.show(zaehler)
    zaehler = -1       
    sleep(1000)
display.scroll("Los!")
</code></pre>
  </div>
</div>
</div>
</div>

<div markdown="1" class="aufgabe">
#### Streckenzähler (Zusatzaufgabe)

Der Roboter soll eine freie Fahrt machen und dabei wie ein Kilometerzähler mitzählen, wie viele Sekunden er bereits gefahren ist. Der Streckenzähler wird jede Sekunde um 1 erhöht. Der Roboter hält an, wenn er ein Hindernis erkennt, und zeigt am Ende die gefahrene Zeit in Sekunden auf der LED-Matrix an.

1. Programmiere den Roboter so, dass er geradeaus fährt und die gefahrene Zeit in einer Variable speichert. Nutze die integrierte Stoppuhr des Calliope.
2. Lasse den Roboter beim Erkennen eines Hindernisses stoppen und die gespeicherte Zeit anzeigen.
3. Variiere die Aufgabe: Der Roboter soll die gefahrene Zeit erst nach dem Drücken von Taste A anzeigen.
</div>



## Variablen und Schleifen

**Ziel:** Mit Variablen lassen sich Schleifen steuern. Der Bastelbot nutzt das, um Lauflichter und Pfeile über die LED-Matrix wandern zu lassen, während er fährt.

### Einstieg: Lauflicht-Blinker

Viele moderne Autos blinken nicht mehr einfach an und aus: Beim Abbiegen läuft ein Licht in Fahrtrichtung nach außen. Einen solchen Blinker soll auch der Bastelbot bekommen.

<div class="video">
  <iframe
    class="video__iframe"
    data-src="https://www.youtube-nocookie.com/embed/s317_5aFL6E"
    frameborder="0"
    allowfullscreen="allowfullscreen"
  ></iframe>
  <form class="video__notice">
    <p>
      An dieser Stelle ist ein Video von Youtube eingebettet. Mit deiner Erlaubnis willigst du ein, dass 
      deine Daten an YouTube in den USA übermittelt werden. Weitere Informationen zur Datenverarbeitung von YouTube findest
      du in der <a href="https://policies.google.com/privacy?hl=de">Datenschutzerklärung von YouTube</a>.
    </p>
    <button>Erlaube Inhalte von YouTube</button>
  </form>
</div>

<div markdown="1" class="aufgabe">
#### Lauflicht verstehen

Das unten abgebildete Programm lässt ein Licht durch die mittlere Zeile der LED-Matrix laufen.

![led-matrix-koordinaten](led-matrix-koordinaten.png?lightbox=1024&resize=500&classes=caption "Die LED-Matrix des Calliope besteht aus 5 × 5 LEDs. Jede LED wird über ihre Spalte x und ihre Zeile y angesprochen. Wird x schrittweise um 1 erhöht, wandert das Licht in Zeile 2 von links nach rechts.")

1. Beschreibe, wie die Variable `x` die Position des Lichts steuert.
2. Stelle eine Vermutung an, welchen Wert `x` nach dem Ende der Schleife hat. Überprüfe deine Vermutung, indem du den Wert von `x` nach der Schleife auf der LED-Matrix anzeigen lässt.
3. Ändere das Programm so, dass das Licht von oben nach unten läuft.
4. Wie ein Blinker soll das Lauflicht nun immer wieder laufen. Setze dazu die `while`-Schleife in die Endlosschleife (`dauerhaft` bzw. `while True`), die Zeile `x = 0` bleibt aber im Startbereich. Beschreibe, was du beobachtest, und erkläre die Ursache.
5. Behebe den Fehler aus Aufgabe 4.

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
![lauflicht-while-mc](lauflicht-while-mc.png?Lightbox=1024&resize=700&classes=caption "Lauflicht mit while-Schleife in Makecode: Beim Start wird x auf 0 gesetzt. Solange x kleiner 5 ist, wird die LED (x, 2) eingeschaltet, kurz gewartet, die LED wieder ausgeschaltet und x um 1 erhöht.")
![lauflicht-while-mc](lauflicht-while-mc.png "lauflicht-while-mc")
  </div>
  <div class="roberta content-block" markdown="1">
![lauflicht-while-orl](lauflicht-while-orl.png?Lightbox=1024&resize=700&classes=caption "Lauflicht mit while-Schleife in Open Roberta Lab: Zu Beginn wird x auf 0 gesetzt. Solange x kleiner 5 ist, wird die LED (x, 2) eingeschaltet, kurz gewartet, die LED wieder ausgeschaltet und x um 1 erhöht.")
  </div>
  <div class="python content-block" markdown="1">

<pre><code class="language-python">
from calliopemini import *

x = 0                               # Startwert
while x < 5:                        # Bedingung
    display.set_pixel(x, 2, 9)      # LED in Spalte x, Zeile 2 an
    sleep(150)
    display.set_pixel(x, 2, 0)      # LED wieder aus
    x = x + 1                       # Veränderung
</code></pre>
  </div>
</div>
</div>
</div>

### Von der while-Schleife zur Zählschleife

Damit das Lauflicht funktioniert, braucht die `while`-Schleife drei Bestandteile, die an verschiedenen Stellen im Programm stehen:

| Bestandteil | Lauflicht | Wo steht er? |
|-------------|-----------|--------------|
| **Startwert** | `x = 0` | vor der Schleife |
| **Bedingung** | `x < 5` | im Kopf der Schleife |
| **Veränderung** | `x = x + 1` | am Ende des Schleifenkörpers |

Fehlt einer dieser Teile oder steht er an der falschen Stelle, funktioniert das Programm nicht mehr. Fehlt die Veränderung, läuft die Schleife endlos. Steht der Startwert außerhalb der Endlosschleife, läuft das Lauflicht nur ein einziges Mal (siehe Aufgabe 4 oben).

Weil man solche Schleifen sehr häufig braucht, gibt es dafür eine eigene Schleife: die **Zählschleife mit Laufvariable**. Sie fasst Startwert, Bedingung und Veränderung in einem einzigen Block bzw. einer einzigen Zeile zusammen.

<div markdown="1" class="aufgabe">
#### Lauflicht mit Zählschleife

1. Vergleiche das unten abgebildete Programm mit dem Lauflicht aus der Aufgabe „Lauflicht verstehen“. Ordne Startwert, Bedingung und Veränderung den Teilen der Zählschleife zu.
2. Setze die Zählschleife in die Endlosschleife. Läuft das Lauflicht jetzt immer wieder? Begründe.
3. Lasse das Licht durch die mittlere Spalte von oben nach unten laufen.
4. Lasse das Licht von rechts nach links laufen. Die Laufvariable zählt dabei weiterhin aufwärts. Überlege dir, wie du aus der Laufvariable die passende x-Koordinate berechnen kannst.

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
![lauflicht-for-mc](lauflicht-for-mc.png?Lightbox=1024&resize=700&classes=caption "Lauflicht mit Zählschleife in Makecode: Der Block „für index von 0 bis 4“ zählt die Laufvariable index von 0 bis einschließlich 4 hoch und schaltet jeweils die LED (index, 2) kurz ein.")
  </div>
  <div class="roberta content-block" markdown="1">
![lauflicht-for-orl](lauflicht-for-orl.png?Lightbox=1024&resize=700&classes=caption "Lauflicht mit Zählschleife in Open Roberta Lab: Der Block „zähle i von 0 solange Zähler kleiner 5 mit Schrittweite 1“ zählt die Laufvariable i von 0 bis 4 hoch und schaltet jeweils die LED (i, 2) kurz ein.")
  </div>
  <div class="python content-block" markdown="1">

<pre><code class="language-python">
from calliopemini import *

while True:
    for x in range(0,5,1):              # x nimmt nacheinander die Werte 0, 1, 2, 3, 4 an
        display.set_pixel(x, 2, 9)
        sleep(150)
        display.set_pixel(x, 2, 0)
</code></pre>
  </div>
</div>
</div>
</div>

<details class="details">
<summary class="details__trigger details__title">Zusammenfassung: Zählschleifen, globale und lokale Variablen</summary>
<div class="details__content" markdown="1">
<div class="notices green" markdown="1">
#### Zählschleife mit Laufvariable

Eine Zählschleife wiederholt ihren Inhalt und zählt dabei eine **Laufvariable** schrittweise hoch. In jedem Durchlauf kann der aktuelle Wert der Laufvariable genutzt werden, z. B. als Koordinate auf der LED-Matrix oder als Motorleistung. Startwert, Bedingung und Veränderung stehen dabei gemeinsam im Kopf der Schleife.

Soll ein Wert *abwärts* laufen, lässt man die Laufvariable trotzdem aufwärts zählen und berechnet den gewünschten Wert daraus, z. B. `4 - i`. Für i = 0, 1, 2, 3, 4 ergibt sich dann 4, 3, 2, 1, 0.

#### Globale und lokale Variablen

- **Globale Variablen** legst du selbst an (z. B. `zaehler` oder `x`). Sie gelten im ganzen Programm und behalten ihren Wert, bis er verändert wird – auch nach dem Ende einer Schleife. Sie sind das „Gedächtnis“ des Programms.
- **Lokale Variablen** gelten nur in einem bestimmten Bereich des Programms. Die Laufvariable einer Zählschleife ist eine lokale Variable: Sie wird beim Start der Schleife angelegt und auf den Startwert gesetzt und kann nur innerhalb der Schleife verwendet werden. Deshalb kann man nicht vergessen, sie zurückzusetzen.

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
![zaehlschleife-mc](zaehlschleife-mc.png?Lightbox=1024&resize=500&classes=caption "Die Zählschleife „für index von 0 bis 4“ in Makecode.")

Den Block „für index von 0 bis 4“ findest du in der Kategorie „Schleifen“. Die Laufvariable `index` zählt vom Startwert 0 bis *einschließlich* zum Endwert hoch, immer in Einerschritten. Du kannst sie umbenennen und aus dem Schleifenkopf in den Schleifenkörper ziehen, um ihren Wert zu verwenden.
  </div>
  <div class="roberta content-block" markdown="1">
![zaehlschleife-orl](zaehlschleife-orl.png?Lightbox=1024&resize=500&classes=caption "Die Zählschleife „zähle i von 0 solange Zähler < 5 mit Schrittweite 1“ in Open Roberta Lab.")

Den Block „zähle i von … solange Zähler < … mit Schrittweite …“ findest du in der Kategorie „Kontrolle“ (Erweiterte Ansicht). Die Laufvariable `i` beginnt beim Startwert und wird nach jedem Durchlauf um die Schrittweite erhöht, solange sie *kleiner als* der angegebene Wert ist. Das Vergleichszeichen `<` lässt sich nicht ändern. Zum Abwärtszählen berechnest du deshalb den gewünschten Wert aus der Laufvariable, z. B. `4 - i`.
  </div>
  <div class="python content-block" markdown="1">

<pre><code class="language-python">
for i in range(5):            # i = 0, 1, 2, 3, 4
    display.set_pixel(i, 2, 9)

for i in range(0, 10, 2):     # Start 0, kleiner als 10, Schrittweite 2: 0, 2, 4, 6, 8
    display.scroll(i)

for i in range(4, -1, -1):    # abwärts: 4, 3, 2, 1, 0
    display.set_pixel(i, 2, 0)
</code></pre>

`range(start, ende, schritt)` erzeugt die Zahlen von `start` bis *ausschließlich* `ende`. Wird nur eine Zahl angegeben, beginnt die Zählung bei 0.

**Hinweis:** In Python ist die Laufvariable keine lokale Variable der Schleife. Sie bleibt nach der Schleife mit ihrem letzten Wert erhalten. Lokale Variablen gibt es in Python erst innerhalb von Funktionen (siehe Seite „Fahren mit Funktionen“).
  </div>
</div>
</div>
</div>
</div>
</details>

### Programmierung

<div markdown="1" class="aufgabe">
#### Autoblinker beim Abbiegen

Der Bastelbot soll beim Abbiegen blinken wie ein modernes Auto. Bei einer Rechtsdrehung leuchten die LEDs der mittleren Zeile von der Mitte aus nacheinander nach rechts auf, danach gehen alle aus. Bei einer Linksdrehung läuft das Licht nach links.

![blinker-schematisch](blinker-schematisch.png?lightbox=1024&resize=900&classes=caption "Schematische Darstellung des Blinkers bei einer Rechtsdrehung: Die LEDs (2, 2), (3, 2) und (4, 2) leuchten nacheinander auf, danach erlöschen alle.")

1. Programmiere den Blinker für eine Rechtsdrehung mit einer Zählschleife. Berechne die x-Koordinate aus der Laufvariable.
2. Programmiere auch den Blinker für eine Linksdrehung. Wie musst du die Berechnung der x-Koordinate ändern?
3. Die Motoren laufen weiter, während die Animation läuft. Die Dauer der Animation bestimmt also, wie lange sich der Roboter dreht. Ermittle, wie lange der Roboter für eine 90°-Drehung braucht, und wähle die Wartezeiten im Blinker so, dass der Roboter nach dem Blinken genau um 90° gedreht hat.
4. Ein Blinker blinkt meist mehrmals. Lasse den Blinker während der Drehung dreimal durchlaufen. Passe die Wartezeiten so an, dass die Drehung weiterhin 90° beträgt.
5. Lasse den Roboter ein Quadrat fahren und an jeder Ecke blinken.
</div>

<div markdown="1" class="aufgabe">
#### Richtungspfeil

Ein Pfeil aus drei LEDs soll anzeigen, in welche Richtung der Roboter fährt. Fährt der Roboter vorwärts, wandert der Pfeil auf der LED-Matrix von unten nach oben.

![pfeil-schematisch](pfeil-schematisch.png?lightbox=1024&resize=900&classes=caption "Schematische Darstellung des Richtungspfeils. Der Pfeil wandert von unten nach oben über die Matrix.")

1. Zeichne den Pfeil zunächst ohne Schleife in die Mitte der Matrix (Spitze bei (2, 2)). Notiere die Koordinaten aller drei LEDs.
2. Lasse den Pfeil von unten nach oben wandern, während der Roboter vorwärts fährt. Die Spitze soll dabei die Zeilen 3, 2, 1 und 0 durchlaufen. Berechne die y-Koordinaten aus der Laufvariable.
3. Fährt der Roboter rückwärts, soll ein Pfeil nach unten von oben nach unten wandern.
4. Ergänze Pfeile nach links und rechts für Drehungen. Tipp: Vergleiche die Koordinaten mit denen des Pfeils nach oben. Was ändert sich?
5. Lasse den Roboter eine selbst ausgedachte Strecke fahren, bei der der Pfeil immer die aktuelle Fahrtrichtung anzeigt.
</div>

<div markdown="1" class="aufgabe">
#### Sanftes Anfahren (Zusatzaufgabe)

Die Laufvariable kann nicht nur LEDs steuern. Der Bastelbot soll nicht mit einem Ruck losfahren, sondern seine Geschwindigkeit schrittweise steigern.

1. Programmiere den Roboter so, dass die Motorleistung in einer Zählschleife in zehn Schritten von 0 auf die volle Leistung steigt. Zwischen zwei Schritten soll kurz gewartet werden.
2. Lasse den Roboter vor einem Hindernis entsprechend sanft abbremsen.
</div>
