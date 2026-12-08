'use strict';
/* German UI texts – part 2: world tools (search, heat maps, containers), schematics, trim, history, item ids,
   players & claims, kits, 3D viewer. */
I18N.addText('de', String.raw`
// ── 3D viewer ──
WebGL is not available in this browser. ⇒ WebGL ist in diesem Browser nicht verfügbar.
glTF binary (.glb) – Blender, Unity, Godot, web ⇒ glTF binär (.glb) – Blender, Unity, Godot, Web
Wavefront OBJ + MTL (.zip) ⇒ Wavefront OBJ + MTL (.zip)
PLY with vertex colours (.ply) ⇒ PLY mit Vertex-Farben (.ply)
this chunk only ⇒ nur dieser Chunk
3 × 3 chunks ⇒ 3 × 3 Chunks
5 × 5 chunks ⇒ 5 × 5 Chunks
7 × 7 chunks ⇒ 7 × 7 Chunks
🖱 View only ⇒ 🖱 Nur ansehen
＋ Add block ⇒ ＋ Block hinzufügen
✕ Remove ⇒ ✕ Entfernen
🖌 Paint (replace) ⇒ 🖌 Malen (ersetzen)
▦ Fill box ⇒ ▦ Quader füllen
⊙ Pick type ⇒ ⊙ Typ aufnehmen
⬚ Select area ⇒ ⬚ Bereich wählen
🔍 Inspect ⇒ 🔍 Untersuchen
search block name… ⇒ Blockname suchen…
no block selected ⇒ kein Block gewählt
replace everything ⇒ alles ersetzen
only fill empty space ⇒ nur leeren Raum füllen
only replace existing blocks ⇒ nur vorhandene Blöcke ersetzen
Write changes to save ⇒ Änderungen in den Spielstand schreiben
↶ Undo ⇒ ↶ Rückgängig
Discard all ⇒ Alle verwerfen
Edit blocks ⇒ Blöcke bearbeiten
Block to place ⇒ Zu platzierender Block
Fill box mode ⇒ Quader-Füllmodus
Clear selection ⇒ Auswahl aufheben
Copy selection → schematic… ⇒ Auswahl kopieren → Schematic…
Click a block face to edit. Left-drag still orbits. Changes are previewed here and only written when you press "Write changes". The game / server must be stopped. Chests, lamps, doors and other multi-part or tile-entity blocks cannot be placed from scratch – copy them with schematics. ⇒ Klicke auf eine Blockfläche zum Bearbeiten. Mit gedrückter linker Maustaste ziehen dreht weiterhin die Ansicht. Änderungen werden hier nur als Vorschau gezeigt und erst geschrieben, wenn du "Änderungen in den Spielstand schreiben" drückst. Das Spiel / der Server muss gestoppt sein. Truhen, Lampen, Türen und andere mehrteilige Blöcke oder Tile-Entity-Blöcke lassen sich nicht neu platzieren – kopiere sie mit Schematics.
air (erase) ⇒ Luft (löschen)
— air (erase) — ⇒ — Luft (löschen) —
{0}  (id {1}) ⇒ {0}  (ID {1})
{0} pending edit operation(s) – not saved yet ⇒ {0} ausstehende Änderung(en) – noch nicht gespeichert
no pending edits ⇒ keine ausstehenden Änderungen
selection: x {0}…{1}  y {2}…{3}  z {4}…{5}  ({6} blocks) ⇒ Auswahl: x {0}…{1}  y {2}…{3}  z {4}…{5}  ({6} Blöcke)
click the opposite corner… ⇒ klicke auf die gegenüberliegende Ecke…
(copy only) ⇒ (nur kopierbar)
… refine the search ⇒ … Suche verfeinern
{0} cannot be placed from scratch (multi-part block or needs a tile entity) – use schematics to copy it. ⇒ {0} lässt sich nicht neu platzieren (mehrteiliger Block oder braucht eine Tile-Entity) – kopiere ihn mit Schematics.
Select an area first (tool "Select area", click two corners). ⇒ Wähle zuerst einen Bereich (Werkzeug "Bereich wählen", zwei Ecken anklicken).
Schematic tools are not available. ⇒ Schematic-Werkzeuge sind nicht verfügbar.
Choose a block to place first (search above). ⇒ Wähle zuerst einen Block zum Platzieren (oben suchen).
Block {0}, {1}, {2} ⇒ Block {0}, {1}, {2}
Hide blocks or move the clipping planes to reach what is underground – or pick any layer from the list below. ⇒ Blende Blöcke aus oder verschiebe die Schnittebenen, um an Unterirdisches zu kommen – oder wähle eine beliebige Schicht aus der Liste unten.
3D chunk viewer ⇒ 3D-Chunk-Betrachter
Close (Esc) ⇒ Schließen (Esc)
{0} · chunk ({1}, {2}) ⇒ {0} · Chunk ({1}, {2})
Area to load ⇒ Zu ladender Bereich
Hide natural terrain (terr* blocks) – shows only built things ⇒ Natürliches Gelände (terr*-Blöcke) ausblenden – zeigt nur Gebautes
Clipping planes ⇒ Schnittebenen
Reset clipping ⇒ Schnitt zurücksetzen
Reset view ⇒ Ansicht zurücksetzen
Export this view as a 3D model ⇒ Diese Ansicht als 3D-Modell exportieren
⬇ Export ⇒ ⬇ Exportieren
Exports exactly what you see (clipping, hidden blocks, area). One material per block type, 1 unit = 1 block, Y up, centred on the loaded area. ⇒ Exportiert genau das, was du siehst (Schnitt, ausgeblendete Blöcke, Bereich). Ein Material pro Blocktyp, 1 Einheit = 1 Block, Y nach oben, zentriert auf den geladenen Bereich.
Blocks (click to hide / show) ⇒ Blöcke (Klick zum Aus-/Einblenden)
Left-drag: orbit · right-drag / shift-drag: pan · wheel: zoom. Cut faces are closed automatically. ⇒ Links ziehen: drehen · rechts / Shift ziehen: verschieben · Mausrad: Zoom. Schnittflächen werden automatisch geschlossen.
{0} chunk(s) · {1}×{2} blocks · top y={3} ⇒ {0} Chunk(s) · {1}×{2} Blöcke · oberstes y={3}
Nothing to export – with the current clipping and filters no blocks are visible. ⇒ Nichts zu exportieren – mit dem aktuellen Schnitt und den Filtern ist kein Block sichtbar.
exporting… ⇒ exportiere…
exported {0} quads, {1} materials ⇒ {0} Quads exportiert, {1} Materialien
Exported {0} faces in {1} materials ({2}). ⇒ {0} Flächen in {1} Materialien exportiert ({2}).
Block list: {0} ⇒ Blockliste: {0}
3D load failed: {0} ⇒ 3D-Laden fehlgeschlagen: {0}

// ── world tools ──
The game / server is running – stop it first (or tick "allow writes while game runs"). ⇒ Das Spiel / der Server läuft – beende es zuerst (oder setze das Häkchen "Schreiben erlauben, während das Spiel läuft").
World tools ⇒ Welt-Werkzeuge
Tools that work on the whole world: search, statistics, container editing, schematics, trimming, history and players/claims. Write operations make a backup of every file they touch first. ⇒ Werkzeuge für die ganze Welt: Suche, Statistik, Behälter bearbeiten, Schematics, Trimmen, Verlauf und Spieler/Claims. Schreibvorgänge sichern zuerst jede Datei, die sie anfassen.
Indexing the world… ⇒ Welt wird indiziert…
Indexing the world… {0}/{1} region files ⇒ Welt wird indiziert… {0}/{1} Regionsdateien
Indexing failed: {0} ⇒ Indizierung fehlgeschlagen: {0}
Show this region in the region view ⇒ Diese Region in der Regionsansicht zeigen
🔍 Search & statistics ⇒ 🔍 Suche & Statistik
chunks in {0} regions ⇒ Chunks in {0} Regionen
storage containers ({0} with items) ⇒ Lagerbehälter ({0} mit Items)
tile entities ⇒ Tile-Entities
zombies / animals / loot bags in chunks ⇒ Zombies / Tiere / Beutesäcke in Chunks
{0} chunk(s) contain tile entities that cannot be split (vending machines, generators…) – their containers are not listed. {1} damaged chunk(s) skipped. Indexed in {2} s. ⇒ {0} Chunk(s) enthalten Tile-Entities, die sich nicht aufteilen lassen (Verkaufsautomaten, Generatoren…) – ihre Behälter werden nicht aufgelistet. {1} beschädigte(r) Chunk(s) übersprungen. Indiziert in {2} s.
an item (in containers, players, vehicles) ⇒ ein Item (in Behältern, bei Spielern, in Fahrzeugen)
a block type ⇒ ein Blocktyp
a container type / loot list ⇒ ein Behältertyp / eine Beuteliste
zombies / animals ⇒ Zombies / Tiere
part of a name, e.g. ammo9mm, gunPistol, cntSafe, terrStone, zombieBoe ⇒ Teil eines Namens, z. B. ammo9mm, gunPistol, cntSafe, terrStone, zombieBoe
Searching… ⇒ Suche läuft…
Find anything ⇒ Alles finden
Find ⇒ Finden
Search ⇒ Suchen
🌡 Show as heat map ⇒ 🌡 Als Heatmap zeigen
Heat maps ⇒ Heatmaps
Where players built / terrain mass ⇒ Wo Spieler gebaut haben / Geländemasse
Containers ⇒ Behälter
Tile entities ⇒ Tile-Entities
Creatures ⇒ Kreaturen
Trees (tree farms = hot spots) ⇒ Bäume (Baumfarmen = Hotspots)
Planted trees (player tree farms) ⇒ Gepflanzte Bäume (Baumfarmen der Spieler)
Most common ⇒ Am häufigsten
Blocks ⇒ Blöcke
Items inside containers ⇒ Items in Behältern
Class ⇒ Klasse
Type a name first. ⇒ Gib zuerst einen Namen ein.
Open / edit ⇒ Öffnen / bearbeiten
{0} container(s) hold a matching item; {1} player / vehicle / drone inventories. ⇒ {0} Behälter enthalten ein passendes Item; {1} Spieler- / Fahrzeug- / Drohneninventare.
{0} container(s) hold a matching item (first 500 shown); {1} player / vehicle / drone inventories. ⇒ {0} Behälter enthalten ein passendes Item (die ersten 500 werden gezeigt); {1} Spieler- / Fahrzeug- / Drohneninventare.
Players, vehicles & drones ⇒ Spieler, Fahrzeuge & Drohnen
Where ⇒ Wo
Items ⇒ Items
Container ⇒ Behälter
Loot list ⇒ Beuteliste
Matches ⇒ Treffer
Nothing found. ⇒ Nichts gefunden.
{0} matching block type(s) in {1} chunk(s). ⇒ {0} passende(r) Blocktyp(en) in {1} Chunk(s).
Chunks with the most (centre of chunk) ⇒ Chunks mit den meisten (Chunk-Mitte)
Chunk ⇒ Chunk
Matching blocks ⇒ Passende Blöcke
{0} matching container(s). ⇒ {0} passende Behälter.
{0} matching container(s) (first 500 shown). ⇒ {0} passende Behälter (die ersten 500 werden gezeigt).
Filled ⇒ Gefüllt
player placed ⇒ vom Spieler platziert
looted / touched ⇒ geplündert / berührt
{0} creature(s) saved inside chunks (roaming zombies of the current horde/spawner are not stored there). ⇒ {0} Kreatur(en) in Chunks gespeichert (umherziehende Zombies der aktuellen Horde / des Spawners werden dort nicht gespeichert).
hover the map ⇒ fahre über die Karte
chunk {0}, {1}  ·  blocks x {2}…{3}, z {4}…{5}  ·  {6} ⇒ Chunk {0}, {1}  ·  Blöcke x {2}…{3}, z {4}…{5}  ·  {6}
nothing ⇒ nichts
blocks per chunk ⇒ Blöcke pro Chunk
matching blocks ⇒ passende Blöcke
containers ⇒ Behälter
tile entities ⇒ Tile-Entities
creatures ⇒ Kreaturen
tree blocks per chunk ⇒ Baumblöcke pro Chunk
player-planted tree blocks per chunk ⇒ von Spielern gepflanzte Baumblöcke pro Chunk
matching items in containers ⇒ passende Items in Behältern
Heat map: {0} ⇒ Heatmap: {0}
Heat map: blocks per chunk ⇒ Heatmap: Blöcke pro Chunk
Heat map: matching blocks ⇒ Heatmap: passende Blöcke
Heat map: containers ⇒ Heatmap: Behälter
Heat map: tile entities ⇒ Heatmap: Tile-Entities
Heat map: creatures ⇒ Heatmap: Kreaturen
Heat map: tree blocks per chunk ⇒ Heatmap: Baumblöcke pro Chunk
Heat map: player-planted tree blocks per chunk ⇒ Heatmap: von Spielern gepflanzte Baumblöcke pro Chunk
Heat map: matching items in containers ⇒ Heatmap: passende Items in Behältern
Heat map: {0} "{1}" ⇒ Heatmap: {0} "{1}"
{0} in total · strongest chunk {1} · logarithmic colour scale (blue = few, red = many) · click a chunk to open its region ⇒ {0} insgesamt · stärkster Chunk {1} · logarithmische Farbskala (blau = wenige, rot = viele) · Klick auf einen Chunk öffnet seine Region
Slot {0} ⇒ Slot {0}
{0} at {1}, {2}, {3} · {4}×{5} slots · ⇒ {0} bei {1}, {2}, {3} · {4}×{5} Slots ·
placed by a player ⇒ vom Spieler platziert
loot already rolled / touched ⇒ Beute bereits ausgewürfelt / berührt
untouched loot container (the game rolls loot when first opened) ⇒ unberührter Beutebehälter (das Spiel würfelt die Beute beim ersten Öffnen aus)
Lock, password, owner and block state of this container ⇒ Sperre, Passwort, Besitzer und Blockzustand dieses Behälters
Lock / owner / block… ⇒ Sperre / Besitzer / Block…
Export kit… ⇒ Kit exportieren…
Revert ⇒ Zurücksetzen
Empties the container and marks it untouched – new loot is rolled the next time somebody opens it ⇒ Leert den Behälter und markiert ihn als unberührt – neue Beute wird beim nächsten Öffnen ausgewürfelt
Reset loot (re-roll) ⇒ Beute zurücksetzen (neu auswürfeln)
Save container ⇒ Behälter speichern
Container editor ⇒ Behälter-Editor

blocks ⇒ Blöcke
Table: ⇒ Tabelle:
players ⇒ Spieler
vehicles ⇒ Fahrzeuge
drones ⇒ Drohnen
to ⇒ an
X to ⇒ X bis
Y to ⇒ Y bis
Z to ⇒ Z bis
X ⇒ X
Y ⇒ Y
Z ⇒ Z

// ── schematics ──
🏗 Copy & paste builds ⇒ 🏗 Bauwerke kopieren & einfügen
Copy any box of the world (blocks, containers with their contents, lamps, …) into a schematic and paste it somewhere else – in this save or, after opening another save, in a different one. Blocks are stored by name, so the two saves only need to know the same blocks. Rotation is not supported (block orientations are shape specific). Close the game first. ⇒ Kopiere einen beliebigen Quader der Welt (Blöcke, Behälter samt Inhalt, Lampen, …) in ein Schematic und füge ihn woanders wieder ein – in diesem Spielstand oder, nach dem Öffnen eines anderen Spielstands, in einem anderen. Blöcke werden per Name gespeichert, beide Spielstände müssen also nur dieselben Blöcke kennen. Drehen wird nicht unterstützt (Blockausrichtungen sind formabhängig). Schließe zuerst das Spiel.
Copy from this world ⇒ Aus dieser Welt kopieren
✓ Corners taken from your selection in the 3D viewer. ⇒ ✓ Ecken aus deiner Auswahl im 3D-Betrachter übernommen.
name, e.g. my-base ⇒ Name, z. B. meine-basis
{0} × {1} × {2} = {3} blocks ⇒ {0} × {1} × {2} = {3} Blöcke
… around a player ⇒ … um einen Spieler
X from ⇒ X von
Y from ⇒ Y von
Z from ⇒ Z von
Give the schematic a name. ⇒ Gib dem Schematic einen Namen.
Copy into library ⇒ In Bibliothek kopieren
Tip: in the 3D viewer pick the tool "Select area", click two opposite corners, then "Copy selection → schematic…". ⇒ Tipp: Wähle im 3D-Betrachter das Werkzeug "Bereich wählen", klicke zwei gegenüberliegende Ecken an und dann "Auswahl kopieren → Schematic…".
Library ⇒ Bibliothek
No schematics yet. ⇒ Noch keine Schematics.
Size ⇒ Größe
From ⇒ Von
Created ⇒ Erstellt
Paste… ⇒ Einfügen…
⬆ Import .sdschem file… ⇒ ⬆ .sdschem-Datei importieren…
Delete schematic "{0}"? ⇒ Schematic "{0}" löschen?
The file is removed from the library. ⇒ Die Datei wird aus der Bibliothek entfernt.
Choose the position of the schematic's lowest north-west corner (x, y, z). ⇒ Wähle die Position der untersten Nordwest-Ecke des Schematics (x, y, z).
… at a player ⇒ … bei einem Spieler
Empty spaces of the schematic also remove existing blocks (cuts the shape out of the terrain) ⇒ Leere Stellen des Schematics entfernen auch vorhandene Blöcke (schneidet die Form aus dem Gelände)
{0}\n{1} position(s) cannot be written. ⇒ {0}\n{1} Position(en) können nicht geschrieben werden.
Paste "{0}"? ⇒ "{0}" einfügen?
Existing blocks in the target area are replaced. Every changed region file is backed up first (Backups dialog). ⇒ Vorhandene Blöcke im Zielbereich werden ersetzt. Jede geänderte Regionsdatei wird zuerst gesichert (Dialog "Backups").
Paste ⇒ Einfügen
Paste now ⇒ Jetzt einfügen
Paste "{0}" ⇒ "{0}" einfügen
{0} × {1} × {2} blocks, {3} placed, {4} tile entities. ⇒ {0} × {1} × {2} Blöcke, {3} platziert, {4} Tile-Entities.

// ── trim ──
player / spawn / bed ⇒ Spieler / Spawn / Bett
land claim ⇒ Landclaim
vehicle / drone ⇒ Fahrzeug / Drohne
power grid ⇒ Stromnetz
player-owned storage ⇒ Spieler-Lager
constructions outside POIs ⇒ Bauwerke außerhalb von POIs
protected rectangle ⇒ geschütztes Rechteck
POI (kept) ⇒ POI (behalten)
✂ Trim & reset ⇒ ✂ Trimmen & zurücksetzen
A region file stores every chunk that was ever loaded – also the ones you only ran past. Chunks nobody changed are regenerated identically from the world seed, so removing them is lossless; it also resets looted containers and wrecked POIs in those chunks. Everything near players, claims, vehicles, the power grid, player-owned storage and constructions outside POIs is kept. Close the game first and check the preview before applying. ⇒ Eine Regionsdatei speichert jeden Chunk, der je geladen wurde – auch die, an denen du nur vorbeigelaufen bist. Chunks, die niemand verändert hat, werden aus dem Welt-Seed identisch neu erzeugt; sie zu entfernen ist daher verlustfrei und setzt zugleich geplünderte Behälter und zerstörte POIs in diesen Chunks zurück. Alles in der Nähe von Spielern, Claims, Fahrzeugen, dem Stromnetz, Spieler-Lagern und Bauwerken außerhalb von POIs bleibt erhalten. Schließe zuerst das Spiel und prüfe die Vorschau, bevor du anwendest.
What to keep ⇒ Was behalten werden soll
Players: positions, spawn points, beds, backpacks ⇒ Spieler: Positionen, Spawnpunkte, Betten, Rucksäcke
Land claims ⇒ Landclaims
Vehicles & drones ⇒ Fahrzeuge & Drohnen
Power grid ⇒ Stromnetz
Player-owned storage ⇒ Spieler-Lager
Constructions outside POIs (players built there) ⇒ Bauwerke außerhalb von POIs (dort haben Spieler gebaut)
Also keep all POI chunks (no POI reset) ⇒ Auch alle POI-Chunks behalten (kein POI-Reset)
Safety radius (chunks, 1 chunk = 16 blocks) ⇒ Sicherheitsradius (Chunks, 1 Chunk = 16 Blöcke)
Radius around land claims ⇒ Radius um Landclaims
Built blocks that count as a construction ⇒ Gebaute Blöcke, die als Bauwerk zählen
Protected rectangles (block coordinates) ⇒ Geschützte Rechtecke (Blockkoordinaten)
Preview what would be removed ⇒ Vorschau, was entfernt würde
Reset an area / POI ⇒ Bereich / POI zurücksetzen
Pick a POI or type coordinates. "Reset loot" empties all non-player containers and marks them untouched (new loot is rolled when opened). "Reset area" deletes the chunks, so terrain, POI, loot and sleeper zombies are regenerated by the game – player builds in the area are lost. ⇒ Wähle einen POI oder gib Koordinaten ein. "Beute zurücksetzen" leert alle Behälter, die nicht von Spielern stammen, und markiert sie als unberührt (neue Beute wird beim Öffnen ausgewürfelt). "Bereich zurücksetzen" löscht die Chunks, sodass Gelände, POI, Beute und Schläfer-Zombies vom Spiel neu erzeugt werden – Bauwerke von Spielern in diesem Bereich gehen verloren.
… choose a POI ⇒ … POI wählen
Reset loot in this area? ⇒ Beute in diesem Bereich zurücksetzen?
All loot containers (not player-placed ones) between the corners are emptied and marked untouched. ⇒ Alle Beutebehälter (keine vom Spieler platzierten) zwischen den Ecken werden geleert und als unberührt markiert.
Reset loot ⇒ Beute zurücksetzen
Reset this area completely? ⇒ Diesen Bereich komplett zurücksetzen?
The chunks in the rectangle are deleted. The game regenerates terrain, the POI and its loot the next time somebody gets near. Everything players built there is gone. A backup of every changed region file is kept. ⇒ Die Chunks im Rechteck werden gelöscht. Das Spiel erzeugt Gelände, den POI und seine Beute neu, sobald jemand in die Nähe kommt. Alles, was Spieler dort gebaut haben, ist weg. Von jeder geänderten Regionsdatei bleibt ein Backup erhalten.
Reset area ⇒ Bereich zurücksetzen
Reset area (delete chunks) ⇒ Bereich zurücksetzen (Chunks löschen)
{0}  ({1}, {2}) ⇒ {0}  ({1}, {2})
Damaged chunks ⇒ Beschädigte Chunks
Removes every chunk that fails the game's own checks from all region files. The game regenerates natural terrain there (builds in those chunks are lost). To keep builds try "Recover damaged chunks from .bak" in the region file first. ⇒ Entfernt jeden Chunk, der die Prüfungen des Spiels nicht besteht, aus allen Regionsdateien. Das Spiel erzeugt dort natürliches Gelände neu (Bauwerke in diesen Chunks gehen verloren). Um Bauwerke zu behalten, versuche zuerst "Beschädigte Chunks aus .bak wiederherstellen" in der Regionsdatei.
Remove all damaged chunks? ⇒ Alle beschädigten Chunks entfernen?
Every region file with damaged chunks is rewritten without them (backup first). ⇒ Jede Regionsdatei mit beschädigten Chunks wird ohne diese neu geschrieben (zuerst Backup).
Remove all damaged chunks ⇒ Alle beschädigten Chunks entfernen
Calculating… ⇒ Berechne…
Indexing the world… {0}/{1} ⇒ Welt wird indiziert… {0}/{1}
chunk {0}, {1} (blocks {2}…, {3}…) – {4} ⇒ Chunk {0}, {1} (Blöcke {2}…, {3}…) – {4}
not saved ⇒ nicht gespeichert
would be removed ⇒ würde entfernt
kept: {0} ⇒ behalten: {0}
chunks stored ⇒ Chunks gespeichert
chunk data (compressed) ⇒ Chunk-Daten (komprimiert)
removed (POI, resets) ⇒ entfernt (POI, Zurücksetzen)
POI outline ⇒ POI-Umriss
Remove {0} chunks? ⇒ {0} Chunks entfernen?
About {0} of chunk data is deleted. The game regenerates them (also resetting loot and POIs there). Every changed region file is backed up first; the Backups dialog can restore them. ⇒ Etwa {0} an Chunk-Daten werden gelöscht. Das Spiel erzeugt sie neu (setzt dort auch Beute und POIs zurück). Jede geänderte Regionsdatei wird zuerst gesichert; über den Dialog "Backups" lassen sie sich wiederherstellen.
Remove chunks ⇒ Chunks entfernen
Remove {0} chunks… ⇒ {0} Chunks entfernen…

// ── history ──
automatic snapshot ⇒ automatischer Snapshot
manual snapshot ⇒ manueller Snapshot
block editor ⇒ Block-Editor
schematic paste ⇒ Schematic eingefügt
world trim ⇒ Welt getrimmt
loot reset ⇒ Beute zurückgesetzt
container edit ⇒ Behälter bearbeitet
removed damaged chunks ⇒ beschädigte Chunks entfernt
history restore ⇒ Verlauf-Wiederherstellung
history restore (chunks) ⇒ Verlauf-Wiederherstellung (Chunks)
history restore (player) ⇒ Verlauf-Wiederherstellung (Spieler)
item id repair ⇒ Item-ID-Reparatur
🕘 History & restore ⇒ 🕘 Verlauf & Wiederherstellung
Every change SaveDoctor makes first copies the old file here, and "Snapshot backup" zips the whole save. Pick any entry to see what is different from the current save and restore single files, single chunks or a single player's items / position. ⇒ Jede Änderung von SaveDoctor kopiert zuerst die alte Datei hierher, und "Snapshot-Backup" zippt den ganzen Spielstand. Wähle einen Eintrag, um zu sehen, was sich gegenüber dem aktuellen Spielstand unterscheidet, und stelle einzelne Dateien, einzelne Chunks oder die Items / Position eines einzelnen Spielers wieder her.
Automatic snapshots ⇒ Automatische Snapshots
Zip the whole save when I open it, at most every ⇒ Den ganzen Spielstand beim Öffnen zippen, höchstens alle
hours – keep the newest ⇒ Stunden – die neuesten behalten
Snapshot created ({0} files, {1}). ⇒ Snapshot erstellt ({0} Dateien, {1}).
Snapshot created ({0} files, {1}) ⇒ Snapshot erstellt ({0} Dateien, {1})
Snapshot now ⇒ Jetzt Snapshot erstellen
No automatic snapshot is taken while the game runs (the files may be half written). Stored in {0} ⇒ Während das Spiel läuft, wird kein automatischer Snapshot erstellt (die Dateien könnten halb geschrieben sein). Gespeichert in {0}
No backups yet. ⇒ Noch keine Backups.
Timeline ⇒ Zeitverlauf
When ⇒ Wann
Type ⇒ Typ
Reason ⇒ Grund
Files ⇒ Dateien
Size ⇒ Größe
full snapshot ⇒ vollständiger Snapshot
changed files ⇒ geänderte Dateien
Compare with now ⇒ Mit jetzt vergleichen
Comparing… ⇒ Vergleiche…
Differences: {0} → now ⇒ Unterschiede: {0} → jetzt
Differences: {0} ⇒ Unterschiede: {0}
kept: ⇒ behalten:
Identical – nothing in the save differs from this backup. ⇒ Identisch – nichts im Spielstand unterscheidet sich von diesem Backup.
new since then ⇒ seitdem neu
deleted since then ⇒ seitdem gelöscht
What ⇒ Was
Then ⇒ Damals
Now ⇒ Jetzt
Chunks… ⇒ Chunks…
Put the toolbelt, backpack and equipment of that time back ⇒ Werkzeugleiste, Rucksack und Ausrüstung von damals zurücklegen
Move the player back to where he / she was ⇒ Den Spieler dorthin zurückversetzen, wo er / sie war
Replace the live file with this version ⇒ Die aktive Datei durch diese Version ersetzen
Restore file ⇒ Datei wiederherstellen
This file did not exist in the backup. It will be removed (a backup of the current file is made first). ⇒ Diese Datei existierte im Backup nicht. Sie wird entfernt (zuvor wird ein Backup der aktuellen Datei angelegt).
The live file is replaced by the version from the backup (a backup of the current file is made first). ⇒ Die aktive Datei wird durch die Version aus dem Backup ersetzt (zuvor wird ein Backup der aktuellen Datei angelegt).
Restore items? ⇒ Items wiederherstellen?
Restore position? ⇒ Position wiederherstellen?
Toolbelt, backpack and equipment of {0} are replaced by the values from the backup. Everything else stays as it is. (Backup first.) ⇒ Werkzeugleiste, Rucksack und Ausrüstung von {0} werden durch die Werte aus dem Backup ersetzt. Alles andere bleibt, wie es ist. (Zuerst Backup.)
The position of {0} are replaced by the values from the backup. Everything else stays as it is. (Backup first.) ⇒ Die Position von {0} wird durch die Werte aus dem Backup ersetzt. Alles andere bleibt, wie es ist. (Zuerst Backup.)
click chunks to select them ⇒ Chunks anklicken, um sie zu wählen
chunk {0}, {1}: {2} · {3} blocks differ ⇒ Chunk {0}, {1}: {2} · {3} Blöcke unterscheiden sich
chunk {0}, {1}: {2} ⇒ Chunk {0}, {1}: {2}
new since then (restoring removes it) ⇒ seitdem neu (Wiederherstellen entfernt ihn)
Select all ⇒ Alle auswählen
Select none ⇒ Keine auswählen
Restore {0} chunk(s)? ⇒ {0} Chunk(s) wiederherstellen?
The selected chunks are put back exactly as they were in the backup; everything else in the region file stays. (Backup of the region file first.) ⇒ Die gewählten Chunks werden genau so zurückgelegt, wie sie im Backup waren; alles andere in der Regionsdatei bleibt. (Zuerst Backup der Regionsdatei.)
Restore chunks ⇒ Chunks wiederherstellen
Restore {0} selected chunk(s) ⇒ {0} gewählte(n) Chunk(s) wiederherstellen
{0} chunk(s) differ from {1}. {2} chunks then, {3} now. ⇒ {0} Chunk(s) unterscheiden sich von {1}. {2} Chunks damals, {3} jetzt.

// ── item ids ──
players (toolbelt, backpack, equipment, crafting queue) ⇒ Spieler (Werkzeugleiste, Rucksack, Ausrüstung, Herstellungswarteschlange)
vehicles (cargo, installed item) ⇒ Fahrzeuge (Fracht, eingebautes Item)
storage containers ⇒ Lagerbehälter
vending machines / trader stock ⇒ Verkaufsautomaten / Händlerbestand
workstations, forges, collectors ⇒ Werkbänke, Schmieden, Sammler
dropped items, loot bags, backpacks, trader NPCs ⇒ fallengelassene Items, Beutesäcke, Rucksäcke, Händler-NPCs
🔀 Item IDs ⇒ 🔀 Item-IDs
The game stores every item as a number; {0} says which name belongs to which number. When a mod is added and the table is rewritten with different numbers, items in inventories, chests and vehicles silently turn into other items (two items "swap"). ⇒ Das Spiel speichert jedes Item als Zahl; {0} legt fest, welcher Name zu welcher Zahl gehört. Wird eine Mod hinzugefügt und die Tabelle mit anderen Zahlen neu geschrieben, verwandeln sich Items in Inventaren, Truhen und Fahrzeugen unbemerkt in andere Items (zwei Items "vertauschen" sich).
Compare the table with an older copy to see exactly what moved, then repair it: the table is put right and every stored item is converted by name. Stop the game first – and keep the automatic backup / snapshot. ⇒ Vergleiche die Tabelle mit einer älteren Kopie, um genau zu sehen, was sich verschoben hat, und repariere sie dann: Die Tabelle wird korrigiert und jedes gespeicherte Item wird über seinen Namen umgewandelt. Beende zuerst das Spiel – und behalte das automatische Backup / den Snapshot.
1 · What changed? ⇒ 1 · Was hat sich geändert?
2 · Repair ⇒ 2 · Reparieren
{0} · {1} ⇒ {0} · {1}
no backup contains this table yet ⇒ noch kein Backup enthält diese Tabelle
item ids (itemmappings.nim) ⇒ Item-IDs (itemmappings.nim)
block ids (blockmappings.nim) ⇒ Block-IDs (blockmappings.nim)
or the full path of any *.nim file, e.g. a copy from before the mod was added ⇒ oder der vollständige Pfad einer beliebigen *.nim-Datei, z. B. einer Kopie von vor dem Hinzufügen der Mod
compare with: ⇒ vergleichen mit:
Compare ⇒ Vergleichen
Backups come from SaveDoctor (every write is backed up) and from snapshots; the game's own .bak is listed when it exists. ⇒ Backups stammen von SaveDoctor (jeder Schreibvorgang wird gesichert) und aus Snapshots; die eigene .bak des Spiels wird aufgeführt, wenn sie existiert.
Pick a backup (or a file) to compare with. ⇒ Wähle ein Backup (oder eine Datei) zum Vergleichen.
entries then ⇒ Einträge damals
entries now ⇒ Einträge jetzt
names with a different id ⇒ Namen mit anderer ID
new names ⇒ neue Namen
names gone ⇒ entfallene Namen
The tables are identical in every name and id. ⇒ Die Tabellen sind in jedem Namen und jeder ID identisch.
{0} pair(s) of names exchanged their ids: ⇒ {0} Namenspaar(e) haben ihre IDs getauscht:
{0} new name(s) sit on an id that used to belong to another item: ⇒ {0} neue(r) Name(n) liegen auf einer ID, die früher einem anderen Item gehörte:
{0} took id {1} (was {2}) ⇒ {0} übernahm ID {1} (war {2})
Same name, different id ⇒ Gleicher Name, andere ID
Id then ⇒ ID damals
Id now ⇒ ID jetzt
The old id is now used by ⇒ Die alte ID wird jetzt verwendet von
… and {0} more ⇒ … und {0} weitere
{0} new name(s) ⇒ {0} neue(r) Name(n)
{0} name(s) that only existed then ⇒ {0} Name(n), die es nur damals gab
replaced {0} ⇒ ersetzte {0}
id now used by {0} ⇒ ID jetzt verwendet von {0}
Repair using this table… ⇒ Mit dieser Tabelle reparieren…
The OLD table is right ⇒ Die ALTE Tabelle ist richtig
Put the old table back (names that only the new table has keep working) and convert every stored item from the current numbers to the old ones. Use this when the game has been running with the wrong table. ⇒ Die alte Tabelle zurücklegen (Namen, die nur die neue Tabelle hat, funktionieren weiter) und jedes gespeicherte Item von den aktuellen Zahlen auf die alten umwandeln. Nutze das, wenn das Spiel mit der falschen Tabelle gelaufen ist.
The CURRENT table is right ⇒ Die AKTUELLE Tabelle ist richtig
Leave the table alone and convert stored items that were written with the old table to the current numbers. Use this when you already fixed the table by hand. ⇒ Die Tabelle unangetastet lassen und gespeicherte Items, die mit der alten Tabelle geschrieben wurden, auf die aktuellen Zahlen umwandeln. Nutze das, wenn du die Tabelle schon von Hand korrigiert hast.
Swap two items by hand ⇒ Zwei Items von Hand tauschen
Exchange the ids of two items (type a name or an id such as 65537) in the table and in every stored item – no backup needed. ⇒ Die IDs zweier Items tauschen (Name oder ID wie 65537 eingeben) – in der Tabelle und in jedem gespeicherten Item. Kein Backup nötig.
Old table from: ⇒ Alte Tabelle aus:
(the backup from BEFORE the table went wrong) ⇒ (das Backup von VOR dem Fehler der Tabelle)
(the table the stored items were written with) ⇒ (die Tabelle, mit der die gespeicherten Items geschrieben wurden)
Swap ⇒ Tauschen
item name or id ⇒ Itemname oder ID
rewrite itemmappings.nim ⇒ itemmappings.nim neu schreiben
convert stored items ⇒ gespeicherte Items umwandeln
vehicles & drones ⇒ Fahrzeuge & Drohnen
world (containers, vending machines, workstations, loot, dropped items) ⇒ Welt (Behälter, Verkaufsautomaten, Werkbänke, Beute, fallengelassene Items)
Only touch files written after (optional): ⇒ Nur Dateien anfassen, die danach geschrieben wurden (optional):
Player files, vehicles.dat, drones.dat and region files older than this are left alone. Regions are judged by their file time, so this is a rough filter. ⇒ Spielerdateien, vehicles.dat, drones.dat und Regionsdateien, die älter sind, bleiben unberührt. Regionen werden nach ihrer Dateizeit beurteilt, daher ist das ein grober Filter.
Preview (changes nothing) ⇒ Vorschau (ändert nichts)
Repair now ⇒ Jetzt reparieren
zip the whole save first ⇒ zuerst den ganzen Spielstand zippen
Pick the old table first. ⇒ Wähle zuerst die alte Tabelle.
Enter the two items (name or id). ⇒ Gib die beiden Items ein (Name oder ID).
Working out the plan… ⇒ Plan wird erstellt…
{0} item name(s) get a different id ⇒ {0} Itemname(n) bekommen eine andere ID
; itemmappings.nim is rewritten ({0} entries) ⇒ ; itemmappings.nim wird neu geschrieben ({0} Einträge)
; stored items in the selected parts of the save are converted. ⇒ ; gespeicherte Items in den gewählten Teilen des Spielstands werden umgewandelt.
\n\nEvery file is backed up first. Make sure the game / server is stopped. ⇒ \n\nJede Datei wird zuerst gesichert. Stelle sicher, dass das Spiel / der Server gestoppt ist.
\nA full snapshot is created before anything is changed. ⇒ \nVor jeder Änderung wird ein vollständiger Snapshot erstellt.
Repair the item ids? ⇒ Die Item-IDs reparieren?
Repair ⇒ Reparieren
Creating a snapshot… ⇒ Snapshot wird erstellt…
Snapshot created ({0} files). ⇒ Snapshot erstellt ({0} Dateien).
Repairing ⇒ Repariere
Scanning ⇒ Durchsuche
{0} {1}/{2} region files ⇒ {0} {1}/{2} Regionsdateien
Item ids repaired. ⇒ Item-IDs repariert.
Done ⇒ Fertig
names change id ⇒ Namen ändern ihre ID
item values rewritten ⇒ Itemwerte umgeschrieben
item values would be rewritten ⇒ Itemwerte würden umgeschrieben
files ({0} chunks) ⇒ Dateien ({0} Chunks)
places left unchanged ⇒ Stellen unverändert gelassen
Item values ⇒ Itemwerte
Items that get a new id ⇒ Items, die eine neue ID bekommen
→ new id ⇒ → neue ID
Stored items found ⇒ Gefundene gespeicherte Items
… and {0} more ⇒ … und {0} weitere
No stored item uses a changed id (in the selected parts of the save). ⇒ Kein gespeichertes Item verwendet eine geänderte ID (in den gewählten Teilen des Spielstands).
{0} file(s) were skipped as older than the cutoff. ⇒ {0} Datei(en) wurden übersprungen, da älter als der Stichtag.
Nothing to convert – the tables agree on every name. ⇒ Nichts umzuwandeln – die Tabellen stimmen bei jedem Namen überein.
(The table itself may still change: removed names are put back.) ⇒ (Die Tabelle selbst kann sich trotzdem ändern: entfernte Namen werden zurückgelegt.)
{0} file(s) older than the cutoff were left alone. ⇒ {0} Datei(en) älter als der Stichtag blieben unberührt.
{0} note(s) about the table ⇒ {0} Hinweis(e) zur Tabelle
{0} place(s) were NOT converted (shown: {1}) ⇒ {0} Stelle(n) wurden NICHT umgewandelt (angezeigt: {1})
These contain data SaveDoctor cannot re-encode byte for byte, so it leaves them alone rather than risk damaging them. ⇒ Diese enthalten Daten, die SaveDoctor nicht Byte für Byte neu kodieren kann, und lässt sie daher unberührt, statt sie womöglich zu beschädigen.
Nothing was written. Press "Repair now" to apply. ⇒ Es wurde nichts geschrieben. Drücke "Jetzt reparieren", um anzuwenden.

Every file is backed up first. Make sure the game / server is stopped. ⇒ Jede Datei wird zuerst gesichert. Stelle sicher, dass das Spiel / der Server gestoppt ist.
A full snapshot is created before anything is changed. ⇒ Vor jeder Änderung wird ein vollständiger Snapshot erstellt.

// ── players & claims ──
👥 Players & claims ⇒ 👥 Spieler & Claims
players.xml remembers which land claims, bedrolls, dropped backpacks and vending machines belong to whom. Claims can be moved to another player (the claim block's owner in the world is changed too), removed, or added by hand. Close the game first. ⇒ players.xml merkt sich, welche Landclaims, Schlafsäcke, fallengelassenen Rucksäcke und Verkaufsautomaten wem gehören. Claims können einem anderen Spieler übertragen werden (der Besitzer des Claim-Blocks in der Welt wird ebenfalls geändert), entfernt oder von Hand hinzugefügt werden. Schließe zuerst das Spiel.
players.xml lists no players. ⇒ players.xml listet keine Spieler.
last login {0} ⇒ letzter Login {0}
open player file ⇒ Spielerdatei öffnen
no player file ⇒ keine Spielerdatei
position {0} · bedroll {1} · {2} claim(s) · {3} dropped backpack(s) · {4} vending machine(s) ⇒ Position {0} · Schlafsack {1} · {2} Claim(s) · {3} fallengelassene(r) Rucksack/Rucksäcke · {4} Verkaufsautomat(en)
Land claim at {0} ⇒ Landclaim bei {0}
give to… ⇒ übergeben an…
Choose the new owner first. ⇒ Wähle zuerst den neuen Besitzer.
Transfer this claim? ⇒ Diesen Claim übertragen?
The land claim at {0} moves from {1} to {2}. The owner of the claim block in the world is changed as well. ⇒ Der Landclaim bei {0} wechselt von {1} zu {2}. Der Besitzer des Claim-Blocks in der Welt wird ebenfalls geändert.
Transfer ⇒ Übertragen
Remove this claim? ⇒ Diesen Claim entfernen?
{0}'s claim at {1} is removed from players.xml (area becomes unprotected). The claim block stays in the world unless you press "Remove claim and block". ⇒ Der Claim von {0} bei {1} wird aus players.xml entfernt (der Bereich ist dann ungeschützt). Der Claim-Block bleibt in der Welt, außer du drückst "Claim und Block entfernen".
Remove entry ⇒ Eintrag entfernen
Also deletes the land claim block from the world ⇒ Löscht auch den Landclaim-Block aus der Welt
Remove claim and block? ⇒ Claim und Block entfernen?
The list entry and the land claim block in the world are both removed. ⇒ Der Listeneintrag und der Landclaim-Block in der Welt werden beide entfernt.
Remove both ⇒ Beides entfernen
Remove claim and block ⇒ Claim und Block entfernen
Add a claim at ⇒ Claim hinzufügen bei
Dropped backpacks: {0} ⇒ Fallengelassene Rucksäcke: {0}
Hand over everything ⇒ Alles übergeben
From ⇒ Von
land claims ⇒ Landclaims
Choose two different players. ⇒ Wähle zwei verschiedene Spieler.
Transfer ownership? ⇒ Besitz übertragen?
All selected things owned by the first player are given to the second one. ⇒ Alle gewählten Dinge des ersten Spielers werden dem zweiten übergeben.
Copy a character from another save ⇒ Einen Charakter aus einem anderen Spielstand kopieren
Reads a player file from another save folder and copies items / skills / stats / position into a player of THIS save. Items that do not exist here are dropped. Pick the source folder (the one that contains main.ttw). ⇒ Liest eine Spielerdatei aus einem anderen Spielstand-Ordner und kopiert Items / Fertigkeiten / Statistiken / Position in einen Spieler DIESES Spielstands. Items, die es hier nicht gibt, werden verworfen. Wähle den Quellordner (den, der main.ttw enthält).
Read players ⇒ Spieler einlesen
Reading… ⇒ Lese…
Take ⇒ Nimm
{0} (level {1}, {2} item stacks) ⇒ {0} (Level {1}, {2} Item-Stapel)
from "{0}" and put it into ⇒ aus "{0}" und lege es in
toolbelt, backpack, equipment ⇒ Werkzeugleiste, Rucksack, Ausrüstung
skills & perks ⇒ Fertigkeiten & Perks
vitals & kill counters ⇒ Vitalwerte & Kill-Zähler
Nothing to copy. ⇒ Nichts zu kopieren.
Copy the character? ⇒ Den Charakter kopieren?
The selected parts of the target player file are overwritten (backup first). ⇒ Die gewählten Teile der Ziel-Spielerdatei werden überschrieben (zuerst Backup).
Copy ⇒ Kopieren

// ── kits ──
Copy failed – select the text and press Ctrl+C. ⇒ Kopieren fehlgeschlagen – markiere den Text und drücke Strg+C.
⬇ All 3 files (.zip) ⇒ ⬇ Alle 3 Dateien (.zip)
Export kit ⇒ Kit exportieren
Exports the selected items with quality, installed mods, wear, ammo / fuel (meta) and extra item data. The JSON file keeps everything; the XML files are ready to paste into a mod. ⇒ Exportiert die gewählten Items mit Qualität, eingebauten Mods, Abnutzung, Munition / Treibstoff (Meta) und zusätzlichen Item-Daten. Die JSON-Datei behält alles; die XML-Dateien sind bereit zum Einfügen in eine Mod.
Kit name ⇒ Kit-Name
Kit (JSON, everything) ⇒ Kit (JSON, alles)
loot.xml group + container ⇒ loot.xml-Gruppe + Behälter
Spawn loadout (name=count) ⇒ Spawn-Ausrüstung (Name=Anzahl)
{0} item stack(s): {1} ⇒ {0} Item-Stapel: {1}
nothing selected ⇒ nichts gewählt
{0} item(s) have no known name in this save (unknown ids) and were left out. ⇒ {0} Item(s) haben in diesem Spielstand keinen bekannten Namen (unbekannte IDs) und wurden ausgelassen.
`);
