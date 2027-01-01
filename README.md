# 3D-Grundriss für Home Assistant

![Vorschau](docs/vorschau.png)

## Installation

Ab Home Assistant **2026.11** ist der Marketplace (früher HACS) eingebaut:

1. **Einstellungen → Marketplace** öffnen und beim ersten Mal den Hinweis bestätigen.
2. Oben rechts **Über Link hinzufügen** ("Add from link") wählen, den Link zu dieser GitHub-Seite einfügen und hinzufügen. Falls nach der Art gefragt wird: **Dashboard**. Home Assistant bittet einmalig um eine GitHub-Anmeldung mit Code.
3. **3D-Grundriss** installieren und die Seite neu laden. Die Karte wird automatisch als Ressource eingetragen.
4. Dashboard anlegen: **Einstellungen → Dashboards → Dashboard hinzufügen** (leer), öffnen, **Bearbeiten → ⋮ → Raw-Konfigurationseditor** und einfügen:

```yaml
views:
  - title: Zuhause
    type: panel
    cards:
      - type: custom:grundriss-3d-card
```

Ältere Home-Assistant-Versionen: [HACS](https://hacs.xyz) installieren, dort **⋮ → Benutzerdefinierte Repositories**, Link einfügen, Typ **Dashboard**.

### Umstieg von der Installation per Datei

Die alte Ressource `/local/grundriss-3d-card.js` unter **Einstellungen → Dashboards → ⋮ → Ressourcen** löschen, sonst kann weiter die alte Version geladen werden. Auch die Datei in `config/www/` wird nicht mehr gebraucht. Grundriss und Einstellungen bleiben erhalten.

### Updates

Neue Versionen erscheinen unter **Einstellungen → Updates**. Home Assistant prüft eigene Repositories etwa alle 48 Stunden. Nach dem Update die Seite neu laden. Die laufende Version steht im Dashboard unter dem Zahnrad ganz unten.

## Grundriss zeichnen

Tippe auf das Zahnrad links unten und dann auf **Grundriss bearbeiten** (nur als Administrator sichtbar).

1. Optional **Vorlage laden**: Foto oder Scan deines Grundrisses zum Nachzeichnen, dann die Breite des Bildes in Metern angeben.
2. **Raum (Rechteck)** aufziehen oder **Raum (frei)** Ecke für Ecke. Rechts- oder linksherum ist egal. Name und genaue Maße stellst du links ein.
3. **Fenster** und **Tür**: auf eine Wand tippen, dann Kontaktsensor und ggf. Rollladen zuordnen.
4. **Entität**: in der Liste wählen, dann in den Plan tippen. Danach links bei **Darstellung** festlegen, wie sie aussieht. Oder beim Raum einen **HA-Bereich** wählen und **Geräte des Bereichs einfügen**.
5. **Möbel & Geräte**: Stück wählen, in den Plan tippen. Mit dem Finger oder der Maus verschieben. Am blauen **Drehgriff** drehen (in 15°-Schritten, mit Umschalttaste frei), ebenso mit der Taste R oder den Knöpfen links und in der 3D-Ansicht. Links Größe ändern, **Duplizieren** oder **Löschen** (auch Entf-Taste).
   Gegenstände rasten beim Ziehen an Wänden ein und ragen nicht hinein. Heizkörper, Klimaanlage, Wandfernseher und andere Wandgeräte drehen sich dabei selbst richtig herum. Abschalten: oben **Einrasten**, oder beim Ziehen die Alt-Taste halten. Steckt noch etwas in einer Wand, erscheint ohne Auswahl links der Knopf **Alle herausrücken**.
6. Weitere Stockwerke mit **+ Etage** (siehe unten).
7. **Speichern**. Mit **Export** kannst du zusätzlich eine Sicherung herunterladen.

## Weihnachtsbaum mit Lichterkette

1. Die Lichterkette muss in Home Assistant schaltbar sein (z. B. über eine smarte Steckdose oder als Licht).
2. **Grundriss bearbeiten → Möbel & Geräte → Weihnachtsbaum** wählen und in den Raum tippen.
3. Links bei **Lichterkette** die Steckdose bzw. das Licht auswählen, dann **Speichern**.
4. Baum oder 🎄-Symbol antippen: Kette an/aus. Ist sie an, funkeln die Lämpchen.

Alle weiteren Möbel und Geräte stehen im nächsten Abschnitt.

## Mehrere Stockwerke

- **+ Etage** legt ein neues Stockwerk an. Links vergibst du den Namen (z. B. Keller, Obergeschoss, Dachboden).
- **Wände der Etage darunter übernehmen** kopiert die Zimmer. Beim Zeichnen siehst du das Stockwerk darunter gestrichelt.
- **Etage höher / tiefer** ändert die Reihenfolge.
- In der Ansicht wechselst du unten links über dem Haus zwischen den Etagen. **Alle** zeigt sie nebeneinander.

## Garten, Terrasse, Garage, Carport

Zeichne den Bereich wie einen Raum und wähle links bei **Art** den Typ. Der Garten darf das Haus umschließen. Bei **Einfahrt / Hof** wählst du unter **Boden** den Belag: Pflaster, Kopfsteinpflaster, Teer, Beton, Steinplatten, Kies, Rasengitter oder Sand. Die Beläge gehen auch für alle anderen Bereiche.

- **Garage:** mit dem Werkzeug **Garagentor** auf eine Wand tippen, dann Sensor und/oder Torantrieb zuordnen.
- **Möbel für draußen:** Auto, Baum, Strauch, Zaun, Pool/Teich, Gartenleuchte. Dazu eine Treppe für drinnen.

## Licht, Tag und Nacht

- Eine eingeschaltete Lampe strahlt in ihrem Raum. Je heller gedimmt, desto mehr, längere und kräftigere Strahlen; am Symbol steht der Wert in Prozent.
- Nachts ist ein Raum ohne Licht fast schwarz.
- Tagsüber sind Räume mit Fenster hell. Geschlossene Rollläden verdunkeln sie. Räume ohne Fenster bleiben dunkel.
- Tag/Nacht folgt `sun.sun` (ohne diese Entität der Uhrzeit). Unter **Einstellungen → Tag/Nacht** kannst du zum Ausprobieren umschalten.
- Hängt eine Lampe an einer schaltbaren Steckdose, setze beim Gerät den Haken **Ist eine Lampe**.

## Realistische Darstellung

- Der **Boden** wird nach dem Raumnamen gewählt (Bad/Küche: Fliesen, Flur: Stein, sonst Parkett). Beim Raum kannst du ihn unter **Boden** selbst festlegen.
- Ein eingeschalteter **Fernseher** zeigt ein Bild. Liefert der verknüpfte Media-Player ein Titelbild (Cover), wird dieses angezeigt. Dafür den Fernseher im Editor mit dem Media-Player verknüpfen.
- Auf der Raumseite erscheinen alle Entitäten, die du dort platziert hast. Ist dem Raum ein **HA-Bereich** zugewiesen, kommen dessen Entitäten automatisch dazu. Im Editor kannst du beim Raum jede davon ein- und ausblenden. Diagnose-Entitäten sind zunächst aus. Im 3D-Plan platzierte Geräte bleiben dort sichtbar.

## Wandfarben und Böden ändern

1. Im Editor einen Raum antippen.
2. **Boden** wählen (Parkett hell/dunkel, Fliesen, Schachbrett, Teppich, Stein, Dielen, Beton, Rasen).
3. **Bodenfarbe** und **Wandfarbe**: eine Farbe antippen oder im letzten Feld eine eigene mischen. **Standard** setzt zurück.
4. **Boden und Wände für alle Zimmer** überträgt beides auf die ganze Etage.
5. Die Farbe der **Außenwände** stellst du ein, wenn nichts ausgewählt ist.
6. **Speichern**.

## Die Oberfläche

- **Links:** Leiste mit Übersicht, Musik, Licht, Sicherheit, Rollläden, Termine, Klima und Einstellungen. Unter **Einstellungen** findest du auch **Grundriss bearbeiten**.
- **Oben:** Begrüßung, Personen, nächster Termin, offene Fenster/Schlösser, Uhr und Wetter.
- **Mitte:** dein Haus mit einem Schild je Raum. Antippen öffnet die Raumseite.
- **Unten:** Aktionskacheln. Ohne eigene Angabe sind das deine Szenen.

Alles Weitere ist optional:

```yaml
- type: custom:grundriss-3d-card
  weather_entity: weather.forecast_home
  persons: [person.anna, person.ben]
  calendars: [calendar.familie]
  rays: true   # zusätzlich einzelne Lichtstrahlen zeichnen
  actions:
    - name: Guten Morgen
      subtitle: Licht und Musik
      icon: white-balance-sunny
      entity: scene.guten_morgen
    - name: Ich gehe
      subtitle: Alles aus, Tür zu
      entity: script.ich_gehe
```

Die Aktionen rufen deine Szenen oder Skripte auf. Was sie tun, legst du in Home Assistant fest.

## Animationen

| Was passiert | Anzeige | Das brauchst du |
|---|---|---|
| Fenster oder Außentür offen | blauer Wind weht ins Zimmer | Kontaktsensor, im Editor dem Fenster zugeordnet |
| Lautsprecher spielt | violette Noten und Ringe | `media_player` im Plan platziert |
| Klimaanlage auf Kühlen / Heizen | blaue Luft strömt heraus / orange Wärme steigt auf | `climate`-Entität, im Editor als Klimaanlage dargestellt |
| Heizung heizt | orange Wärme steigt vom Heizkörper auf | `climate`-Entität, die `hvac_action: heating` meldet |

Dazu bekommt das Raumschild ein passendes Symbol. Unter **Einstellungen** kannst du jeden Effekt einzeln abschalten oder auf eine statische Darstellung wechseln. Das gilt pro Gerät (Tablet und Handy getrennt). Ist Wind abgeschaltet, werden offene Fenster rot markiert.

## Kacheln unten und Anzeige anpassen

Zahnrad links unten (nur als Administrator):

- **Kacheln unten bearbeiten:** Kacheln hinzufügen, ändern, sortieren, mit dem Schalter ausblenden oder löschen. Eine Kachel kann eine Szene, ein Skript, eine Automation oder Taste auslösen, ein Gerät umschalten oder eine **eigene Szene** sein.
- **Eigene Szene:** Geräte erst so einstellen, wie du sie haben willst, dann **Kachel hinzufügen**, Geräte anhaken und speichern. Garagentore und Schlösser sind dabei aus Sicherheitsgründen ausgenommen.
- **Anzeige anpassen:** jedes Element einzeln ein- und ausblenden (Begrüßung, Uhr, Wetter, Termine, Personen, Raum-Schilder, Kacheln, Symbole der linken Leiste).

Die Änderungen gelten für alle Geräte und Benutzer. Sobald du Kacheln hier änderst, haben sie Vorrang vor `actions:` im YAML. **Auf Standard zurücksetzen** macht das rückgängig.

## Geräte, Konsolen und Darstellung

Unter **Möbel & Geräte** findest du rund 140 Modelle mit Vorschaubild und Suche: Wohnen, Fernsehen/Musik/Gaming, Lampen, Klima, Küche und Haushalt, Bad, Smart Home, Garten und Garage, Deko für Alltag, Halloween, Weihnachten, Ostern und Partys. Bei Technik wählst du links das **verknüpfte Gerät**; passende Entitäten stehen oben.

- **Darstellung ändern:** Plan-Element antippen, links bei **Darstellung** z. B. Heizkörper, Fußbodenheizung, Klimaanlage oder nur Thermostat wählen. Ohne Auswahl entscheidet die Karte selbst: Kann das Thermostat kühlen, ist es eine Klimaanlage, sonst ein Heizkörper.
- **Ansichten im Editor:** oben rechts **Draufsicht**, **Beides** oder **3D / Seite**. In der 3D-Ansicht kannst du drehen und Gegenstände verschieben. Die Vorschau links zeigt das gewählte Gerät von vorne, der Seite und oben.
- **Auf Möbeln:** Konsole, Kaffeemaschine und andere Tischgeräte stellen sich automatisch auf Tisch, Board oder Küchenzeile darunter. Mit **Höhe über dem Boden** kannst du das überschreiben.
- **Waschmaschine, Trockner und Co.:** gehen auch mit Messsteckdose. Ab 5 Watt gilt das Gerät als eingeschaltet.
- **Saug- und Mähroboter:** fahren im Plan herum, solange sie arbeiten. Der Weg ist nachgestellt und nicht die echte Position.

## Temperatur und Luftfeuchtigkeit

Im Editor einen Raum, den Garten, die Garage usw. antippen und links **Temperatursensor** und **Luftfeuchtigkeitssensor** wählen. Die Werte stehen mit farbigem Symbol auf dem Raumschild und als Ring-Anzeige oben auf der Raumseite. Drinnen heißt bei der Temperatur blau kalt, türkis kühl, grün angenehm (19 bis 24,5 °C), orange warm und rot heiß. Bei der Feuchtigkeit ist 40 bis 60 % ideal. Bei **Automatisch** nimmt die Karte die Sensoren, die in Home Assistant für den Bereich eingestellt sind, oder im Raum platzierte Geräte. Für draußen kannst du auch deine Wetter-Entität nehmen.

## Raumseite anpassen

Raum öffnen und oben rechts **Anpassen** antippen (nur Administratoren). Dann tippst du Karten und die Ringe für Temperatur und Luftfeuchtigkeit an, um sie ein- oder auszublenden, und gehst auf **Fertig**. Das gilt für alle Geräte und auch für Garten, Garage usw. Sensoren, deren Wert oben schon als Ring steht, sind unten zunächst ausgeblendet.

## Symbole ändern

Auf einer Gerätekarte (Raumseite oder linke Leiste) das Symbol links antippen und ein neues wählen. Die Suche versteht deutsche Wörter wie „Lampe“. Fehlt etwas, trage unten einen Namen von [Material Design Icons](https://pictogrammers.com/library/mdi/) ein. Alle auf einmal findest du unter **Einstellungen → Symbole ändern**. Die Auswahl gilt für alle Geräte und auch für die Symbole im 3D-Haus. Ändern können das nur Administratoren.

## Türen und Fenster

Im Editor eine Tür oder ein Fenster antippen:

- **Türart:** Raumtür, Glastür, Doppeltür, Schiebetür, offener Durchgang, Haustür (auch mit Seitenteil), Terrassen-/Balkontür (ein- und zweiflügelig oder zum Schieben). Fenster gibt es ein- und zweiflügelig, zum Schieben oder fest verglast.
- **Farben:** Tür, Zarge und Rahmen. **Farben für alle dieser Art** überträgt sie auf die ganze Etage.
- **Kontaktsensor, Rollladen, Türschloss:** Liste öffnen und lostippen, die Suche findet Name und Entität. Tür- und Fensterkontakte stehen oben.
- **Öffnungsrichtung:** Im Plan zeigt ein Bogen, wohin sich Tür oder Fenster öffnet. Ändern kannst du sie links über die kleinen Zeichnungen oder direkt im Plan: **⇅** wechselt die Raumseite, **⇄** den Anschlag.

Solange du keine Türart wählst, entscheidet die Karte nach der Lage: zwischen zwei Zimmern eine Raumtür, zur Terrasse eine Terrassentür, sonst nach draußen eine Haustür.

## Smartlock

Bediensperren und Kindersicherungen von Thermostaten und anderen Geräten zählen nicht als Türschloss. Rutscht doch eine durch, schalte sie unter **Anzeige anpassen → Türschlösser in der Fenster-Karte** aus.

Im Editor die Tür antippen und links bei **Smartlock / Türschloss** das Schloss auswählen. An der Tür leuchtet dann ein Ring: grün = verriegelt, orange = entriegelt, blau = Riegel fährt, rot = klemmt.

Antippen öffnet die Schloss-Ansicht mit Riegel, Türstatus und Akkustand. **Entriegeln** geht nur, wenn du den Regler ganz nach rechts schiebst; **Verriegeln** mit einem Tipp. Verlangt das Schloss einen Code, erscheint ein Eingabefeld. Kann es auch die Falle ziehen, gibt es dafür einen zweiten Regler.

## Bedienen

| Aktion | Wirkung |
|---|---|
| Lampe / Steckdose / Ventilator antippen | Ein/Aus |
| Lange drücken (oder Rechtsklick) | Helligkeit, Farbe usw. |
| Thermostat / Lautsprecher / Rollladen antippen | Steuerung öffnen |
| Raum antippen | Eigene Raumseite: nur dieser Raum in 3D, darunter alle Entitäten. Zurück mit "Übersicht" |
| Ziehen / Mausrad oder zwei Finger | Drehen / Zoomen |

## Was man im 3D-Modell sieht

- **Licht an:** Der Raum leuchtet in der Lichtfarbe und Helligkeit.
- **Fenster/Tür offen:** Flügel steht offen, rot, mit Hinweisschild. "Gekippt" wird angezeigt, wenn der Sensor den Zustand `tilted` bzw. `gekippt` liefert.
- **Rollladen:** fährt entsprechend der Position herunter.
- **Lautsprecher spielt:** pulsierende Ringe.
- **Heizung heizt:** Thermostat orange.
- **Ventilator an:** dreht sich.

Fenster und Türen werden nur dann als offen angezeigt, wenn du einen Sensor dafür hast.

## Gut zu wissen

- Optionen der Karte: `height: 600` (feste Höhe in Pixeln), `storage_key: ferienhaus` (zweiter, getrennter Grundriss).
