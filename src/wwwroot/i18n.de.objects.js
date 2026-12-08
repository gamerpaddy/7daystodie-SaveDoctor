'use strict';
/* German UI texts – part 3: objects inspector, tile entities, entities, signs, consistency check, game options. */
I18N.addText('de', String.raw`
// ── objects: shared ──
Meta ⇒ Meta
stable string hash ⇒ stabiler String-Hash
→ unknown player ⇒ → unbekannter Spieler
user id (empty = nobody) ⇒ User-ID (leer = niemand)
Trader id ⇒ Händler-ID
Coins the trader holds ⇒ Münzen des Händlers
Last restock (world ticks) ⇒ Letzte Wiederauffüllung (Welt-Ticks)
Last restock 0 = the game rolls a fresh stock when it is next opened. ⇒ Letzte Wiederauffüllung 0 = das Spiel würfelt einen neuen Bestand aus, wenn er das nächste Mal geöffnet wird.
Stock ({0} entries) – price = base value × (1 + 0.2 × markup); positive markup is shown red, negative green ⇒ Bestand ({0} Einträge) – Preis = Basiswert × (1 + 0,2 × Aufschlag); positiver Aufschlag wird rot, negativer grün angezeigt
Markup ⇒ Aufschlag
Price (coins, base) ⇒ Preis (Münzen, Basis)
base value {0} × (1 + 0.2 × markup) for a bundle of {1} – quality, wear and bartering change it in the game ⇒ Basiswert {0} × (1 + 0,2 × Aufschlag) für ein Bündel von {1} – Qualität, Abnutzung und Feilschen ändern ihn im Spiel
Player added ⇒ Vom Spieler hinzugefügt
Tier groups (stock pools): {0} stacks – kept unchanged. ⇒ Stufengruppen (Bestandspools): {0} Stapel – bleiben unverändert.
Clear stock (re-roll on open) ⇒ Bestand leeren (beim Öffnen neu auswürfeln)

// ── inspector ──
Top ⇒ Oben
Bottom ⇒ Unten
North ⇒ Norden
South ⇒ Süden
West ⇒ Westen
East ⇒ Osten
x {0}  y {1}  z {2}  ·  chunk {3}, {4}  ·  ⇒ x {0}  y {1}  z {2}  ·  Chunk {3}, {4}  ·
part of a multi-part block – showing its main block (you picked {0}, {1}, {2})  ·  ⇒ Teil eines mehrteiligen Blocks – zeigt seinen Hauptblock (du hast {0}, {1}, {2} gewählt)  ·
show in region view ⇒ in der Regionsansicht zeigen
There is no block at this position. ⇒ An dieser Position gibt es keinen Block.
id {0} · class {1} · {2} ⇒ ID {0} · Klasse {1} · {2}
id {0} · class {1} ⇒ ID {0} · Klasse {1}
This block class has no named state bits. ⇒ Diese Blockklasse hat keine benannten Zustandsbits.
Rotation (0–31) ⇒ Rotation (0–31)
Meta 1 (0–15) ⇒ Meta 1 (0–15)
Meta 2 (0–15) ⇒ Meta 2 (0–15)
Meta 3 ⇒ Meta 3
Has decal ⇒ Hat Decal
Damage ⇒ Schaden
Stability (0–15) ⇒ Stabilität (0–15)
Paint per face: ⇒ Farbe pro Fläche:
raw {0} · child part of a multi-block (its meta bits hold the parent offset – leave them alone) · light {1} · density {2} · water {3} ⇒ roh {0} · Teil eines Multiblocks (seine Meta-Bits enthalten den Offset zum Elternblock – nicht verändern) · Licht {1} · Dichte {2} · Wasser {3}
raw {0} · light {1} · density {2} · water {3} ⇒ roh {0} · Licht {1} · Dichte {2} · Wasser {3}
raw {0} · light {1} · density {2} · water {3} · multi-part block {4} ⇒ roh {0} · Licht {1} · Dichte {2} · Wasser {3} · mehrteiliger Block {4}
raw {0} · child part of a multi-block (its meta bits hold the parent offset – leave them alone) · light {1} · density {2} · water {3} · multi-part block {4} ⇒ roh {0} · Teil eines Multiblocks (seine Meta-Bits enthalten den Offset zum Elternblock – nicht verändern) · Licht {1} · Dichte {2} · Wasser {3} · mehrteiliger Block {4}
Save block state ⇒ Blockzustand speichern
Tile entity – {0} ⇒ Tile-Entity – {0}
This chunk's tile entities cannot be edited safely: {0} ⇒ Die Tile-Entities dieses Chunks lassen sich nicht sicher bearbeiten: {0}
{0}×{1} slots · loot list "{2}" · ⇒ {0}×{1} Slots · Beuteliste "{2}" ·
opened before ⇒ schon einmal geöffnet
never opened ⇒ nie geöffnet
Not opened yet: the game rolls this container's loot from its loot list the first time somebody opens it, so it holds nothing now. Putting items in here makes it count as opened. ⇒ Noch nicht geöffnet: Das Spiel würfelt die Beute dieses Behälters beim ersten Öffnen aus seiner Beuteliste aus, daher enthält er jetzt nichts. Legst du hier Items hinein, gilt er als geöffnet.
Save contents ⇒ Inhalt speichern
Empty it and mark it unopened – new loot is rolled when somebody opens it ⇒ Leeren und als ungeöffnet markieren – neue Beute wird beim Öffnen ausgewürfelt
– unknown storage layout, kept unchanged ⇒ – unbekanntes Lagerlayout, bleibt unverändert
Door is open ⇒ Tür ist offen
Show claim bounds ⇒ Claim-Grenzen zeigen
new password ⇒ neues Passwort
Stored password hash (empty = no password) ⇒ Gespeicherter Passwort-Hash (leer = kein Passwort)
The game keeps only a 32-bit hash of the password, not the password itself. Type a new one to replace it: ⇒ Das Spiel speichert nur einen 32-Bit-Hash des Passworts, nicht das Passwort selbst. Gib ein neues ein, um es zu ersetzen:
Set this password ⇒ Dieses Passwort setzen
Allowed users: ⇒ Erlaubte Nutzer:
+ add user ⇒ + Nutzer hinzufügen
Has text ⇒ Hat Text
Text ⇒ Text
Author ⇒ Autor
{0} · {1} layers · {2} ⇒ {0} · {1} Ebenen · {2}
 · text: {0} ⇒ · Text: {0}
This sign was not found in the default library, the POI libraries or a player store ⇒ Dieses Schild wurde in der Standardbibliothek, den POI-Bibliotheken oder einem Spieler-Speicher nicht gefunden
Library ⇒ Bibliothek
Sign id ⇒ Schild-ID
Blend ⇒ Blend
Cutout ⇒ Cutout
Alpha blend ⇒ Alpha-Blend
Rotation ⇒ Rotation
Show on imposter ⇒ Auf Imposter zeigen
Preview sign ⇒ Schild-Vorschau
The sign shown on freshly placed canvas blocks ⇒ Das Schild, das auf frisch platzierten Leinwand-Blöcken gezeigt wird
Use the default sign ⇒ Standardschild verwenden
– no settings ⇒ – keine Einstellungen
– {0} bytes, kept unchanged ⇒ – {0} Bytes, bleiben unverändert
Password hash (game stores only a hash) ⇒ Passwort-Hash (das Spiel speichert nur einen Hash)
New password for this vending machine (leave empty to remove the password): ⇒ Neues Passwort für diesen Verkaufsautomaten (leer lassen, um das Passwort zu entfernen):
Set password… ⇒ Passwort setzen…
Rental ends (day) ⇒ Mietende (Tag)
Next auto-rent (ticks) ⇒ Nächste Auto-Miete (Ticks)
Burning ⇒ Brennt
Burn time left ⇒ Verbleibende Brenndauer
Placed by a player ⇒ Vom Spieler platziert
Last tick ⇒ Letzter Tick
Input ⇒ Eingabe
Tools ⇒ Werkzeuge
Output ⇒ Ausgabe
Last input (recipe memory) ⇒ Letzte Eingabe (Rezeptspeicher)
Crafting queue: {0} active recipe(s) – kept unchanged. ⇒ Herstellungswarteschlange: {0} aktive(s) Rezept(e) – bleibt unverändert.
Cancel the queue ⇒ Warteschlange abbrechen
Fuel left (ticks) ⇒ Verbleibender Treibstoff (Ticks)
Metal in forge ⇒ Metall in der Schmiede
Molded so far ⇒ Bisher geformt
Mold ⇒ Form
Underwater ⇒ Unter Wasser
Blocked ⇒ Blockiert
Catalysts ⇒ Katalysatoren
No editable data in this tile entity type (lights, power blocks, sleeper markers keep their values). ⇒ Keine bearbeitbaren Daten in diesem Tile-Entity-Typ (Lichter, Strom-Blöcke, Schläfer-Markierungen behalten ihre Werte).
Save tile entity ⇒ Tile-Entity speichern
Entities here ⇒ Entities hier
Inspector ⇒ Inspektor
chunk ({0}, {1}) · local {2}, {3} ⇒ Chunk ({0}, {1}) · lokal {2}, {3}
 · surface y {0}: {1} ⇒ · Oberfläche y {0}: {1}
 · empty column ⇒ · leere Säule
🔍 Inspect this block ⇒ 🔍 Diesen Block untersuchen
Surface block ⇒ Oberflächenblock
Tile entities in this column ⇒ Tile-Entities in dieser Säule
Entities within 2 blocks ⇒ Entities im Umkreis von 2 Blöcken
Blocks from the top down (also below ground) ⇒ Blöcke von oben nach unten (auch unter der Erde)
Inspect ⇒ Untersuchen
{0} · {1} · id {2} ⇒ {0} · {1} · ID {2}
 · belongs to player entity {0} ⇒ · gehört zur Spieler-Entity {0}
Lifetime ⇒ Lebensdauer
Item on the ground ⇒ Item am Boden
Display name ⇒ Anzeigename
Never opened: the game rolls the loot of airdrops and loot bags when somebody opens them for the first time, so nothing is stored yet. Adding items here marks it as opened. ⇒ Nie geöffnet: Das Spiel würfelt die Beute von Abwürfen und Beutesäcken beim ersten Öffnen aus, daher ist noch nichts gespeichert. Das Hinzufügen von Items markiert ihn als geöffnet.
Inventory ({0}×{1} slots) ⇒ Inventar ({0}×{1} Slots)
Inventory ({0}×{1} slots, stored twice – both copies are kept in sync) ⇒ Inventar ({0}×{1} Slots, doppelt gespeichert – beide Kopien werden synchron gehalten)
Trader stock ⇒ Händlerbestand
Remove this entity? ⇒ Diese Entity entfernen?
It disappears from the chunk (backup first). ⇒ Sie verschwindet aus dem Chunk (zuerst Backup).
 Removing a trader NPC may leave the trader area without its trader. ⇒  Das Entfernen eines Händler-NPCs kann den Händlerbereich ohne Händler zurücklassen.
Delete entity ⇒ Entity löschen
Save entity ⇒ Entity speichern
Entity ⇒ Entity

// ── objects list ──
🏪 Vending machines ⇒ 🏪 Verkaufsautomaten
🧑‍💼 Traders ⇒ 🧑‍💼 Händler
🔨 Workstations ⇒ 🔨 Werkbänke
🔥 Forges ⇒ 🔥 Schmieden
💧 Collectors ⇒ 💧 Sammler
🪧 Written signs ⇒ 🪧 Beschriftete Schilder
🖼 Drawn signs ⇒ 🖼 Gemalte Schilder
🔒 Locks & passwords ⇒ 🔒 Sperren & Passwörter
🚩 Land claim blocks ⇒ 🚩 Landclaim-Blöcke
🎒 Items on the floor ⇒ 🎒 Items am Boden
📦 Loot bags ⇒ 📦 Beutesäcke
🎒 Dropped backpacks ⇒ 🎒 Fallengelassene Rucksäcke
🪂 Airdrops ⇒ 🪂 Abwürfe
🧟 Carrying loot ⇒ 🧟 Beute tragend
🧾 Objects ⇒ 🧾 Objekte
Everything with its own data in the world: vending machines and trader NPCs (stock, prices, coins), workstations and forges, collectors, written and drawn signs, locked doors / containers, land claim blocks, and entities lying around (dropped items, loot bags, backpacks). Open one to inspect or edit it. ⇒ Alles mit eigenen Daten in der Welt: Verkaufsautomaten und Händler-NPCs (Bestand, Preise, Münzen), Werkbänke und Schmieden, Sammler, beschriftete und gemalte Schilder, gesperrte Türen / Behälter, Landclaim-Blöcke und herumliegende Entities (fallengelassene Items, Beutesäcke, Rucksäcke). Öffne eines, um es anzusehen oder zu bearbeiten.
filter by name, text or owner… ⇒ nach Name, Text oder Besitzer filtern…
Nothing of this kind in the world. ⇒ Nichts dieser Art in der Welt.
Nothing of this kind in the world ⇒ Nichts dieser Art in der Welt
Nothing of this kind in the world matches the filter. ⇒ Nichts dieser Art in der Welt passt zum Filter.
Details ⇒ Details
(read-only) ⇒ (schreibgeschützt)
First 1000 shown – use the filter. ⇒ Die ersten 1000 werden gezeigt – nutze den Filter.
Drawn signs a player created in the game's sign editor. The preview is approximate (shapes, colours and text; warps and noise are not drawn). Deleting a sign here leaves canvas blocks that use it showing the default sign. ⇒ Gemalte Schilder, die ein Spieler im Schilder-Editor des Spiels erstellt hat. Die Vorschau ist ungefähr (Formen, Farben und Text; Verzerrungen und Rauschen werden nicht gezeichnet). Löschst du hier ein Schild, zeigen Leinwand-Blöcke, die es verwenden, das Standardschild.
This store is empty. ⇒ Dieser Speicher ist leer.
Damaged sign: {0} ⇒ Beschädigtes Schild: {0}
{0} · {1} layers · {2} · modified {3} ⇒ {0} · {1} Ebenen · {2} · geändert {3}
Text: {0} ⇒ Text: {0}
⬇ SVG ⇒ ⬇ SVG
Delete this sign? ⇒ Dieses Schild löschen?
"{0}" is removed from the store (backup first). ⇒ "{0}" wird aus dem Speicher entfernt (zuerst Backup).

// ── consistency check ──
Tile entity without a block ⇒ Tile-Entity ohne Block
Left behind when a block was removed. Fix: delete the tile entity. ⇒ Zurückgeblieben, als ein Block entfernt wurde. Lösung: die Tile-Entity löschen.
Tile entity belongs to another block ⇒ Tile-Entity gehört zu einem anderen Block
The block here is not the one the tile entity was made for. Fix: delete the tile entity. ⇒ Der Block hier ist nicht der, für den die Tile-Entity gemacht wurde. Lösung: die Tile-Entity löschen.
Two tile entities at one position ⇒ Zwei Tile-Entities an einer Position
Fix: keep the first. ⇒ Lösung: die erste behalten.
Tile entity outside its chunk ⇒ Tile-Entity außerhalb ihres Chunks
Fix: delete it. ⇒ Lösung: löschen.
Blocks that should have a tile entity but have none ⇒ Blöcke, die eine Tile-Entity haben sollten, aber keine haben
Chests, doors, signs … without their data. Remove or replace the blocks (copy a working one with schematics). ⇒ Truhen, Türen, Schilder … ohne ihre Daten. Entferne oder ersetze die Blöcke (kopiere einen funktionierenden mit Schematics).
Items that no longer exist ⇒ Items, die nicht mehr existieren
Removed mods. Fix: empty those slots / remove the stock entries. ⇒ Entfernte Mods. Lösung: diese Slots leeren / die Bestandseinträge entfernen.
Blocks that no longer exist ⇒ Blöcke, die nicht mehr existieren
Removed mods. Use "replace block" in the region view to swap them. ⇒ Entfernte Mods. Nutze "Block ersetzen" in der Regionsansicht, um sie auszutauschen.
Vending machine price out of range ⇒ Verkaufsautomaten-Preis außerhalb des Bereichs
Open the vending machine in the Objects tab. ⇒ Öffne den Verkaufsautomaten im Tab "Objekte".
Storage with unknown layout ⇒ Lager mit unbekanntem Layout
Kept as is. ⇒ Bleibt unverändert.
Chunks whose tile entities / entities cannot be read ⇒ Chunks, deren Tile-Entities / Entities nicht lesbar sind
The editors skip these chunks. ⇒ Die Editoren überspringen diese Chunks.
Entities sharing one id ⇒ Entities mit derselben ID
Fix: remove the later copies. ⇒ Lösung: die späteren Kopien entfernen.
Entities with an invalid position ⇒ Entities mit ungültiger Position
Fix: remove them. ⇒ Lösung: entfernen.
Entities that fell out of the world ⇒ Entities, die aus der Welt gefallen sind
Entities far from their chunk ⇒ Entities weit von ihrem Chunk entfernt
🩺 Consistency check ⇒ 🩺 Konsistenzprüfung
Reads every chunk and cross-checks tile entities against blocks, items against the id tables, and entities against each other. These are things the game tolerates silently but that point at crashes, removed mods or bad edits. Nothing is changed until you press a Fix button (backup first). ⇒ Liest jeden Chunk und gleicht Tile-Entities mit Blöcken, Items mit den ID-Tabellen und Entities untereinander ab. Das sind Dinge, die das Spiel stillschweigend toleriert, die aber auf Abstürze, entfernte Mods oder fehlerhafte Bearbeitungen hindeuten. Nichts wird geändert, bis du einen Reparieren-Knopf drückst (zuerst Backup).
Check again ⇒ Erneut prüfen
Checking… ⇒ Prüfe…
Checking… {0}/{1} region files ⇒ Prüfe… {0}/{1} Regionsdateien
{0} chunks checked in {1} s – no findings. ⇒ {0} Chunks in {1} s geprüft – keine Befunde.
{0} chunks checked in {1} s – {2} finding(s). ⇒ {0} Chunks in {1} s geprüft – {2} Befund(e).
✓ Everything is consistent. ⇒ ✓ Alles ist konsistent.
{0} × {1} ⇒ {0} × {1}
Fix "{0}"? ⇒ "{0}" reparieren?
Affects {0} finding(s). Every changed region file is backed up first. ⇒ Betrifft {0} Befund(e). Jede geänderte Regionsdatei wird zuerst gesichert.
Fix ⇒ Reparieren
Fix all ⇒ Alle reparieren
Show list ⇒ Liste zeigen

// ── game options ──
These are the settings the world was created with (the game reads them again whenever the save is loaded). Names and value lists come from the game itself; a value the game does not offer is shown as "custom" and kept as it is. ⇒ Das sind die Einstellungen, mit denen die Welt erstellt wurde (das Spiel liest sie bei jedem Laden des Spielstands erneut). Namen und Wertelisten stammen vom Spiel selbst; ein Wert, den das Spiel nicht anbietet, wird als "benutzerdefiniert" angezeigt und unverändert beibehalten.
Game settings ⇒ Spieleinstellungen
Server ⇒ Server
Advanced ⇒ Erweitert
Multiplayer / land claims ⇒ Mehrspieler / Landclaims
custom: {0} ⇒ benutzerdefiniert: {0}
 (stored in clear text) ⇒  (im Klartext gespeichert)
Other stored options ⇒ Weitere gespeicherte Optionen
Not known to this version of SaveDoctor (new, removed or mod options) – shown raw. ⇒ Dieser SaveDoctor-Version nicht bekannt (neue, entfernte oder Mod-Optionen) – roh angezeigt.
This save stores no sandbox options (all values are the defaults). ⇒ Dieser Spielstand speichert keine Sandbox-Optionen (alle Werte sind Standardwerte).
filter options… ⇒ Optionen filtern…
Custom ⇒ Benutzerdefiniert
invalid ({0}) ⇒ ungültig ({0})
(default) ⇒ (Standard)
Back to the default ⇒ Zurück zum Standard
Sandbox option #{0} (value {1}) is not known to this version – kept as it is. ⇒ Sandbox-Option #{0} (Wert {1}) ist dieser Version nicht bekannt – bleibt unverändert.
Sandbox options ⇒ Sandbox-Optionen
The game stores only the options that differ from its defaults, as one code. Preset: {0}. Changing an option here switches the preset to "Custom" (the game then reads exactly this code). ⇒ Das Spiel speichert nur die Optionen, die von den Standardwerten abweichen, als einen Code. Voreinstellung: {0}. Wenn du hier eine Option änderst, wechselt die Voreinstellung auf "Benutzerdefiniert" (das Spiel liest dann genau diesen Code).
The stored code is not in the game's format ("A" followed by groups of three letters) – saving a change here replaces it. ⇒ Der gespeicherte Code hat nicht das Format des Spiels ("A" gefolgt von Dreiergruppen aus Buchstaben) – eine hier gespeicherte Änderung ersetzt ihn.
Code ⇒ Code
only changed ⇒ nur geänderte
stored ⇒ gespeichert
`);
