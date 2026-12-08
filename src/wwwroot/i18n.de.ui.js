'use strict';
/* German UI texts – part 1: frame, sidebar, overview, file views and the editors in index.html.
   "English ⇒ Deutsch", one per line; {0} {1} … are the variable parts. */
I18N.addText('de', String.raw`
// ── top bar / frame ──
SaveDoctor – 7 Days to Die save editor ⇒ SaveDoctor – Spielstand-Editor für 7 Days to Die
Open save… ⇒ Spielstand öffnen…
Scan all ⇒ Alles prüfen
Zip the whole save folder into the backup area ⇒ Den ganzen Spielstand-Ordner als Zip in den Backup-Bereich packen
Snapshot backup ⇒ Snapshot-Backup
Backups ⇒ Backups
Log ⇒ Protokoll
Only if you really know the game is not writing to this save ⇒ Nur aktivieren, wenn du sicher weißt, dass das Spiel nicht in diesen Spielstand schreibt
allow writes while game runs ⇒ Schreiben erlauben, während das Spiel läuft
🔍 Player name, EOS ID, Steam ID, file… ⇒ 🔍 Spielername, EOS-ID, Steam-ID, Datei…
Problems only ⇒ Nur Probleme
No file matches. ⇒ Keine Datei passt.
{0} more ⇒ {0} weitere
show {0} more ⇒ {0} weitere zeigen
show all ⇒ alle zeigen
show fewer ⇒ weniger zeigen
{0} bad ⇒ {0} defekt
{0} warn ⇒ {0} Warnung(en)
no save open ⇒ kein Spielstand geöffnet
● game/server running ⇒ ● Spiel/Server läuft
● game stopped ⇒ ● Spiel gestoppt
The game/server is running ({0}). Reading is fine, but all write operations are blocked until you stop it – editing live files corrupts saves. ⇒ Das Spiel/der Server läuft ({0}). Lesen ist in Ordnung, aber alle Schreibvorgänge sind gesperrt, bis du es beendest – das Bearbeiten laufender Dateien beschädigt Spielstände.
⚠ Writes are enabled while the game is running. Only do this if you are certain nothing is saving to this folder. ⇒ ⚠ Schreiben ist aktiviert, obwohl das Spiel läuft. Mach das nur, wenn du sicher bist, dass nichts in diesen Ordner speichert.
Allow writes while the game runs? ⇒ Schreiben erlauben, während das Spiel läuft?
Writing to files the running game also writes will corrupt your save. Only enable this if the server is truly idle/stopped and the detection is wrong. ⇒ Das Schreiben in Dateien, die auch das laufende Spiel schreibt, beschädigt deinen Spielstand. Aktiviere das nur, wenn der Server wirklich im Leerlauf/gestoppt ist und die Erkennung falsch liegt.
Allow ⇒ Erlauben
Cancel ⇒ Abbrechen
Close ⇒ Schließen
Open ⇒ Öffnen
Apply ⇒ Anwenden
Discard ⇒ Verwerfen
Delete ⇒ Löschen
Remove ⇒ Entfernen
Restore ⇒ Wiederherstellen
Replace ⇒ Ersetzen
Replace… ⇒ Ersetzen…
Save ⇒ Speichern
Add ⇒ Hinzufügen
+ Add ⇒ + Hinzufügen
Name ⇒ Name
Count ⇒ Anzahl
Total ⇒ Gesamt
Block ⇒ Block
File ⇒ Datei
Position ⇒ Position
Owner ⇒ Besitzer
Error ⇒ Fehler
Warn ⇒ Warnung
Info ⇒ Info
Unsaved changes ⇒ Nicht gespeicherte Änderungen
No changes ⇒ Keine Änderungen
Language / Sprache ⇒ Sprache / Language
Build: exe build time · hash of the embedded web files ⇒ Build: Build-Zeit der exe · Hash der eingebetteten Web-Dateien

// ── sidebar groups ──
World ⇒ Welt
Players ⇒ Spieler
Regions ⇒ Regionen
Game state ⇒ Spielstatus
Explored maps ⇒ Erkundete Karten
Web map tiles ⇒ Webkarten-Kacheln
Backup copies ⇒ Sicherungskopien
Config dumps ⇒ Konfigurations-Dumps
No save open. ⇒ Kein Spielstand geöffnet.
Overview ⇒ Übersicht
🌍 World tools ⇒ 🌍 Welt-Werkzeuge
search · edit ⇒ suchen · bearbeiten

// ── overview ──
save files ⇒ Spielstand-Dateien
damaged ⇒ beschädigt
with warnings ⇒ mit Warnungen
scan progress ⇒ Prüffortschritt
done ⇒ fertig
✓ Everything checked out. ⇒ ✓ Alles in Ordnung.
Every file was parsed with the same rules the game uses for loading; nothing looks damaged. Use the sidebar to inspect or edit any file. ⇒ Jede Datei wurde nach denselben Regeln gelesen, die das Spiel beim Laden verwendet; nichts wirkt beschädigt. Über die Seitenleiste kannst du jede Datei ansehen oder bearbeiten.
Problems found ⇒ Gefundene Probleme
Auto-fix everything that has a safe fix ({0}) ⇒ Alles automatisch reparieren, was eine sichere Reparatur hat ({0})
Restores from the game's own .bak files when they are healthy, otherwise rebuilds. Each file is backed up first. ⇒ Stellt aus den eigenen .bak-Dateien des Spiels wieder her, wenn diese intakt sind, sonst wird neu aufgebaut. Von jeder Datei wird zuerst ein Backup angelegt.
Problem ⇒ Problem
How corruption usually happens ⇒ Wie Beschädigungen meistens entstehen
Closing the console window, killing the server or a power cut while it is saving leaves half-written files: region files with cut-off chunks, player files with missing tails, zero-filled headers. The game keeps one .bak per file – this tool finds which ones are broken, shows what is wrong, and lets you restore, rebuild or hand-edit them. Stop the server with the "saveworld" and "shutdown" console commands to avoid it. ⇒ Wenn man das Konsolenfenster schließt, den Server abwürgt oder der Strom während des Speicherns ausfällt, bleiben halb geschriebene Dateien zurück: Regionsdateien mit abgeschnittenen Chunks, Spielerdateien mit fehlendem Ende, mit Nullen gefüllte Header. Das Spiel behält pro Datei eine .bak – dieses Werkzeug findet heraus, welche kaputt sind, zeigt was falsch ist und lässt dich wiederherstellen, neu aufbauen oder von Hand bearbeiten. Beende den Server mit den Konsolenbefehlen "saveworld" und "shutdown", um das zu vermeiden.
Auto-fix {0} file(s)? ⇒ {0} Datei(en) automatisch reparieren?
For each damaged file the first safe option is applied: restore from a healthy .bak / .ext.bak, otherwise rebuild or truncate to the intact part. The current (damaged) version of every file is copied to the backup area first. ⇒ Für jede beschädigte Datei wird die erste sichere Option angewendet: Wiederherstellung aus einer intakten .bak / .ext.bak, sonst Neuaufbau oder Kürzen auf den intakten Teil. Die aktuelle (beschädigte) Version jeder Datei wird zuerst in den Backup-Bereich kopiert.
Copy intact versions of the damaged chunks from: ⇒ Intakte Versionen der beschädigten Chunks kopieren aus:
map size: small ⇒ Kartengröße: klein
map size: medium ⇒ Kartengröße: mittel
map size: large ⇒ Kartengröße: groß
map size: extra large ⇒ Kartengröße: extra groß
open ⇒ öffnen
Fix them ⇒ Reparieren
{0}: no automatic fix ⇒ {0}: keine automatische Reparatur
{0}: FAILED – {1} ⇒ {0}: FEHLGESCHLAGEN – {1}
Open a save ⇒ Spielstand öffnen
Pick one of the saves found in %APPDATA%\7DaysToDie\Saves or paste a folder path (the folder that contains main.ttw). ⇒ Wähle einen der in %APPDATA%\7DaysToDie\Saves gefundenen Spielstände oder füge einen Ordnerpfad ein (der Ordner, der main.ttw enthält).
Game ⇒ Spiel
Last saved ⇒ Zuletzt gespeichert

// ── file view ──
Discard unsaved changes? ⇒ Nicht gespeicherte Änderungen verwerfen?
You have unsaved edits in {0}. ⇒ Du hast nicht gespeicherte Änderungen in {0}.
Switching tabs keeps edits only after saving. ⇒ Beim Wechseln des Tabs bleiben Änderungen nur nach dem Speichern erhalten.
The small .meta file next to the player (name, level, distance) that the game rewrites on every save ⇒ Die kleine .meta-Datei neben dem Spieler (Name, Level, Entfernung), die das Spiel bei jedem Speichern neu schreibt
info file ⇒ Info-Datei
← player file ⇒ ← Spielerdatei
Check & repair ⇒ Prüfen & reparieren
Check & repair ({0}) ⇒ Prüfen & reparieren ({0})
Region view ⇒ Regionsansicht
Editor ⇒ Editor
Preview ⇒ Vorschau
Drawn signs ⇒ Gemalte Schilder
Hex ⇒ Hex
✓ No problems found. ⇒ ✓ Keine Probleme gefunden.
This file parses exactly like the game would read it. ⇒ Diese Datei lässt sich genau so lesen, wie das Spiel sie lesen würde.
at offset 0x{0} · ⇒ an Offset 0x{0} ·
show in hex ⇒ im Hex-Editor zeigen
Repair options ⇒ Reparaturoptionen
Names not defined by current configs ⇒ Namen, die in den aktuellen Konfigurationen nicht definiert sind
Most common decoration blocks ⇒ Häufigste Dekorationsblöcke
{0}\n\nThe current file is copied to the backup area first, so this can be undone from the "Backups" dialog. ⇒ {0}\n\nDie aktuelle Datei wird zuerst in den Backup-Bereich kopiert, sodass sich das im Dialog "Backups" rückgängig machen lässt.

// ── hex ──
offset (0x… or decimal) ⇒ Offset (0x… oder dezimal)
find: hex "50 4B 03" or text ⇒ suchen: Hex "50 4B 03" oder Text
Apply changes ⇒ Änderungen anwenden
bytes {0}–{1} of {2} ⇒ Bytes {0}–{1} von {2}
bytes {0}–{1} of {2} · {3} pending edit(s) ⇒ Bytes {0}–{1} von {2} · {3} ausstehende Änderung(en)
Write {0} byte(s)? ⇒ {0} Byte(s) schreiben?
Raw byte edits can easily break a file. The current file is backed up first. ⇒ Rohe Byte-Änderungen können eine Datei leicht zerstören. Die aktuelle Datei wird zuerst gesichert.
Write ⇒ Schreiben
Written. Backup: {0} ⇒ Geschrieben. Backup: {0}
◀ prev ⇒ ◀ zurück
next ▶ ⇒ weiter ▶
Go ⇒ Los
Find next ⇒ Nächstes suchen
Not found ⇒ Nicht gefunden
Click a byte to change it. Edits are only written when you press "Apply changes". ⇒ Klicke auf ein Byte, um es zu ändern. Änderungen werden erst geschrieben, wenn du "Änderungen anwenden" drückst.

// ── file tab ──
⬇ Download this file ⇒ ⬇ Diese Datei herunterladen
⬆ Replace with a file… ⇒ ⬆ Durch eine Datei ersetzen…
Replace {0}? ⇒ {0} ersetzen?
Replace the file with "{0}" ({1})? The current file is backed up first. ⇒ Die Datei durch "{0}" ({1}) ersetzen? Die aktuelle Datei wird zuerst gesichert.
Replaced. ⇒ Ersetzt.
Show in Explorer ⇒ Im Explorer zeigen
Delete file ⇒ Datei löschen
Delete {0}? ⇒ {0} löschen?
The file is moved to the backup area (not permanently deleted). ⇒ Die Datei wird in den Backup-Bereich verschoben (nicht endgültig gelöscht).
Deleted (backup kept). ⇒ Gelöscht (Backup bleibt erhalten).
Main file and its backup copies ⇒ Hauptdatei und ihre Sicherungskopien
This file cannot be opened in the structured editor: {0} ⇒ Diese Datei kann nicht im strukturierten Editor geöffnet werden: {0}
No structured editor for this kind – use Hex. ⇒ Kein strukturierter Editor für diesen Typ – nutze Hex.
Save changes ⇒ Änderungen speichern
· the previous version is backed up automatically ⇒ · die vorherige Version wird automatisch gesichert
Saved {0}. Backup: {1} ⇒ {0} gespeichert. Backup: {1}
Saved. Backup: {0} ⇒ Gespeichert. Backup: {0}
save even if not well-formed ⇒ auch speichern, wenn nicht wohlgeformt
filter… ⇒ Filter…
Id ⇒ ID
{0} entries ⇒ {0} Einträge
+ Add entry ⇒ + Eintrag hinzufügen
Maps numeric ids stored in chunks / player files to block or item names. Changing an id or a name changes what existing saved data refers to – only touch it to repair duplicates or empty names. ⇒ Ordnet die in Chunks / Spielerdateien gespeicherten numerischen IDs den Block- oder Item-Namen zu. Wer eine ID oder einen Namen ändert, ändert, worauf sich vorhandene gespeicherte Daten beziehen – fasse sie nur an, um Duplikate oder leere Namen zu reparieren.

// ── world / misc editors ──
Day {0}, {1} ⇒ Tag {0}, {1}
Time ⇒ Zeit
World time (ticks) ⇒ Weltzeit (Ticks)
Shows as ⇒ Wird angezeigt als
Tick counter ⇒ Tick-Zähler
24000 ticks = 1 in-game day (1000 ticks per hour). ⇒ 24000 Ticks = 1 Spieltag (1000 Ticks pro Stunde).
Game version text ⇒ Spielversion (Text)
Seed ⇒ Seed
Water level ⇒ Wasserspiegel
Active game mode ⇒ Aktiver Spielmodus
Chunk provider id ⇒ Chunk-Provider-ID
Next entity id ⇒ Nächste Entity-ID
Save data limit ⇒ Speicherdaten-Limit
GUID ⇒ GUID
Version info ⇒ Versionsinfo
Release type ⇒ Release-Typ
Major ⇒ Major
Minor ⇒ Minor
Build ⇒ Build
Stored sub-states (kept unchanged) ⇒ Gespeicherte Unterzustände (bleiben unverändert)
dynamic spawner {0} bytes · AI director {1} bytes · sleeper volumes {2} bytes · trigger volumes {3} bytes · wall volumes {4} bytes · weather {5} bytes ⇒ Dynamic Spawner {0} Bytes · KI-Director {1} Bytes · Schläfer-Volumen {2} Bytes · Trigger-Volumen {3} Bytes · Wand-Volumen {4} Bytes · Wetter {5} Bytes
Powered blocks ⇒ Strombetriebene Blöcke
Storage blocks ⇒ Lagerblöcke
Powered blocks ({0}) ⇒ Strombetriebene Blöcke ({0})
Storage blocks ({0}) ⇒ Lagerblöcke ({0})
Turret entity ids ({0}) ⇒ Geschütz-Entity-IDs ({0})
Generated (active) ⇒ Generiert (aktiv)
Generated (inactive) ⇒ Generiert (inaktiv)
Dynamic ⇒ Dynamisch

// ── decoration.7dt ──
Save or discard your pending edits first. ⇒ Speichere oder verwirf zuerst deine ausstehenden Änderungen.
This rewrites decoration.7dt (a backup of the current file is stored first). ⇒ Dies schreibt decoration.7dt neu (ein Backup der aktuellen Datei wird zuvor angelegt).
{0} decorations ⇒ {0} Dekorationen
The number is the amount of records. Every record is one trees / rock / plant that the world generator placed (or that was later chopped or added dynamically). Each stores: a position (x, y, z), the exact height (realYPos), a block value – block type id plus rotation, three meta values, "child" and "decal" bits – and a state (generated-active = standing, generated-inactive = harvested/removed, dynamic = added at runtime). Everything is editable below; player-built blocks are not stored here. ⇒ Die Zahl ist die Anzahl der Datensätze. Jeder Datensatz ist ein Baum / Fels / eine Pflanze, die der Weltgenerator platziert hat (oder die später gefällt bzw. dynamisch hinzugefügt wurde). Gespeichert werden: eine Position (x, y, z), die genaue Höhe (realYPos), ein Blockwert – Blocktyp-ID plus Rotation, drei Meta-Werte, "Child"- und "Decal"-Bits – und ein Zustand (generiert-aktiv = steht, generiert-inaktiv = geerntet/entfernt, dynamisch = zur Laufzeit hinzugefügt). Alles ist unten bearbeitbar; vom Spieler gebaute Blöcke werden hier nicht gespeichert.
Active ⇒ Aktiv
Inactive ⇒ Inaktiv
Show ⇒ Zeigen
Delete all {0} ⇒ Alle {0} löschen
Delete all "{0}" decorations? ⇒ Alle "{0}"-Dekorationen löschen?
Delete all ⇒ Alle löschen
Replace every "{0}" with which block (exact name)? ⇒ Jeden "{0}" durch welchen Block ersetzen (genauer Name)?
Unknown block name ⇒ Unbekannter Blockname
Replace all "{0}" with "{1}"? ⇒ Alle "{0}" durch "{1}" ersetzen?
New state for all "{0}": 0 = generated active, 1 = generated inactive, 2 = dynamic ⇒ Neuer Zustand für alle "{0}": 0 = generiert aktiv, 1 = generiert inaktiv, 2 = dynamisch
Set the state of all "{0}" decorations? ⇒ Den Zustand aller "{0}"-Dekorationen setzen?
Set state… ⇒ Zustand setzen…
show fewer ⇒ weniger zeigen
show all {0} block types ⇒ alle {0} Blocktypen zeigen
By block type ⇒ Nach Blocktyp
block name or id… ⇒ Blockname oder ID…
any state ⇒ beliebiger Zustand
{0} rows ⇒ {0} Zeilen
Records ⇒ Datensätze
{0} match · showing {1} ⇒ {0} Treffer · angezeigt: {1}
Real Y ⇒ Echtes Y
Rot ⇒ Rot.
Child ⇒ Child
Decal ⇒ Decal
State ⇒ Zustand
Raw ⇒ Roh
· backup is created automatically ⇒ · ein Backup wird automatisch angelegt
{0} edited, {1} marked for deletion (not saved yet) ⇒ {0} bearbeitet, {1} zum Löschen markiert (noch nicht gespeichert)
POI multi-block ⇒ POI-Multiblock
Oversized ⇒ Übergroß
The multi-block tracker remembers blocks that are bigger than one cell or span several chunks (POI parts, oversized blocks, terrain-aligned blocks). Each record: position, block value (type + rotation + meta bits) and which kinds of tracking apply. The game rebuilds this file when chunks load, so editing is rarely needed – deleting stale records is the common fix. ⇒ Der Multiblock-Tracker merkt sich Blöcke, die größer als eine Zelle sind oder mehrere Chunks überspannen (POI-Teile, übergroße Blöcke, am Gelände ausgerichtete Blöcke). Jeder Datensatz: Position, Blockwert (Typ + Rotation + Meta-Bits) und welche Arten der Verfolgung gelten. Das Spiel baut diese Datei beim Laden der Chunks neu auf, daher ist Bearbeiten selten nötig – das Löschen veralteter Datensätze ist die übliche Lösung.
+ Add record ⇒ + Datensatz hinzufügen

// ── power ──
Generic ⇒ Allgemein
Consumer ⇒ Verbraucher
Toggle consumer ⇒ Schaltbarer Verbraucher
Trigger / switch ⇒ Auslöser / Schalter
Timer relay ⇒ Zeitrelais
Generator ⇒ Generator
Solar panel ⇒ Solarpanel
Battery bank ⇒ Batteriebank
Ranged trap ⇒ Fernkampf-Falle
Wire relay ⇒ Kabel-Relais
Trip-wire relay ⇒ Stolperdraht-Relais
Pressure plate ⇒ Druckplatte
Switch ⇒ Schalter
Motion sensor ⇒ Bewegungsmelder
Trip wire ⇒ Stolperdraht
power nodes ⇒ Strom-Knoten
circuits (roots) ⇒ Stromkreise (Wurzeln)
type {0} ⇒ Typ {0}
This save has no wired power blocks yet. ⇒ Dieser Spielstand hat noch keine verkabelten Strom-Blöcke.
Switch all sources on ⇒ Alle Quellen einschalten
Switch all sources off ⇒ Alle Quellen ausschalten
Turn all toggles on ⇒ Alle Schalter einschalten
○ off ⇒ ○ aus
{0} wired ⇒ {0} verkabelt
· {0} wired ⇒ · {0} verkabelt
Stored power ⇒ Gespeicherter Strom
Fuel ⇒ Treibstoff
Sun light ⇒ Sonnenlicht
Item slots ⇒ Item-Slots
Switched on ⇒ Eingeschaltet
Kind ⇒ Art
Triggered ⇒ Ausgelöst
Delay type ⇒ Verzögerungsart
Duration type ⇒ Dauerart
Target flags ⇒ Ziel-Flags
Start ⇒ Start
End ⇒ Ende
Locked ⇒ Gesperrt
with wired children ⇒ mit verkabelten Kindern
keep children ⇒ Kinder behalten

// ── vehicles & drones ──
No vehicles are stored in this file. (Vehicles/drones that are currently loaded in the world are saved inside the world chunks instead.) ⇒ In dieser Datei sind keine Fahrzeuge gespeichert. (Fahrzeuge/Drohnen, die gerade in der Welt geladen sind, werden stattdessen in den Welt-Chunks gespeichert.)
No drones are stored in this file. (Vehicles/drones that are currently loaded in the world are saved inside the world chunks instead.) ⇒ In dieser Datei sind keine Drohnen gespeichert. (Fahrzeuge/Drohnen, die gerade in der Welt geladen sind, werden stattdessen in den Welt-Chunks gespeichert.)
Vehicles and drones that are not currently loaded in the world. Position changes take effect the next time the entity is loaded; deleting removes it permanently. ⇒ Fahrzeuge und Drohnen, die gerade nicht in der Welt geladen sind. Positionsänderungen wirken beim nächsten Laden der Entity; Löschen entfernt sie dauerhaft.
entity #{0} ⇒ Entity #{0}
It is removed from the file when you save. ⇒ Sie wird beim Speichern aus der Datei entfernt.
Rotation Y ⇒ Rotation Y
On ground ⇒ Am Boden
Entity id ⇒ Entity-ID
Health ⇒ Gesundheit
Max health ⇒ Max. Gesundheit
Repair fully ⇒ Vollständig reparieren
Owner (user id) ⇒ Besitzer (User-ID)
Platform ⇒ Plattform
Interaction locked ⇒ Interaktion gesperrt
Headlight ⇒ Scheinwerfer
Password hash ⇒ Passwort-Hash
Unlock ⇒ Entsperren
Clear lock & password ⇒ Sperre & Passwort löschen
Vehicle item: {0} ⇒ Fahrzeug-Item: {0}
Item wear ⇒ Item-Abnutzung
Mods ⇒ Mods
Storage ({0} slots) ⇒ Lager ({0} Slots)
Allowed users: {0} ⇒ Erlaubte Nutzer: {0}
Drone item ⇒ Drohnen-Item
Order state ⇒ Befehlszustand
Drone health ⇒ Drohnen-Gesundheit
Order ⇒ Befehl
Follow ⇒ Folgen
Stay (sentry) ⇒ Bleiben (Wache)
Sentry X ⇒ Wache X
Quiet mode ⇒ Leise-Modus
Flashlight ⇒ Taschenlampe
Heals allies ⇒ Heilt Verbündete
Cargo storage ({0} slots, {1} used) ⇒ Frachtlager ({0} Slots, {1} belegt)
This drone has no cargo storage data. ⇒ Diese Drohne hat keine Frachtlager-Daten.
Sync block not decoded ⇒ Sync-Block nicht dekodiert
Sync block not decoded – preserved unchanged ({0} bytes). ⇒ Sync-Block nicht dekodiert – bleibt unverändert erhalten ({0} Bytes).
Detail data could not be decoded ({0}) – it is preserved unchanged. ⇒ Detaildaten konnten nicht dekodiert werden ({0}) – sie bleiben unverändert erhalten.
All raw fields ⇒ Alle Rohfelder

// ── player editor ──
General ⇒ Allgemein
Inventory ⇒ Inventar
Skills ⇒ Fertigkeiten
Quests & challenges ⇒ Quests & Herausforderungen
Waypoints & spawn ⇒ Wegpunkte & Spawn
Advanced (all fields) ⇒ Erweitert (alle Felder)
Identity ⇒ Identität
Class ⇒ Klasse
Dead ⇒ Tot
Position (applied when the player next logs in) ⇒ Position (wird beim nächsten Login des Spielers übernommen)
Y (height) ⇒ Y (Höhe)
Vitals ⇒ Vitalwerte
Current ⇒ Aktuell
Max ⇒ Max
Original max ⇒ Ursprüngliches Max
Max modifier ⇒ Max-Modifikator
Stamina ⇒ Ausdauer
Water ⇒ Wasser
Food ⇒ Nahrung
Fill everything to max ⇒ Alles auf Maximum füllen
Statistics ⇒ Statistik
Zombie kills ⇒ Zombie-Kills
Player kills ⇒ Spieler-Kills
Deaths ⇒ Tode
Score ⇒ Punkte
Distance walked ⇒ Gelaufene Strecke
Longest life ⇒ Längstes Leben
Current life ⇒ Aktuelles Leben
Total time played ⇒ Gesamte Spielzeit
Items crafted ⇒ Hergestellte Items
empty – type to search items… ⇒ leer – tippen, um Items zu suchen…
Item ⇒ Item
Quality ⇒ Qualität
Wear ⇒ Abnutzung
(block) ⇒ (Block)
Empty this slot ⇒ Diesen Slot leeren
Head ⇒ Kopf
Chest ⇒ Brust
Hands ⇒ Hände
Legs ⇒ Beine
Feet ⇒ Füße
Neck ⇒ Hals
Ring ⇒ Ring
Backpack ⇒ Rucksack
Outfit ⇒ Outfit
Slot 10 ⇒ Slot 10
Slot 11 ⇒ Slot 11
Slot 12 ⇒ Slot 12
Slot 13 ⇒ Slot 13
{0} ×{1} · quality {2} ⇒ {0} ×{1} · Qualität {2}
Item icons not found – game's Data\ItemIcons folder: ⇒ Item-Symbole nicht gefunden – Ordner Data\ItemIcons des Spiels:
Use ⇒ Verwenden
Grid ⇒ Raster
List ⇒ Liste
Export the inventory as a kit file for mods / spawn loadouts (items with quality, mods, ammo, wear) ⇒ Das Inventar als Kit-Datei für Mods / Spawn-Ausrüstungen exportieren (Items mit Qualität, Mods, Munition, Abnutzung)
Toolbelt ⇒ Werkzeugleiste
Equipment ⇒ Ausrüstung
⬇ Export kit… ⇒ ⬇ Kit exportieren…
Wear = how worn out the item is (0 = like new). Quality is the tier (1–6). ⇒ Abnutzung = wie abgenutzt das Item ist (0 = wie neu). Qualität ist die Stufe (1–6).
Toolbelt ({0} slots) – selected slot {1} ⇒ Werkzeugleiste ({0} Slots) – gewählter Slot {1}
Backpack ({0} slots) ⇒ Rucksack ({0} Slots)
Click a slot to edit it, drag one slot onto another to swap. Border colour = quality tier. ⇒ Klicke auf einen Slot, um ihn zu bearbeiten; ziehe einen Slot auf einen anderen, um sie zu tauschen. Rahmenfarbe = Qualitätsstufe.
Toolbelt – selected slot {0} ⇒ Werkzeugleiste – gewählter Slot {0}
No slot selected. ⇒ Kein Slot gewählt.
Toolbelt slot {0} ⇒ Werkzeugleisten-Slot {0}
Backpack slot {0} ⇒ Rucksack-Slot {0}
Equipment slot {0} ⇒ Ausrüstungs-Slot {0}
Empty – add an item: ⇒ Leer – Item hinzufügen:
Mods: {0} ⇒ Mods: {0}
Empty slot ⇒ Leerer Slot
Item being dragged (picked up with the mouse) ⇒ Item wird gezogen (mit der Maus aufgenommen)
The player had this stack on the mouse pointer, mid-drag in the inventory window, when the game saved or exited. It is in none of the slots above; the game puts it back when the inventory is opened. Empty it to discard the stack. ⇒ Der Spieler hatte diesen Stapel am Mauszeiger, mitten im Ziehen im Inventarfenster, als das Spiel speicherte oder beendet wurde. Er liegt in keinem der obigen Slots; das Spiel legt ihn zurück, wenn das Inventar geöffnet wird. Leere ihn, um den Stapel zu verwerfen.
The progression data could not be decoded; it is preserved unchanged. ⇒ Die Fortschrittsdaten konnten nicht dekodiert werden; sie bleiben unverändert erhalten.
Player level ⇒ Spielerlevel
XP to next level ⇒ XP bis zum nächsten Level
Unspent skill points ⇒ Unverbrauchte Fertigkeitspunkte
XP deficit ⇒ XP-Defizit
filter skills… ⇒ Fertigkeiten filtern…
Skill / perk / book id ⇒ Fertigkeit / Perk / Buch-ID
Level ⇒ Level
Cost for next ⇒ Kosten für nächste
Not started ⇒ Nicht begonnen
In progress ⇒ In Arbeit
Ready to hand in ⇒ Bereit zur Abgabe
Completed ⇒ Abgeschlossen
Failed ⇒ Fehlgeschlagen
Quests ({0}) ⇒ Quests ({0})
Quest id ⇒ Quest-ID
Bytes ⇒ Bytes
No active quests. ⇒ Keine aktiven Quests.
Redeemed ⇒ Eingelöst
Challenges ({0}) ⇒ Herausforderungen ({0})
Challenge ⇒ Herausforderung
Objectives (progress) ⇒ Ziele (Fortschritt)
Mark all challenges redeemed? ⇒ Alle Herausforderungen als eingelöst markieren?
This sets every challenge to the "Redeemed" state (rewards are not granted). ⇒ Das setzt jede Herausforderung auf den Zustand "Eingelöst" (Belohnungen werden nicht gewährt).
Mark all redeemed ⇒ Alle als eingelöst markieren
Waypoints ({0}) ⇒ Wegpunkte ({0})
Icon ⇒ Symbol
Spawn / respawn ⇒ Spawn / Respawn
Last spawn X ⇒ Letzter Spawn X
Heading ⇒ Blickrichtung
Map marker X ⇒ Kartenmarkierung X
Marker hidden ⇒ Markierung ausgeblendet
Unlocked recipes ({0}) · already crafted ({1}) ⇒ Freigeschaltete Rezepte ({0}) · bereits hergestellt ({1})
Owned entities ({0}) ⇒ Besitzte Entities ({0})
Forget ⇒ Vergessen
Every decoded field of the file. Byte blobs (base64) are shown read-only. Edit with care – values are range-checked only by the game on load. ⇒ Jedes dekodierte Feld der Datei. Byte-Blöcke (Base64) werden schreibgeschützt angezeigt. Mit Vorsicht bearbeiten – Werte werden erst vom Spiel beim Laden auf Wertebereiche geprüft.
{0} values ⇒ {0} Werte
({0} bytes, kept unchanged) ⇒ ({0} Bytes, bleiben unverändert)

// ── region view ──
Vehicles ⇒ Fahrzeuge
Drones ⇒ Drohnen
Waypoints ⇒ Wegpunkte
Map markers ⇒ Kartenmarkierungen
Power blocks ⇒ Strom-Blöcke
Land claims ⇒ Landclaims
Bedrolls ⇒ Schlafsäcke
Dropped backpacks ⇒ Fallengelassene Rucksäcke
Vending machines ⇒ Verkaufsautomaten
Containers / workstations ⇒ Behälter / Werkbänke
Zombies ⇒ Zombies
Animals ⇒ Tiere
Dropped items ⇒ Fallengelassene Items
Other entities ⇒ Andere Entities
block x {0}, z {1} – click to pick it ⇒ Block x {0}, z {1} – klicken zum Auswählen
no chunk stored here ⇒ hier ist kein Chunk gespeichert
loading… ⇒ lädt…
This chunk is damaged. ⇒ Dieser Chunk ist beschädigt.
No chunk is stored here. ⇒ Hier ist kein Chunk gespeichert.
🧊 3D view ⇒ 🧊 3D-Ansicht
Chunk ({0}, {1}) – empty ⇒ Chunk ({0}, {1}) – leer
No chunk is stored here (never generated / explored). ⇒ Hier ist kein Chunk gespeichert (nie generiert / erkundet).
⬆ Import chunk file… ⇒ ⬆ Chunk-Datei importieren…
🧊 3D view here ⇒ 🧊 3D-Ansicht hier
Empty slot {0} – no chunk stored here. ⇒ Leerer Slot {0} – hier ist kein Chunk gespeichert.
Empty slot {0} – no chunk stored here. You can import a chunk file into it. ⇒ Leerer Slot {0} – hier ist kein Chunk gespeichert. Du kannst eine Chunk-Datei hineinimportieren.
Chunk ({0}, {1}) ⇒ Chunk ({0}, {1})
✗ damaged: {0} ⇒ ✗ beschädigt: {0}
✓ intact ⇒ ✓ intakt
⬇ Export ⇒ ⬇ Exportieren
⬆ Replace from file… ⇒ ⬆ Aus Datei ersetzen…
Remove chunk ⇒ Chunk entfernen
🧊 3D view of this chunk… ⇒ 🧊 3D-Ansicht dieses Chunks…
Show blocks in this chunk ⇒ Blöcke in diesem Chunk zeigen
new block name (e.g. air) ⇒ neuer Blockname (z. B. air)
whole region ⇒ ganze Region
only this chunk ⇒ nur dieser Chunk
Replace "{0}" (id {1}) ⇒ "{0}" (ID {1}) ersetzen
Every block of this type is rewritten inside the chunk data. Use it to clean up blocks of a removed mod (replace with air) – every chunk is re-validated before it is written. ⇒ Jeder Block dieses Typs wird in den Chunk-Daten umgeschrieben. Nutze das, um Blöcke einer entfernten Mod aufzuräumen (durch Luft ersetzen) – jeder Chunk wird vor dem Schreiben erneut validiert.
Unknown block name – pick one from the list. ⇒ Unbekannter Blockname – wähle einen aus der Liste.
Remove {0} chunk(s)? ⇒ {0} Chunk(s) entfernen?
The game re-generates natural terrain for removed chunks. Anything built there is gone. The region file is backed up first. ⇒ Das Spiel generiert für entfernte Chunks natürliches Gelände neu. Alles, was dort gebaut wurde, ist weg. Die Regionsdatei wird zuerst gesichert.
· blocks ⇒ · Blöcke
extra large ⇒ extra groß
map size: ⇒ Kartengröße:
region ({0}, {1}) · world x {2}…{3}, z {4}…{5} · {6} chunks · {7} damaged · north is up · mouse wheel = zoom, drag = pan, zoom in to pick single blocks ⇒ Region ({0}, {1}) · Welt x {2}…{3}, z {4}…{5} · {6} Chunks · {7} beschädigt · Norden ist oben · Mausrad = Zoom, Ziehen = Verschieben, hineinzoomen, um einzelne Blöcke zu wählen
Zoom out ⇒ Verkleinern
Zoom in ⇒ Vergrößern
Show the whole region ⇒ Die ganze Region zeigen
Zoom until single blocks can be picked, around the selected chunk / block ⇒ Zoomen, bis einzelne Blöcke gewählt werden können, um den gewählten Chunk / Block
pick blocks ⇒ Blöcke wählen
Remove all damaged ⇒ Alle beschädigten entfernen
No intact chunk to show. ⇒ Kein intakter Chunk zum Anzeigen.
Blocks in the whole region ⇒ Blöcke in der ganzen Region
Counts of every block type. Unknown "block#…" ids come from removed mods. ⇒ Anzahl jedes Blocktyps. Unbekannte "block#…"-IDs stammen von entfernten Mods.
Block statistics… ⇒ Block-Statistik…
terrain picture ⇒ Geländebild
damage overlay ⇒ Schadens-Overlay
chunk grid ⇒ Chunk-Raster
dim unexplored for ⇒ Unerkundetes abdunkeln für
Elsewhere: ⇒ Anderswo:
{0} {1} is in region ({2}, {3}) ⇒ {0} {1} befindet sich in Region ({2}, {3})
Markers: {0} ⇒ Markierungen: {0}
loading backups… ⇒ lädt Backups…
Recover chunks ⇒ Chunks wiederherstellen
Copy intact versions of the damaged chunks from:\n ⇒ Intakte Versionen der beschädigten Chunks kopieren aus:\n
Recover ⇒ Wiederherstellen
(game backup) ⇒ (Spiel-Backup)
no backup copies of this region exist ⇒ es gibt keine Sicherungskopien dieser Region

// ── backups / log dialogs ──
Every write made by SaveDoctor first stores the previous file here. "Snapshot backup" stores the whole save as a zip. ⇒ Jeder Schreibvorgang von SaveDoctor legt zuerst die vorherige Datei hier ab. "Snapshot-Backup" speichert den ganzen Spielstand als Zip.
Nothing yet. ⇒ Noch nichts.
{0} file(s) ⇒ {0} Datei(en)
Restore {0} ⇒ {0} wiederherstellen
Overwrite the live file with this version (the live file is backed up first). ⇒ Die aktive Datei mit dieser Version überschreiben (die aktive Datei wird zuerst gesichert).
Restored {0} ⇒ {0} wiederhergestellt
Restore this file ⇒ Diese Datei wiederherstellen
Restore a file… ⇒ Eine Datei wiederherstellen…
Open folder ⇒ Ordner öffnen
Actions this session ⇒ Aktionen in dieser Sitzung
Nothing has been changed yet. ⇒ Es wurde noch nichts geändert.
Creating snapshot… ⇒ Snapshot wird erstellt…
Snapshot of {0} files ({1}) saved to\n{2} ⇒ Snapshot von {0} Dateien ({1}) gespeichert unter\n{2}
`);
