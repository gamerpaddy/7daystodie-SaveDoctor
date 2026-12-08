'use strict';
/* German UI texts – part 4: diagnostics, summaries and repair options that the server sends.
   They are matched as patterns against the finished message, so the variable parts show up as {0} {1} … */
I18N.addText('de', String.raw`
// ── file titles ──
Game options (sandbox settings) ⇒ Spieloptionen (Sandbox-Einstellungen)
Player data ⇒ Spielerdaten
World region (terrain & player builds) ⇒ Weltregion (Gelände & Spielerbauten)
Drawn signs of a player ⇒ Gemalte Schilder eines Spielers
Name ↔ ID mapping ⇒ Name ↔ ID-Zuordnung
Game state (.dat) ⇒ Spielstatus (.dat)
World decorations (trees, rocks…) ⇒ Weltdekorationen (Bäume, Felsen…)
Multi-block tracker ⇒ Multiblock-Tracker
Explored map region ⇒ Erkundete Kartenregion
XML file ⇒ XML-Datei
JSON file ⇒ JSON-Datei
Map tile image (PNG) ⇒ Kartenkachel-Bild (PNG)
Unknown / binary file ⇒ Unbekannte / Binärdatei
World header (time, seed, game mode…) ⇒ Welt-Header (Zeit, Seed, Spielmodus…)
Config dump (informational copy of game XML) ⇒ Konfigurations-Dump (Info-Kopie der Spiel-XML)
Persistent players (land claims, allies, names) ⇒ Persistente Spieler (Landclaims, Verbündete, Namen)
Unreadable ⇒ Nicht lesbar
Powered & storage blocks ⇒ Strombetriebene & Lagerblöcke

// ── summaries ──
{0} options ⇒ {0} Optionen
{0} · id {1} · pos {2},{3},{4} · {5} zombie kills · {6} deaths ⇒ {0} · ID {1} · Pos {2},{3},{4} · {5} Zombie-Kills · {6} Tode
(unnamed) ⇒ (unbenannt)
{0} chunks · {1} damaged · {2} ⇒ {0} Chunks · {1} beschädigt · {2}
{0} drawn sign(s) ⇒ {0} gemalte(s) Schild(er)
{0} drawn sign(s), {1} damaged ⇒ {0} gemalte(s) Schild(er), {1} beschädigt
{0} entries ⇒ {0} Einträge
{0} powered blocks, {1} storage blocks ⇒ {0} strombetriebene Blöcke, {1} Lagerblöcke
version {0}, {1} power nodes in {2} circuits ⇒ Version {0}, {1} Strom-Knoten in {2} Stromkreisen
{0} stored drones ⇒ {0} gespeicherte Drohnen
{0} stored vehicles ⇒ {0} gespeicherte Fahrzeuge
{0} turrets ⇒ {0} Geschütze
{0} decorations ⇒ {0} Dekorationen
{0} tracked blocks ⇒ {0} verfolgte Blöcke
{0} of 1024 chunks explored ⇒ {0} von 1024 Chunks erkundet
<{0}> well-formed ⇒ <{0}> wohlgeformt
valid JSON ⇒ gültiges JSON
<{0}> well-formed, {1} players ⇒ <{0}> wohlgeformt, {1} Spieler
Block limit tracker ⇒ Blocklimit-Tracker
Turrets ⇒ Geschütze
{0}×{1} px ⇒ {0}×{1} px
No structured editor – use the hex view. ⇒ Kein strukturierter Editor – nutze die Hex-Ansicht.
{0} · day {1} {2} · seed {3} · next entity id {4} ⇒ {0} · Tag {1} {2} · Seed {3} · nächste Entity-ID {4}

// ── common problems ──
Cannot read file: {0} ⇒ Datei kann nicht gelesen werden: {0}
Analyzer failed: {0} ⇒ Analyse fehlgeschlagen: {0}
This file is unusable: {0}. ⇒ Diese Datei ist unbrauchbar: {0}.
This file is unusable: {0}. The game would fall back to main.ttw.bak and main.ttw.ext.bak. ⇒ Diese Datei ist unbrauchbar: {0}. Das Spiel würde auf main.ttw.bak und main.ttw.ext.bak zurückgreifen.
This player file is unusable: {0}. ⇒ Diese Spielerdatei ist unbrauchbar: {0}.
This region file is unusable: {0}. ⇒ Diese Regionsdatei ist unbrauchbar: {0}.
File looks wiped: {0}. ⇒ Datei wirkt gelöscht/geleert: {0}.
File is empty (0 bytes). ⇒ Die Datei ist leer (0 Bytes).
Backup looks healthy. The current file is backed up first. ⇒ Das Backup sieht intakt aus. Die aktuelle Datei wird zuerst gesichert.
Backup also damaged. The current file is backed up first. ⇒ Das Backup ist ebenfalls beschädigt. Die aktuelle Datei wird zuerst gesichert.
File is truncated (ended unexpectedly). ⇒ Die Datei ist abgeschnitten (endet unerwartet).
The file ends too early – it was cut off while being written. ⇒ Die Datei endet zu früh – sie wurde beim Schreiben abgeschnitten.
The player file ends too early – it was cut off while being written. ⇒ Die Spielerdatei endet zu früh – sie wurde beim Schreiben abgeschnitten.
Player data is damaged or unreadable: {0} ⇒ Spielerdaten sind beschädigt oder unlesbar: {0}
Player data cannot be read: {0} ⇒ Spielerdaten können nicht gelesen werden: {0}
Cannot parse: {0} ⇒ Kann nicht gelesen werden: {0}
Not well-formed XML: {0} ⇒ Kein wohlgeformtes XML: {0}
Invalid JSON: {0} ⇒ Ungültiges JSON: {0}
Root element should be <persistentplayerdata>. ⇒ Das Wurzelelement sollte <persistentplayerdata> sein.
A <player> element is missing platform/userid – the game refuses to load the list. ⇒ Einem <player>-Element fehlt platform/userid – das Spiel weigert sich, die Liste zu laden.
{0} unexpected bytes after the end of the player data. ⇒ {0} unerwartete Bytes nach dem Ende der Spielerdaten.
{0} unexpected bytes after the last entry. ⇒ {0} unerwartete Bytes nach dem letzten Eintrag.
{0} unexpected bytes after the last node. ⇒ {0} unerwartete Bytes nach dem letzten Knoten.
{0} unexpected bytes after header. ⇒ {0} unerwartete Bytes nach dem Header.
{0} unexpected bytes after last entity. ⇒ {0} unerwartete Bytes nach der letzten Entity.
{0} unexpected bytes at end. ⇒ {0} unerwartete Bytes am Ende.
{0} unexpected bytes after the GUID. ⇒ {0} unerwartete Bytes nach der GUID.
{0} extra bytes after the last record. ⇒ {0} zusätzliche Bytes nach dem letzten Datensatz.
{0} extra bytes after the last record (an interrupted shorter rewrite?). ⇒ {0} zusätzliche Bytes nach dem letzten Datensatz (ein unterbrochenes, kürzeres Neuschreiben?).
The editor re-encodes this file slightly differently (first difference at 0x{0}). Saving will normalise it; the game accepts that. ⇒ Der Editor kodiert diese Datei etwas anders (erster Unterschied bei 0x{0}). Speichern normalisiert sie; das Spiel akzeptiert das.
Editor could not re-encode the file: {0} ⇒ Der Editor konnte die Datei nicht neu kodieren: {0}
Wrong signature (expected 'vda'). ⇒ Falsche Signatur (erwartet 'vda').
Unsupported version {0} (game expects 1). ⇒ Nicht unterstützte Version {0} (das Spiel erwartet 1).
Unsupported version {0} (expected 1). ⇒ Nicht unterstützte Version {0} (erwartet 1).
Unexpected file version {0} (game writes 1). ⇒ Unerwartete Dateiversion {0} (das Spiel schreibt 1).
Version {0}, the game requires 6 and will delete + regenerate the file. ⇒ Version {0}, das Spiel verlangt 6 und wird die Datei löschen + neu erzeugen.
Version {0}; the game expects 6 and ignores the file. ⇒ Version {0}; das Spiel erwartet 6 und ignoriert die Datei.
Header says {0} records but the file only holds {1} complete ones (file is truncated or the count is garbage). ⇒ Der Header nennt {0} Datensätze, die Datei enthält aber nur {1} vollständige (Datei abgeschnitten oder die Anzahl ist Unsinn).
Header says {0} records but only {1} fit – the game throws while reading this and the server may fail to start. ⇒ Der Header nennt {0} Datensätze, es passen aber nur {1} – das Spiel wirft beim Lesen einen Fehler und der Server startet womöglich nicht.
Implausible entity count {0}. ⇒ Unplausible Entity-Anzahl {0}.
Turret count {0} does not fit in the file ({1} bytes left). ⇒ Geschützanzahl {0} passt nicht in die Datei ({1} Bytes übrig).
Count of {0} ({1}) does not fit in the file. ⇒ Anzahl von {0} ({1}) passt nicht in die Datei.
File ends in the middle of an entity record (truncated). ⇒ Die Datei endet mitten in einem Entity-Datensatz (abgeschnitten).
Stored entity data is damaged: {0} ⇒ Gespeicherte Entity-Daten sind beschädigt: {0}
Vehicle {0} #{1}: detail data could not be decoded ({2}); it is kept unchanged. ⇒ Fahrzeug {0} #{1}: Detaildaten konnten nicht dekodiert werden ({2}); sie bleiben unverändert.
{0} records have an invalid state byte. ⇒ {0} Datensätze haben ein ungültiges Zustands-Byte.
{0} records have NaN/Infinity heights. ⇒ {0} Datensätze haben NaN/Unendlich-Höhen.
{0} records have impossible tracking flags (data is garbled). ⇒ {0} Datensätze haben unmögliche Tracking-Flags (Daten sind verstümmelt).
{0} block ids used by decorations are missing from blockmappings.nim: {1} ⇒ {0} von Dekorationen verwendete Block-IDs fehlen in blockmappings.nim: {1}

// ── player file ──
Player position {0} is NaN/Infinity – the player can never spawn properly. ⇒ Spielerposition {0} ist NaN/Unendlich – der Spieler kann nie richtig spawnen.
Player Y position {0} is outside the world. ⇒ Die Y-Position {0} des Spielers liegt außerhalb der Welt.
Player position {0} is far outside any world. ⇒ Die Spielerposition {0} liegt weit außerhalb jeder Welt.
Entity id is {0}. ⇒ Die Entity-ID ist {0}.
Entity id inside the entity block ({0}) differs from the player id ({1}). ⇒ Die Entity-ID im Entity-Block ({0}) weicht von der Spieler-ID ({1}) ab.
Item {0} has a NaN durability value. ⇒ Item {0} hat einen NaN-Haltbarkeitswert.
{0} stacks hold more than 30000 items. ⇒ {0} Stapel enthalten mehr als 30000 Items.
{0} item id(s) are not yet in itemmappings.nim ({1}). That is normal while the game runs – it appends new ids to the table only when it saves it. ⇒ {0} Item-ID(s) stehen noch nicht in itemmappings.nim ({1}). Das ist normal, solange das Spiel läuft – es hängt neue IDs erst beim Speichern an die Tabelle an.
{0} item type(s) are not known to the save's id tables (removed mod, or itemmappings.nim is older than this player file): {1} ⇒ {0} Itemtyp(en) sind den ID-Tabellen des Spielstands nicht bekannt (entfernte Mod, oder itemmappings.nim ist älter als diese Spielerdatei): {1}
{0} saved quest(s) are no longer defined (mod removed?): {1}. The game logs an error and ignores them. ⇒ {0} gespeicherte Quest(s) sind nicht mehr definiert (Mod entfernt?): {1}. Das Spiel protokolliert einen Fehler und ignoriert sie.
The .ttp.meta file is missing (the game recreates it on next save). ⇒ Die .ttp.meta-Datei fehlt (das Spiel erstellt sie beim nächsten Speichern neu).
{0} contains NaN/Infinity. ⇒ {0} enthält NaN/Unendlich.
{0} is negative ({1}/{2}). ⇒ {0} ist negativ ({1}/{2}).
{0} value {1} is far above its maximum {2}. ⇒ Der Wert {1} von {0} liegt weit über seinem Maximum {2}.
Remove items with unknown ids ⇒ Items mit unbekannten IDs entfernen
Deletes inventory/backpack/equipment stacks whose item id is not defined (they can crash or vanish on load). ⇒ Löscht Inventar-/Rucksack-/Ausrüstungsstapel, deren Item-ID nicht definiert ist (sie können beim Laden abstürzen oder verschwinden).
Remove quests that no longer exist ⇒ Nicht mehr existierende Quests entfernen
Removes quests the server cannot load anyway. ⇒ Entfernt Quests, die der Server ohnehin nicht laden kann.
Repair invalid stats / position ⇒ Ungültige Werte / Position reparieren
Replaces NaN or impossible health, stamina, food, water and position values with safe ones. ⇒ Ersetzt NaN- oder unmögliche Werte für Gesundheit, Ausdauer, Nahrung, Wasser und Position durch sichere.
Salvage complete <player> entries ⇒ Vollständige <player>-Einträge retten

// ── region ──
File name is not r.<x>.<z>.7rg. ⇒ Der Dateiname hat nicht die Form r.<x>.<z>.7rg.
File is only {0} bytes – the 12 KB header is incomplete. ⇒ Die Datei hat nur {0} Bytes – der 12-KB-Header ist unvollständig.
Wrong signature – the first bytes are not '7rg'. The game throws "Incorrect region file header" and cannot load this region. ⇒ Falsche Signatur – die ersten Bytes sind nicht '7rg'. Das Spiel wirft "Incorrect region file header" und kann diese Region nicht laden.
Legacy V1 region format; contents are not deep-checked. ⇒ Älteres V1-Regionsformat; der Inhalt wird nicht tiefgehend geprüft.
Unknown region format version {0} (the game reads 1). ⇒ Unbekannte Regionsformat-Version {0} (das Spiel liest 1).
File length {0} is not a multiple of 4096 (last write was cut off?). ⇒ Die Dateilänge {0} ist kein Vielfaches von 4096 (der letzte Schreibvorgang wurde abgebrochen?).
Slot {0} has leftover bytes in an empty entry. ⇒ Slot {0} hat übrig gebliebene Bytes in einem leeren Eintrag.
{0} sector positions are claimed by more than one chunk. ⇒ {0} Sektorpositionen werden von mehr als einem Chunk beansprucht.
{0} unused sectors at the end of the file (wasted space, harmless). ⇒ {0} ungenutzte Sektoren am Dateiende (verschwendeter Platz, harmlos).
{0} of {1} chunks are damaged: {2} ⇒ {0} von {1} Chunks sind beschädigt: {2}
Delete region file ⇒ Regionsdatei löschen
The game regenerates terrain for the whole region (≈512×512 blocks). Player builds in this region are lost. ⇒ Das Spiel erzeugt das Gelände der ganzen Region (≈512×512 Blöcke) neu. Spielerbauten in dieser Region gehen verloren.
Rebuild file, drop damaged chunks ⇒ Datei neu aufbauen, beschädigte Chunks verwerfen
Recover damaged chunks from .bak / other file… ⇒ Beschädigte Chunks aus .bak / anderer Datei wiederherstellen…
Compact file ⇒ Datei verdichten
Rewrites the file without unused space. ⇒ Schreibt die Datei ohne ungenutzten Platz neu.

// ── signs / maps / png ──
The game would ignore this file: {0}. Players lose their drawn signs unless the .bak is used. ⇒ Das Spiel würde diese Datei ignorieren: {0}. Spieler verlieren ihre gemalten Schilder, sofern nicht die .bak verwendet wird.
Sign {0} cannot be read: {1} ⇒ Schild {0} kann nicht gelesen werden: {1}
Map data cannot be decompressed: {0} ⇒ Kartendaten lassen sich nicht dekomprimieren: {0}
Decompressed size is {0} bytes, expected {1}. ⇒ Die dekomprimierte Größe beträgt {0} Bytes, erwartet {1}.
Delete this map file ⇒ Diese Kartendatei löschen
Delete tile ⇒ Kachel löschen
The map tile is re-rendered when the area is visited again. ⇒ Die Kartenkachel wird neu gerendert, wenn der Bereich erneut besucht wird.
Map tiles are re-rendered automatically. ⇒ Kartenkacheln werden automatisch neu gerendert.
Not a PNG (bad signature). ⇒ Kein PNG (falsche Signatur).
PNG is cut off inside a chunk. ⇒ Das PNG ist innerhalb eines Chunks abgeschnitten.
Chunk '{0}' fails its CRC check. ⇒ Chunk '{0}' besteht die CRC-Prüfung nicht.
PNG has no IEND chunk (truncated). ⇒ Das PNG hat keinen IEND-Chunk (abgeschnitten).

// ── id tables / power / world header / game options ──
Entry '{0}' has out-of-range id {1}. ⇒ Eintrag '{0}' hat die ungültige ID {1}.
Id {0} has an empty name. ⇒ ID {0} hat einen leeren Namen.
Id {0} is used by both '{1}' and '{2}'. ⇒ ID {0} wird sowohl von '{1}' als auch von '{2}' verwendet.
Name '{0}' appears with ids {1} and {2}. ⇒ Der Name '{0}' kommt mit den IDs {1} und {2} vor.
{0} entries are not defined by the current game configs (removed mod?): {1} ⇒ {0} Einträge sind in den aktuellen Spiel-Konfigurationen nicht definiert (Mod entfernt?): {1}
Remove the {0} unknown entries that nothing uses ⇒ Die {0} unbekannten Einträge entfernen, die nichts verwendet
Remove the {0} unknown entry that nothing uses ⇒ Den {0} unbekannten Eintrag entfernen, den nichts verwendet
Two power nodes share the position {0} – the game throws "duplicate key" while loading the grid. ⇒ Zwei Strom-Knoten teilen sich die Position {0} – das Spiel wirft beim Laden des Netzes "duplicate key".
… and {0} more duplicate positions. ⇒ … und {0} weitere doppelte Positionen.
Block id(s) {0} used by the power grid are not in blockmappings.nim yet – normal while the game runs; it adds new ids when it saves. ⇒ Von Stromnetz verwendete Block-ID(s) {0} stehen noch nicht in blockmappings.nim – normal, solange das Spiel läuft; es fügt neue IDs beim Speichern hinzu.
Block id(s) {0} used by the power grid are not in blockmappings.nim yet (removed mod, or the game has not saved its id table since they were placed). ⇒ Vom Stromnetz verwendete Block-ID(s) {0} stehen noch nicht in blockmappings.nim (entfernte Mod, oder das Spiel hat seine ID-Tabelle seit dem Platzieren nicht gespeichert).
Node at {0},{1},{2} records a different parent position than the node it hangs under. ⇒ Der Knoten bei {0},{1},{2} nennt eine andere Elternposition als der Knoten, unter dem er hängt.
Remove duplicate power nodes ⇒ Doppelte Strom-Knoten entfernen
Keeps the first node at every position and drops later duplicates (with their wired children). ⇒ Behält an jeder Position den ersten Knoten und verwirft spätere Duplikate (samt ihrer verkabelten Kinder).
Reset to an empty power grid ⇒ Auf ein leeres Stromnetz zurücksetzen
Reset to an empty file ⇒ Auf eine leere Datei zurücksetzen
All wire connections / power nodes are lost – only do this if no backup is usable. ⇒ Alle Kabelverbindungen / Strom-Knoten gehen verloren – tu das nur, wenn kein Backup nutzbar ist.
Keep the complete records ⇒ Die vollständigen Datensätze behalten
Keep complete records ⇒ Vollständige Datensätze behalten
Delete file (game regenerates decorations) ⇒ Datei löschen (das Spiel erzeugt Dekorationen neu)
Delete file (rebuilt from chunks) ⇒ Datei löschen (aus Chunks neu aufgebaut)
The game rebuilds multi-block tracking as chunks load. ⇒ Das Spiel baut das Multiblock-Tracking beim Laden der Chunks neu auf.
Fix the header and keep {0} complete records. ⇒ Den Header reparieren und {0} vollständige Datensätze behalten.
Sets it to {0}. ⇒ Setzt ihn auf {0}.
Raise next entity id ⇒ Nächste Entity-ID erhöhen
Water level is NaN/Infinity. ⇒ Der Wasserspiegel ist NaN/Unendlich.
Chunk provider id {0} is invalid. ⇒ Die Chunk-Provider-ID {0} ist ungültig.
World time {0} is absurdly large (day {1}). ⇒ Die Weltzeit {0} ist absurd groß (Tag {1}).
Tick counter is unusually high relative to world time. ⇒ Der Tick-Zähler ist im Verhältnis zur Weltzeit ungewöhnlich hoch.
World GUID is empty (the game generates a new one). ⇒ Die Welt-GUID ist leer (das Spiel erzeugt eine neue).
Next entity id {0} is below the game's minimum 171. ⇒ Die nächste Entity-ID {0} liegt unter dem Minimum 171 des Spiels.
Next entity id ({0}) is not larger than player '{1}' entity id ({2}). New entities can receive the same id as that player. ⇒ Die nächste Entity-ID ({0}) ist nicht größer als die Entity-ID ({2}) des Spielers '{1}'. Neue Entities können dieselbe ID wie dieser Spieler erhalten.
Option {0} is stored {1} times – the game stops reading at the second one. ⇒ Die Option {0} ist {1}-mal gespeichert – das Spiel hört beim zweiten Eintrag auf zu lesen.
The sandbox code "{0}" is not in the format the game writes (letter A, then groups of three letters) – the game will fall back to the default sandbox options. ⇒ Der Sandbox-Code "{0}" hat nicht das vom Spiel geschriebene Format (Buchstabe A, dann Dreiergruppen aus Buchstaben) – das Spiel fällt auf die Standard-Sandbox-Optionen zurück.

// ── backups (repair options of backup files) ──
Restore this backup as the main file ⇒ Dieses Backup als Hauptdatei wiederherstellen
Replace {0} with this file (current one is backed up first). ⇒ {0} durch diese Datei ersetzen (die aktuelle wird zuerst gesichert).
Restore from {0} ({1}, {2}) ⇒ Aus {0} wiederherstellen ({1}, {2})
Truncate to the intact part ⇒ Auf den intakten Teil kürzen

// ── results of actions (toasts) ──
The game/server is running ({0}). Stop it before modifying save files – writing while it runs corrupts saves. (You can override this in the UI header.) ⇒ Das Spiel/der Server läuft ({0}). Beende es, bevor du Spielstand-Dateien änderst – Schreiben während des Betriebs beschädigt Spielstände. (Du kannst das in der Kopfzeile der Oberfläche übersteuern.)
The game/server is running ({0}). Stop it before modifying save files. ⇒ Das Spiel/der Server läuft ({0}). Beende es, bevor du Spielstand-Dateien änderst.
No save folder is open yet. ⇒ Es ist noch kein Spielstand-Ordner geöffnet.
Open the main file, not a backup copy, to edit. ⇒ Öffne zum Bearbeiten die Hauptdatei, nicht eine Sicherungskopie.
Restored {0} from {1} ({2}). Previous version saved to {3}. ⇒ {0} aus {1} wiederhergestellt ({2}). Vorherige Version gespeichert unter {3}.
Restored {0} from {1}. ⇒ {0} aus {1} wiederhergestellt.
{0} did not exist in that backup – the current file was removed (backed up). ⇒ {0} existierte in diesem Backup nicht – die aktuelle Datei wurde entfernt (gesichert).
Restored {0} chunk(s) from {1} and removed {2} chunk(s) that did not exist then. ⇒ {0} Chunk(s) aus {1} wiederhergestellt und {2} Chunk(s) entfernt, die es damals nicht gab.
Restored {0} chunk(s) from {1}. ⇒ {0} Chunk(s) aus {1} wiederhergestellt.
Restored the whole player file from {0}. ⇒ Die ganze Spielerdatei aus {0} wiederhergestellt.
Restored toolbelt, backpack and equipment from {0}. ⇒ Werkzeugleiste, Rucksack und Ausrüstung aus {0} wiederhergestellt.
Moved the player back to the position stored in {0}. ⇒ Den Spieler an die in {0} gespeicherte Position zurückversetzt.
{0} rewritten ({1} entries). ⇒ {0} neu geschrieben ({1} Einträge).
{0} would be rewritten ({1} entries). ⇒ {0} würde neu geschrieben ({1} Einträge).
Removed {0} stacks with unknown item ids. ⇒ {0} Stapel mit unbekannten Item-IDs entfernt.
Removed {0} unknown quests. ⇒ {0} unbekannte Quests entfernt.
Stats and position were reset to safe values. ⇒ Werte und Position wurden auf sichere Werte zurückgesetzt.
Removed {0} duplicate/empty entries. ⇒ {0} doppelte/leere Einträge entfernt.
Removed {0} duplicate power node(s). ⇒ {0} doppelte(r) Strom-Knoten entfernt.
Reset {0} to an empty file. ⇒ {0} auf eine leere Datei zurückgesetzt.
Deleted {0} ⇒ {0} gelöscht
Deleted {0}. ⇒ {0} gelöscht.
Deleted decoration.7dt – the game will regenerate it on next start. ⇒ decoration.7dt gelöscht – das Spiel erzeugt sie beim nächsten Start neu.
Rewrote header with {0} complete records. ⇒ Header mit {0} vollständigen Datensätzen neu geschrieben.
Rewrote players.xml with {0} players. ⇒ players.xml mit {0} Spielern neu geschrieben.
Next entity id set to {0}. ⇒ Nächste Entity-ID auf {0} gesetzt.
Removed {0} chunk(s) from {1} region file(s); saved {2}. ⇒ {0} Chunk(s) aus {1} Regionsdatei(en) entfernt; {2} eingespart.
Removed {0} chunk(s) from {1} region file(s) ({2} became empty and were deleted); saved {3}. ⇒ {0} Chunk(s) aus {1} Regionsdatei(en) entfernt ({2} wurden leer und gelöscht); {3} eingespart.
{0} region(s) with damaged chunks were skipped – repair them first. ⇒ {0} Region(en) mit beschädigten Chunks wurden übersprungen – repariere sie zuerst.
Removed {0} damaged chunk(s) from {1} region file(s). The game regenerates them from the world seed. ⇒ {0} beschädigte(r) Chunk(s) aus {1} Regionsdatei(en) entfernt. Das Spiel erzeugt sie aus dem Welt-Seed neu.
No damaged chunks found. ⇒ Keine beschädigten Chunks gefunden.
No saved chunks in that area. ⇒ Keine gespeicherten Chunks in diesem Bereich.
Rebuilt {0}: kept {1} chunks, dropped {2} damaged. New size {3} (was {4}). ⇒ {0} neu aufgebaut: {1} Chunks behalten, {2} beschädigte verworfen. Neue Größe {3} (vorher {4}).
Recovered {0} chunk(s) from the other file; {1} could not be recovered and were dropped. ⇒ {0} Chunk(s) aus der anderen Datei wiederhergestellt; {1} ließen sich nicht wiederherstellen und wurden verworfen.
Removed {0} chunk(s); {1} remain. ⇒ {0} Chunk(s) entfernt; {1} verbleiben.
Imported chunk ({0},{1}). ⇒ Chunk ({0},{1}) importiert.
No blocks with that id were found. ⇒ Es wurden keine Blöcke mit dieser ID gefunden.
Replaced {0} block(s) in {1} chunk(s). ⇒ {0} Block/Blöcke in {1} Chunk(s) ersetzt.
{0} block(s) changed in {1} chunk(s) of {2} region file(s). ⇒ {0} Block/Blöcke in {1} Chunk(s) von {2} Regionsdatei(en) geändert.
Block state saved – {0} ⇒ Blockzustand gespeichert – {0}
Tile entity saved – {0} ⇒ Tile-Entity gespeichert – {0}
Entity saved – {0} ⇒ Entity gespeichert – {0}
Entity removed – {0} ⇒ Entity entfernt – {0}
Deleted the sign from the store (backup kept). ⇒ Das Schild wurde aus dem Speicher gelöscht (Backup bleibt erhalten).
Nothing to fix. ⇒ Nichts zu reparieren.
Nothing was changed. ⇒ Es wurde nichts geändert.
Fixed {0} item(s). {1} ⇒ {0} Element(e) repariert. {1}
Added a land claim at {0}, {1}, {2} for {3}. ⇒ Landclaim bei {0}, {1}, {2} für {3} hinzugefügt.
Removed the claim at {0}, {1}, {2}. ⇒ Claim bei {0}, {1}, {2} entfernt.
Claim at {0}, {1}, {2} now belongs to {3}. ⇒ Der Claim bei {0}, {1}, {2} gehört jetzt {3}.
Transferred {0} vehicle(s), {1} drone(s) and {2} land claim(s) to {3}. ⇒ {0} Fahrzeug(e), {1} Drohne(n) und {2} Landclaim(s) an {3} übertragen.
Copied {0}of {1} into {2}. ⇒ {0}von {1} nach {2} kopiert.
{0} item(s) do not exist in this save and were dropped. ⇒ {0} Item(s) existieren in diesem Spielstand nicht und wurden verworfen.
Source and target are the same character. ⇒ Quelle und Ziel sind derselbe Charakter.
No changes – the container was left as it is. ⇒ Keine Änderungen – der Behälter blieb unverändert.
No loot containers found in that area. ⇒ Keine Beutebehälter in diesem Bereich gefunden.
Reset {0} loot container(s) in {1} chunk(s). The game rolls new loot when each one is opened. ⇒ {0} Beutebehälter in {1} Chunk(s) zurückgesetzt. Das Spiel würfelt neue Beute aus, wenn jeder geöffnet wird.
Saved schematic "{0}" ⇒ Schematic "{0}" gespeichert
Imported "{0}" ⇒ "{0}" importiert
Nothing changed ⇒ Nichts geändert
Marked {0} decorations for deletion ⇒ {0} Dekorationen zum Löschen markiert
Changed the block type of {0} decorations ⇒ Blocktyp von {0} Dekorationen geändert
Set the state of {0} decorations ⇒ Zustand von {0} Dekorationen gesetzt
Automatic snapshot of {0} files created. ⇒ Automatischer Snapshot von {0} Dateien erstellt.
Item ids repaired. ⇒ Item-IDs repariert.

// ── errors ──
That chunk does not exist in the save. ⇒ Dieser Chunk existiert im Spielstand nicht.
That chunk does not exist. ⇒ Dieser Chunk existiert nicht.
There is no block at that position. ⇒ An dieser Position gibt es keinen Block.
There is no tile entity at that position. ⇒ An dieser Position gibt es keine Tile-Entity.
This chunk's tile entities cannot be edited safely: {0} ⇒ Die Tile-Entities dieses Chunks lassen sich nicht sicher bearbeiten: {0}
Nothing to change. ⇒ Nichts zu ändern.
Entity not found (the world changed – refresh the list). ⇒ Entity nicht gefunden (die Welt hat sich geändert – aktualisiere die Liste).
Sign not found. ⇒ Schild nicht gefunden.
Schematic not found. ⇒ Schematic nicht gefunden.
Position needs x, y, z. ⇒ Die Position braucht x, y, z.
Folder not found: {0} ⇒ Ordner nicht gefunden: {0}
Area too large (max 4096 × 4096 blocks per run). ⇒ Bereich zu groß (max. 4096 × 4096 Blöcke pro Durchlauf).
The world index is still being built – try again in a moment. ⇒ Der Weltindex wird noch aufgebaut – versuche es gleich noch einmal.
A schematic called "{0}" already exists. ⇒ Ein Schematic namens "{0}" existiert bereits.
A schematic called "{0}" already exists – choose another name. ⇒ Ein Schematic namens "{0}" existiert bereits – wähle einen anderen Namen.
A schematic called "{0}" already exists – rename the file first. ⇒ Ein Schematic namens "{0}" existiert bereits – benenne zuerst die Datei um.
Fill volume {0} is larger than the limit of {1} blocks. ⇒ Das Füllvolumen {0} überschreitet das Limit von {1} Blöcken.
This save has no players.xml. ⇒ Dieser Spielstand hat keine players.xml.
That claim is already listed for this player. ⇒ Dieser Claim ist für diesen Spieler bereits aufgeführt.
That claim is not listed for this player. ⇒ Dieser Claim ist für diesen Spieler nicht aufgeführt.
That claim is not listed for the old owner. ⇒ Dieser Claim ist für den alten Besitzer nicht aufgeführt.
Pick a *.nim file. ⇒ Wähle eine *.nim-Datei.
File not found: {0} ⇒ Datei nicht gefunden: {0}
Not a name/id table. ⇒ Keine Namen-/ID-Tabelle.
Another item id run is still in progress. ⇒ Ein anderer Item-ID-Lauf läuft noch.
Internal check of the new table failed – nothing was written. ⇒ Die interne Prüfung der neuen Tabelle ist fehlgeschlagen – es wurde nichts geschrieben.
No item with id {0} is in the table. ⇒ In der Tabelle gibt es kein Item mit der ID {0}.
'{0}' is not in the table. ⇒ '{0}' steht nicht in der Tabelle.
Pick two different items. ⇒ Wähle zwei verschiedene Items.
The live region file has damaged chunks – repair it first. ⇒ Die aktive Regionsdatei hat beschädigte Chunks – repariere sie zuerst.
That backup has no such player file. ⇒ Dieses Backup hat keine solche Spielerdatei.
No data in that slot ⇒ Keine Daten in diesem Slot
Not a region file ⇒ Keine Regionsdatei
Item count out of range. ⇒ Itemanzahl außerhalb des Bereichs.
This file type has no structured editor – use the hex editor. ⇒ Dieser Dateityp hat keinen strukturierten Editor – nutze den Hex-Editor.
Player-owned containers have no loot to reset. ⇒ Spieler-Behälter haben keine Beute zum Zurücksetzen.
That tile entity is not a storage container. ⇒ Diese Tile-Entity ist kein Lagerbehälter.
That block has no storage. ⇒ Dieser Block hat kein Lager.
This entity cannot be edited safely (its stored layout is not reproduced exactly). ⇒ Diese Entity lässt sich nicht sicher bearbeiten (ihr gespeichertes Layout wird nicht exakt reproduziert).
This entity is not a dropped item. ⇒ Diese Entity ist kein fallengelassenes Item.
This entity has no trader data. ⇒ Diese Entity hat keine Händlerdaten.
This entity has no inventory. ⇒ Diese Entity hat kein Inventar.

// ── player labels from the file list ──
{0} (info) ⇒ {0} (Info)
{0} (backup) ⇒ {0} (Backup)
{0} (extra backup) ⇒ {0} (Extra-Backup)
{0} – map {1} ⇒ {0} – Karte {1}
`);
