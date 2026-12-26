# Zuhause Dots (Beta)

Ein dunkles Handy-Dashboard für Home Assistant mit Punkten und Animationen: Start, Licht, Rollläden, Küche, Energie. Am Tablet zusätzlich mit Grundriss. Szenen zeigen Schritt für Schritt, was sie schalten, mit „Rückgängig“.

Die Oberfläche ist auf **Deutsch**. Zwei Karten in einer Datei: `zuhause-dots-card` fürs Handy, `zuhause-dots-tablet-card` fürs Tablet.

## Installieren (ca. 15 Minuten)

1. **Datei kopieren.** `zuhause-dots-card.js` nach `config/www/` legen (z. B. mit dem Add-on „File editor“ oder „Samba share“). Gibt es `www` noch nicht: Ordner anlegen und Home Assistant neu starten.
2. **Ressource eintragen.** Profil → „Erweiterter Modus“ an. Dann Einstellungen → Dashboards → ⋮ → Ressourcen → Hinzufügen:
   URL `/local/zuhause-dots-card.js?v=2`, Typ „JavaScript-Modul“.
3. **Dashboard anlegen.** Einstellungen → Dashboards → Hinzufügen → Neues Dashboard. Öffnen, ⋮ → Bearbeiten → ⋮ → Raw-Konfigurationseditor.
4. **Beispiel einfügen.** Inhalt aus `beispiel-dashboard.yaml` einsetzen und jede ID durch Deine eigene ersetzen (zu finden unter Einstellungen → Geräte & Dienste → Entitäten).
5. Seite neu laden. In der App: Einstellungen → Companion App → Fehlersuche → „Frontend-Cache zurücksetzen“.

Wichtig: Die Ansicht muss `type: panel` haben.

## Konfiguration

Alles ist freiwillig. Was Du weglässt, wird ausgeblendet.

| Schlüssel | Wofür |
|---|---|
| `name` | Name in der Begrüßung |
| `price` | Strompreis in € pro kWh (Vorgabe 0,30) |
| `people` | `person.…` für „Wer ist zuhause“ |
| `climate` | Räume: `name`, `temperature`, `humidity`, `co2`. Für draußen: `name`, `weather` |
| `door` | `lock` (Öffnen entriegelt **sofort beim Antippen**), `ring` (Liste), `mute_button` |
| `computer` | `switch`, `power` |
| `scenes` | bis zu 4: `name`, `icon`, `script`, `resets_others`, `confirm`, `header_button`, `active_entity` |
| `vacation` | `input_boolean.…` für den Urlaubsmodus |
| `lights` | Räume mit `entities`: `entity`, `name`, `icon`, `power_switch` |
| `covers` | `entity`, `name`, `open_close_only` |
| `energy` | `name`, `icon`, `energy` (kWh, mit Langzeitstatistik), `power` (W) |
| `coffee` | `switch` und optional Bezüge, Temperatur, Dampf, Reinigung, Wassertank, `heat_minutes` |
| `grinder` | `beans` (g), `new_bag`, `dose`, `grind`, `last`, `bag_size`, `low` |
| `invite` | Jemanden zum Kaffee einladen: `name`, `toggle`, `script`, `answer` |

`icon` nimmt Namen aus den Google Material Symbols (z. B. `floor_lamp`).

**Szenen:** Es sind normale Home-Assistant-Skripte. Die Vorschau zeigt, was das Skript an Lichtern, Schaltern und Rollläden per `entity_id` stellt.

**Einladen:** `answer` ist ein `input_select` mit Werten wie `Kommt`, `Kann nicht` oder `Kommt in 15 Min`. Die Nachricht an den Gast baust Du in Deinem Skript.

## Gut zu wissen

- Die Karte schaltet nur, wenn Du tippst oder ziehst.
- Keine externen Server: Schriften sind eingebaut.
- Beta: auf wenigen Geräten getestet. Nutzung auf eigene Verantwortung.
- Lizenz: MIT. Schriften: siehe `SCHRIFTEN-LIZENZEN.txt`.

## Tablet-Ansicht

Links Deine Wohnung als 3D-Plan, rechts die Seiten. Am besten im Querformat.

Die Datei und die Ressource sind dieselben wie oben. Lege ein zweites Dashboard an und füge `beispiel-tablet.yaml` ein. Alle Schlüssel von oben gelten weiter, dazu kommen:

| Schlüssel | Wofür |
|---|---|
| `home` | Dein Grundriss, siehe unten |
| `speaker` | `media_player.…` |
| `dishwasher` | `state`, `progress`, `end_time`, `door`, `salt`, `rinse_aid`, `program`, `energy`, `cost` (ausgelegt auf Home Connect) |
| `washer` | `running` (`binary_sensor`), `power` |
| `screen_toggle` | `input_boolean.…`: aus = Bildschirm zeigt nur die Uhr |
| `hide_sidebar` | `true` blendet die Seitenleiste aus, ein Menüknopf holt sie zurück |
| `kiosk_user` | wie `hide_sidebar`, aber nur für diese Benutzer-ID |
| `default_panel` | URL-Pfad des Tablet-Dashboards. Wird für den `kiosk_user` als Startseite gesetzt, falls noch keine gewählt ist |

### Grundriss zeichnen

Miss Deine Räume grob aus. Maße in **Metern**, Nullpunkt oben links, `x` nach rechts, `y` nach unten. Wände entstehen von selbst an den Raumkanten.

| In `home` | Angaben |
|---|---|
| `rooms` | `name`, `rect: [x, y, Breite, Tiefe]`, optional `label: [x, y]`. Gleicher Name wie in `climate` zeigt die Temperatur |
| `openings` | Durchgänge und Zimmertüren: `room`, `side` (`north`, `east`, `south`, `west`), `from`, `length` |
| `windows` | wie `openings`, optional `cover` (muss auch unter `covers` stehen) |
| `front_door` | wie `openings`. Entriegelt wird nur durch 1 Sekunde Halten auf dem Plan |
| `devices` | `type`, `at: [x, y]`. Typen: `light` (mit `entity` aus `lights`), `coffee`, `dishwasher`, `washer`, `speaker`, `computer`, `air` (mit `entity`) |
| `rotate` | Drehung in Grad |

`from` ist der Abstand in Metern von der linken bzw. oberen Ecke der Raumseite.

**Achtung:** Der Knopf „Öffnen“ in der rechten Spalte entriegelt wie am Handy sofort beim Antippen.

Teile Deinen Grundriss nicht zusammen mit Deiner Adresse: Die Konfiguration verrät, wie Deine Wohnung aussieht.
