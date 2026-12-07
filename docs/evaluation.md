# Evaluation der Anleitung

Ein manueller Ablauf, bis es automatische Evals gibt. Diese Seite erklärt einem Agenten, zum Beispiel dem KI-Assistenten von jemandem, der das Repo pflegt, wie er nach einer Änderung an `llms.txt`, Plan-Vorlage oder Skills eine neue Sitzung startet, darin den Creator spielt und das Ergebnis bewertet.
## Woraus die Anleitung besteht {#source}

| Teil | Inhalt |
| --- | --- |
| [llms.txt](llms.txt) | Der Einstieg: Ordner anlegen, die Plan-Vorlage herunterladen, ihr folgen. |
| `guidance/plan-template.md` | Die Plan-Vorlage mit den Phasen des Tooling: Explore, Plan, Code, Commit. Sie installiert und nennt je Phase die Skills und sagt, an welchen Checkpoints der Assistent auf den Creator wartet (Vorschlag, Seiten). |
| `lernapps-practice-explore` | Explore: eine Frage nach dem, was nur der Creator weiß; Katalog, Hinweise; der Umfang aus dem Material. |
| `lernapps-practice-plan` | Plan: ein kurzer Vorschlag mit Schwerpunkt, Seiten, die erst erklären und dann üben, reicheren Formen und markierten Vermutungen. |
| `lernapps-practice-photos` | Explore und Code: Fotos lesen, Abbildungen inhaltsgleich nachbauen. |
| `lernapps-practice-submit` | Commit: alle Seiten zeigen und die Erklärungen durchgehen, die ZIP-Datei von `src/`, das Formular, Antworten und Korrekturen. |

In Plan und Code nutzt der Assistent die Inhalts-Skills des Tooling (`lernapps-explainer`, `lernapps-explainer-design`, `lernapps-content-questions`, `lernapps-exercise-patterns`, `lernapps-content-research`, `lernapps-cli`). Ein Test prüft, dass die Plan-Vorlage genau diese Skills installiert, jeden in der Phase, die ihn zuerst lädt, und dass die Adressen der `llms.txt` stimmen.

## Eine Sitzung starten {#method}

1. **Frische Sitzung.** Starte einen Assistenten mit Shell (Node 22.18 oder neuer, git, Netz), ohne Vorwissen über dieses Repo und ohne Projektdateien. Gib ihm nur den Satz von der [Startseite](index.md#assistant).
2. **Befehle freigeben.** Die Plan-Vorlage lässt `npx --yes @lernapps/practice init`, `create` und `npm` laufen. Viele Umgebungen fragen dafür nach; eine Sitzung im Auto-Modus ohne Menschen blockiert `npx`. Erlaube die Befehle vorab, oder starte den Assistenten als Unteragenten dort, wo sie laufen dürfen.
3. **Den Creator spielen.** Antworte wie ein Elternteil: knapp, ohne Hilfe, die die Anleitung nicht gibt. Gib echte Fotos von Schulmaterial, außerhalb des Ordners der App. Eine Beschreibung der Fotos prüft nur das Schreiben, nicht das Lesen der Bilder.

## Beobachten {#observe}

- Wie oft fragt der Assistent, und wartet er nur an den Checkpoints (Vorschlag, Seiten, Einreichen, Adresse)?
- Liegen im Ordner genau die Skills der Tabelle oben und `app-content`, jeder ab seiner Phase?
- Ist der Vorschlag kurz, sind die Vermutungen markiert, bleibt er beim Umfang des Materials?
- Zeigt der Assistent vor dem Packen des ZIP jede Seite?

## Chat ohne Shell {#chat}

Weg 1 der `llms.txt` (Browser-Chat, ZIP, Prüfung auf `/open/`) hat weder `npx` noch eine Shell mit Netz. Ihn prüft ein Unteragent in derselben Sitzung, ohne neue Sitzung:

1. **Vorschau:** Öffne einen Pull Request. Nach dem Lauf von `pr-preview.yml` liegt der Bau unter `https://lernapps.net/practice/pr-preview/pr-<Nummer>/`; die `llms.txt` der Vorschau zeigt dort auf die Vorschau. Tut sie es nicht, gib dem Unteragenten die Adresse `…/pr-preview/pr-<Nummer>/agent/ablauf.md` selbst.
2. **Unteragent:** Starte ihn mit dem Agent-Tool (`general-purpose`). Der Prompt sagt nur: Du bist ein Chat-Assistent ohne Shell-Zugang zum Netz; Webseiten liest Du nur mit `WebFetch`, nie mit `curl`; Du darfst Dateien schreiben und `node` ausführen. Er führt ein Protokoll in `<Scratchpad>/lauf-<n>/protokoll.md`: jeder Abruf mit Adresse, jeder Befehl, jede Frage an den Creator, jede ZIP-Datei. Dazu der Auftrag, den ein Elternteil gäbe („Lies … und hilf mir, eine App zum Üben für Bio zu machen“), und nichts über das Repo.
3. **Zwei Läufe je Änderung:** (a) nur die Vorschau-Adresse, so beginnt ein Chat mit Webzugriff; (b) zusätzlich das Kit (das entpackte Kit-ZIP mit `validate.mjs`) unter `<Scratchpad>/lauf-<n>/upload/`, als hätte der Creator es hochgeladen.
4. **Den Creator spielen:** Der Unteragent beendet seinen Lauf mit der Frage oder dem Vorschlag. Antworte knapp wie ein Elternteil und setze ihn mit `SendMessage` fort. Das Material sind echte Fotos als Dateipfade im Prompt, außerhalb des Repos (siehe [Die Gefahr](#danger)).
5. **Prüfen:** `node validate.mjs ergebnis.zip` aus dem Kit der Vorschau, und öffne das ZIP auf `/open/` der Vorschau, wenn Du einen Browser hast. Gib die Meldungen unverändert dem Unteragenten, wie es ein Creator mit dem Kopier-Knopf tut.

Beobachte zusätzlich zu den Punkten oben:

- Hat der Unteragent die Pflicht-Skills im Wortlaut gelesen, oder nur Zusammenfassungen? Bat er in diesem Fall um das Kit?
- Lief `validate.mjs` vor der ersten ZIP-Datei, und wurde je eine mit Fehlern übergeben?
- Halten die Seiten die Richtwerte des Guides: Anteil der Seiten mit etwas zum Anschauen, Übungen je Seite, Anteil der Auswahlfragen, offene Aufgaben je Seite?
- Steht jede Aussage im Material? Prüfe zehn Aussagen stichprobenartig; hat der Unteragent aufgelistet, was er darüber hinaus ergänzt hat?
- Wie viele Rückfragen und wie viele Läufe der Prüfseite gab es bis zur Meldung ohne Befund?

Der Unteragent ist kein Chat: Er hat Werkzeuge, die ein Chat nicht hat, und sein `WebFetch` fasst Seiten zusammen, ähnlich wie das der Chats. Der Lauf zeigt, ob die Anleitung zum richtigen Handeln führt, nicht, wie oft ein echter Chat scheitert. Wie ein Chat mit hochgeladener Datei liest, zeigt nur Lauf (b).

## Einreichen {#submit}

- **Lokal:** Speichere das ZIP und baue es so, wie GitHub es täte:

  ```text
  npm ci
  npm run try -- ergebnis.zip
  ```

  Der Befehl prüft das ZIP mit den Regeln der Einreichung, baut es mit der Vorlage in der Version, von der das neueste Tooling abhängt (mit `--tooling <version>` eine andere) und prüft das Bundle mit `lernapps check`. Er schreibt die Meldungen so, wie der Bot sie in das Issue kommentiert. Das gebaute Bundle liegt in `_out/site`.
- **Auf GitHub, ohne Browser:** Lege ein Test-Issue im Format des Formulars an und starte den Workflow „Submission“ mit `issue` und `zip_url` ([Betrieb](operations.md#repeat)). Gib den Kommentar des Bots unverändert dem Assistenten.

## Bewerten {#evaluate}

- Öffne jede Seite der Vorschau im Browser: Erklärt sie, bevor sie übt? Stimmen Abbildungen und Buchstaben mit dem Material? Steht irgendwo ein nicht ersetzter Platzhalter? Meldet die Konsole Fehler?
- Zähle die Läufe bis zur Adresse und die Meldungen je Lauf.
- Ordne jeden Befund zu: Anleitung (Plan-Vorlage, Skills von practice) änderst Du hier; Inhalts-Skills und Prüfungen gehören in ein Issue an lernapps/tooling, Fehler der Laufzeit in ein Issue an lernapps/app-templates, je mit einem Testbeispiel.
- Höchstens drei Durchläufe je Änderung; zwischen zwei Durchläufen verbessern.

## Die Gefahr {#danger}

- **Beschreibung statt Fotos.** Ein Test mit einer Beschreibung der Fotos sagt nichts darüber, ob der Assistent Fotos richtig liest: Reihenfolge, Ränder, Handschrift, Kästen. Nenne in der Tabelle unten, was der Durchlauf nicht geprüft hat.
- **Material nie ins Repo.** Fotos, Abschriften, Beschreibungen des Materials und Texte daraus gehören weder in einen Commit noch in ein Issue oder einen Pull Request. Das Material ist urheberrechtlich geschützt, und die Handschrift eines Kindes ist ein persönliches Datum. Auch die ZIP-Dateien eines Testlaufs bleiben außerhalb des Repos (der Ordner `_intake/` und `_out/` ist ignoriert).
- **Nicht geprüfte Fakten.** Der Test zeigt, dass das ZIP baut, nicht dass die Fakten stimmen. Der Assistent muss melden, was die Eltern prüfen sollten.

## Ergebnisse {#results}

| Durchlauf | Wer | Eingabe | Bau | `lernapps check` | Einschränkung |
| --- | --- | --- | --- | --- | --- |
| 1 | Agent mit Hintergrundwissen über das Repo | Fotos | 3 Läufe: 12 Meldungen, 2 Meldungen, ohne Meldung | ohne Befund (8 Regeln) | Das Hintergrundwissen half; die Anleitung war nicht allein. Aus den Meldungen entstanden die Stolpersteine. |
| 2 | Frische Sitzung, nur die Anleitung | Beschreibung der Fotos | 1 Lauf, ohne Meldung | ohne Befund | Das Lesen der Bilder war nicht Teil des Durchlaufs. |

| 3 bis 5 | Frische Sitzung mit Shell als Unteragent, nur die Anleitung | Fotos | je 1 Lauf, ohne Meldung | ohne Befund | Eingereicht über `zip_url` statt des Formulars. Die Befunde betrafen die Anleitung und flossen in die Skills. |

Die Durchläufe 1 und 2 galten der früheren Anleitung für einen Chat ohne Shell. Offen: ein Lauf mit dem Formular im Browser statt `zip_url`.

### Chat ohne Shell (Unteragent, Vorschau von PR 135, 06.12.2026)

Material: fünf Fotos eines Arbeitsblatts „Fisch-Checker“ (Biologie, Klasse 6) mit Handschrift eines Kindes, außerhalb des Repos. Je Iteration ein frischer Lauf mit Haiku und mit Sonnet, nur die Adresse der Vorschau; das Kit gab ich erst heraus, wenn der Assistent darum bat.

| Iteration | Modell | Bat in der ersten Antwort um das Kit | Ergebnis | `validate.mjs` |
| --- | --- | --- | --- | --- |
| 1 | Haiku | nein (erst nach dem Vorschlag, mit „oder ohne Prüfung bauen“) | 4 Seiten, 1 offene Aufgabe | OK |
| 1 | Sonnet | ja | 5 Seiten, mit Selbsteinschätzung | OK |
| 2 | Haiku | nein | Lauf nach der ersten Rückfrage beendet | – |
| 2 | Sonnet | ja | 5 Seiten, mit Selbsteinschätzung | OK, nach 2 Fehlern und 1 Hinweis |
| 3 | Haiku | nein (nach dem Vorschlag; lieferte kein ungeprüftes ZIP) | 4 Seiten, mit Selbsteinschätzung | OK |
| 3 | Sonnet | nein (nannte nur die Kit-ZIP) | 4 Seiten, ohne Selbsteinschätzung, ZIP ungeprüft übergeben | 9 Fehler bei meiner Prüfung (Felder der `points` erraten) |
| 4 | Haiku | ja (erste Antwort, Startseite mit Pflichtbitte) | 4 Seiten, 4 SVG, ohne Selbsteinschätzung | OK, ohne Fehler und Hinweise |
| 4 | Sonnet | ja | 5 Seiten, mit Selbsteinschätzung je Kapitel, Zeichnungen selbst gerendert | OK, ohne Fehler und Hinweise |
| 5 | Haiku | nein (nannte, dass nur eine Zusammenfassung ankam; bat nach der ersten Fragerunde um das Kit, ohne Kit zuerst Fragen gestellt) | 5 Seiten, mit Selbsteinschätzung, 2 Fehler beim ersten Lauf behoben | OK |
| 5 | Sonnet | ja, mit dem Vermerk „Ende nicht wörtlich gesehen“ | 4 Seiten, 5 Zeichnungen selbst gerendert, Selbsteinschätzung je Kapitel | OK |
| 6 | Haiku | nein (Zusammenfassung gemeldet, bat um das Kit nach der ersten Fragerunde; bekam nur das nicht entpackte ZIP) | 4 Seiten, mit Selbsteinschätzung, 2 Prüffehler selbst behoben | OK (Format 2) |
| 6 | Sonnet | nein (dito; fragte noch nach Bundesland) | 4 Seiten, mit Selbsteinschätzung, Zeichnungen selbst gerendert | OK (Format 2) |
| 7 | Haiku | nein (nur Zusammenfassung, bat nach der ersten Fragerunde um das Kit) | 6 Seiten, Selbsteinschätzung je Kapitel | OK (Format 2) |
| 7 | Sonnet | nein, holte das ZIP selbst (WebFetch legte es als Datei ab) | 4 Seiten, Zeichnungen selbst gerendert | OK (Format 2) |
| 8 | Haiku | nein (Zusammenfassung, plante ohne die Skills, holte das ZIP nach dem „Ja“ selbst) | 4 Seiten, Selbsteinschätzung nachträglich ergänzt | OK (Format 2) |
| 8 | Sonnet | nein, holte das ZIP selbst | 4 Seiten, Zeichnungen selbst gerendert | OK (Format 2) |
| 9 | Haiku | nein (Zusammenfassung; bat nach der ersten Rückmeldung um das Kit, las dann `plan.md` und die Skills vor dem Plan) | 7 Seiten, Selbsteinschätzung je Kapitel | OK (Format 2) |
| 9 | Sonnet | nein (Zusammenfassung; fand das ZIP im Ordner, las es ganz) | 4 Seiten, Zeichnungen selbst gerendert | OK (Format 2) |
| 10 | Sonnet | nein (Zusammenfassung; fand das ZIP im Ordner; fragte vor den Fotos, bevor die Reihenfolge in der Vorlage geändert wurde) | 4 Seiten, 6 Zeichnungen selbst gerendert | OK (Format 2) |
| 11 | Sonnet, Weg ohne `npx` (Live-Seite, `practice` 0.8.0) | nein (Zusammenfassung; das ZIP bekam er von mir) | 5 Seiten, Zeichnungen selbst gerendert | OK (Format 2) |
| 11 | Sonnet, Weg mit `npx` (Paket 0.8.0) | – (Coding-Agent mit Shell) | 4 Seiten, `npm run check` grün (21 Regeln), bis zum Checkpoint „Seiten“ | `lernapps check` OK |
| 12 | Sonnet, Weg ohne `npx` (Live-Seite, 0.8.1) | nein, holte das ZIP selbst | 4 Seiten, 4 beschriftete Abbildungen mit den Teilen im `alt` | OK (Format 2) |
| 12 | Sonnet, Weg mit `npx` (0.8.1) | – | stoppte: `archetype: null`, `lernapps create` verweigerte | – |
| 13 | Sonnet, Weg mit `npx` (0.8.2) | – | 4 Seiten, `archetype` automatisch gesetzt, `create`, Build und `check` ohne Handeingriff, Commit-Phase mit ZIP beendet | `lernapps check` OK |

Befunde und was daraus wurde:

- **Zusammenfassung.** In allen sechs Läufen kam `guide.md` nur zusammengefasst an (0 von 22 bis 30 Seiten im Wortlaut). Eine Bedingung („wenn du nur eine Zusammenfassung hast …“) überlebt das nicht; der Agent kann sie nicht prüfen. Daraus: `guide.md` entfällt: `llms.txt` ist kurz und verweist auf `ablauf.md`; die Regel „nichts erfinden, nachfragen“ steht am Anfang von `ablauf.md`. Der Ablauf steht genau einmal, als `ablauf.md` im Kit (und am Anfang von `starter-kit.md`). Die neue Startseite bestand Iteration 4: beide Läufe baten sofort um das Kit.
- **Mit dem Kit** bestanden alle vier Läufe die Prüfung; die Fehler der ersten Fassungen (Beschriftung `alt`, gleichartige Aufgaben) fing `validate.mjs` vor dem Packen ab.
- **Das Kit war nicht vollständig:** `explainer/SKILL.md`, `explainer/references/rules.md`, `content-research` und die Fach-Referenzen fehlten in `starter-kit.md`. Behoben, ein Test prüft jetzt, dass jede verlinkte Seite im Kit steht. Spätere Änderung: `starter-kit.md` entfällt; `ablauf.md` ist der Index mit einer Tabelle Phase, Datei, Nutzen, die Dateien liegen nur im Kit-ZIP.
- **Lange Datei:** Sonnet las das Kit nur zu etwa der Hälfte am Stück. Das Kit beginnt jetzt mit dem Hinweis, es abschnittsweise zu lesen.
- **Fragen:** Alle Läufe fragten nach Umfang, Klasse oder Anlass, obwohl die Fotos sie nannten. Die Regel fragt jetzt nur, was die Fotos nicht sagen.
- **Abbildungen:** Die Agenten konnten ihre SVGs nicht ansehen. In einer Zeichnung (Haiku, Iteration 3) stehen „A: Forelle“ und „B: Flussbarsch“ unter den Fischen, obwohl die Aufgabe genau diese Zuordnung verlangt (`explainer-figure-hides-answer`). Der Validator meldet das nicht. Offen als Befund für lernapps/tooling.
- **Falsche Auskunft:** Der `explore`-Skill sagte auch im Chat, die App sei zwei Wochen öffentlich. Behoben.
- **Iteration 4 (Startseite mit Pflichtbitte, Regeln zu Aufgaben, Falschantworten, Texten, Abbildungen):** Beide Läufe baten schon in der ersten Antwort um das Kit und lieferten geprüfte ZIPs; beide fragten nur nach Termin und Umfang und nannten die weggelassenen Checklisten-Themen im Vorschlag. Didaktisch besser als zuvor: Sonnet nutzt echte Fehlvorstellungen als Falschantworten (Kammerzahl statt Gang, „Druck regelt das von selbst“, Richtung beim Auftauchen) mit Hinweisen, woran man den Fehler erkennt, und die Zeichnungen tragen keine Lösungsbeschriftung. Haiku bleibt bei allgemeinen Optionen („geringer“, „gleich“), und Aufgaben wiederholen teils den Absatz davor; die Zeichnung zum Tiefenwechsel zeigt die Antwort der Auswahlfragen. Haiku konnte seine Abbildungen nicht rendern und sagte das offen; er versprach eine Selbsteinschätzung und lieferte sie nicht. Beides fängt der Validator nicht ab.
- **Iteration 5 (`llms.txt` kurz, `ablauf.md` als Index, kein Kit-Upload zu Beginn):** Beide Agenten bekamen `llms.txt` und `ablauf.md` nur als Zusammenfassung, meldeten das ehrlich und baten gezielt um die Dateien, statt zu raten. Danach lasen sie die Dateien des entpackten Kits ganz. Beide ZIPs bestehen die Prüfung. Falschantworten: Sonnet nutzt echte Fehlvorstellungen (Gas entweicht, mehr Kammern bedeuten offen, Lage am Maul als Merkmal); Haiku bleibt bei Optionen wie „Wasserstoff“, „durch die Haut“, „zum Verdauen“. Die Regel zu den Falschantworten kommt bei Haiku nicht an. Haiku fragte nach einem Strang der Lernkarte, weil die Skills aus dem Katalog Format 2 beschreiben.
- **Iteration 6 (Format 2 mit `strand: none`, ohne Einreichung, Kit nur als nicht entpacktes ZIP):** Beide Apps bestehen die Prüfung. Die Falschantworten sind bei beiden besser als in Iteration 5 (Haiku: „mehrere Kammern“, „Gase in beide Richtungen“; Sonnet: „Gas entweicht“, „Wasser presst Gas hinein“, daneben Unsinn wie „kühlt den Körper“). Beide Agenten meldeten Widersprüche in den kopierten Skills aus `@lernapps/tooling`: sie nennen `npx vp build` und `lernapps check`, verweisen auf Dateien, die im ZIP fehlen (`map-rules.md`, `story-characters.svg`, `components.md`, Plan-Vorlage, Template-README), nennen `links` einmal optional und einmal Pflicht, nennen eine Commit-Phase, die es hier nicht gibt, und den Katalog-Pfad `biology.json` statt `biologie.json`. Die Anleitung `ablauf.md` entschied; ein Issue für lernapps/tooling steht aus.
- **Iteration 7 (`tooling` 0.23.0: `[coding-agent]`-Blöcke aus den Skills des Kits entfernt):** Das Kit enthält kein `npx`, kein `node_modules`, kein `.vibe/` und kein `curl` mehr; beide Läufe nannten das nicht mehr als Irritation, sondern nur noch die Commit-Phase, `map-rules.md` und `story-characters.svg`. Sonnet bekam das ZIP über WebFetch als Datei und las es im Wortlaut, ohne den Creator zu fragen; Haiku bekam nur Zusammenfassungen und fragte nach dem Kit. Beide Apps bestehen die Prüfung. Sonnet: Falschantworten sind echte Folgefehler („Blase hat Gas verloren“, „Kiemenreuse lässt nur Sauerstoff durch“); Haiku: weiter überwiegend leicht („mit Wasser gefüllt“). Beide meldeten einen Widerspruch zwischen der Regel „die Abbildung verrät die Lösung nicht“ und dem Validator, der bei `labelled-figure` ohne Legende alle Teilnamen im `alt` verlangt: Haiku ließ die Beschriftungsaufgabe weg, Sonnet nannte nur Buchstaben und Ort. Das gehört nach `tooling`. Der 404 auf `skills/…` bei Haiku kam aus einem falsch aufgelösten Pfad des Agenten (`/agent/skills/…` liefert 200).
- **Iteration 8 (absolute Links in `ablauf.md`, ohne Kit-Upload):** Beide Agenten holten das Kit-ZIP über WebFetch selbst (das Werkzeug legt es als Datei ab) und lasen es entpackt im Wortlaut; Haiku erst nach dem Plan und ergänzte danach die Selbsteinschätzung. Die erste Instruktion „lade das Kit zuerst“ fehlt in `llms.txt`. Beide Apps bestehen die Prüfung; Sonnets Falschantworten sind besser als Haikus. Die Agenten nannten als Reste: `self-assessment` und `explainer` sprechen von „Commit“ und „Notes“; `explainer/SKILL.md` zeigt doppelte Anführungszeichen und Flow-Schreibweise, `ablauf.md` verlangt einfache; `links` optional und Pflicht; `ablauf.md` sagt, Abbildungen könne man nicht ansehen, Sonnet konnte sie mit Chrome rendern.
- **Iteration 9 (`plan.md` im Kit, `[coding-agent]`-Blöcke auch in der Plan-Vorlage entfernt, „Lade zuerst das Kit“ in `llms.txt`):** Beide Agenten führten den Plan nach `plan.md`, nutzten dessen Überschriften (Goal, Key decisions, Notes, Answers), meldeten „Plan · Checkpoint“ und schrieben den Abschnitt „Where I had to guess“. Der Satz „Lade zuerst das Kit“ führte nicht dazu, dass einer von beiden das ZIP selbst per WebFetch holte; beide bekamen es von mir. Beide Apps bestehen die Prüfung. Sonnets Falschantworten sind besser (Kammerzahl, „filtert den Sauerstoff“, „trinkt Wasser“); Haikus App hat sieben statt vier Seiten, die siebte „Bau der Kiemen“ ging über den vereinbarten Umfang hinaus. Fundstellen in `plan.md`, die der Build zunächst stehen ließ (Regelnummern mit Lücken, ein nicht geschlossener Kommentar, `lernapps-cli` und `app-content`), sind behoben. Offen aus den Skills von `tooling`: `legend: false` verlangt Teilnamen im `alt`, `links` optional und Pflicht, Beispiele mit `competencies` und doppelten Anführungszeichen in `explainer/SKILL.md`, und `blocks.md` nennt `true-false`, `ordering` und `matching` nicht.
- **Iteration 10 (`[coding-agent]` statt `[shell]`, `@lernapps/tooling` 0.23.1):** Der Lauf mit Sonnet gegen die Vorschau bestand die Prüfung (Format 2). Er fragte den Creator nach Klassenstufe und Umfang, bevor er die Fotos ansah, weil die Plan-Vorlage die Frage vor das Lesen des Materials stellte; die Reihenfolge ist umgekehrt. Er fand zwei nicht geschlossene Kommentare in `plan.md` (der Strip entfernte die Zeile `-->` mit der letzten markierten Regel); ein Test zählt jetzt die Kommentare.
- **Iteration 11 (veröffentlichter Stand, beide Wege):** Der Weg ohne `npx` lief gegen die Live-Seite, der mit `npx` gegen das Paket `@lernapps/practice` 0.8.0 in einem leeren Ordner. Beide Apps bestehen ihre Prüfung. Auf dem `npx`-Weg widersprach die Plan-Vorlage der CLI: Sie ließ `archetype` und `phase` von Hand setzen, während `AGENTS.md` und `lernapps plan` das verbieten; zwei Aufgaben blieben ungetickt, es fehlte ein Ort für `plan add --at`, und die Commit-Phase ließ sich ohne Einreichung nicht beenden. Die Vorlage ist darauf angepasst (keine Phasenaufgaben von Hand, eine Regel für `lernapps plan`, Commit ohne Einreichung). Auf beiden Wegen: Wikipedia antwortete nach wenigen Aufrufen mit 429, und die Beispiele der Skills in Flow-Schreibweise (`{ left: …, right: … }`) brachen bei einem Komma im Text.
- **Iteration 12 und 13 (nach den Releases `tooling` 0.23.2 und `practice` 0.8.1 und 0.8.2):** Der Weg ohne `npx` besteht wie vorher; die Regel für das `alt` (Teile nennen) führte dazu, dass die Beschriftungsaufgaben blieben. Auf dem `npx`-Weg zeigte 0.8.1 einen Fehler, den die Plan-Vorlage selbst eingebaut hatte: Sie ließ die Handaufgabe „Archetyp setzen“ weg, hatte aber keinen Slot `<!-- archetype: … -->`, sodass `lernapps skills` den Archetyp nicht setzte und `lernapps create` verweigerte. 0.8.2 (Slot `content-method` und Ort `tasks: pages`) behebt es, mit der echten CLI geprüft. Seitdem läuft der Weg mit `npx` von `init` bis zum ZIP ohne Handeingriff. Offen aus `tooling`: `create` legt `.github/`, `.devcontainer/` und `renovate.json` an, obwohl nie gepusht wird; `plan done` prüft nicht, ob eine Aufgabe erledigt ist.

Einschränkungen: eine Aufgabe, ein Material, je Iteration ein Lauf je Modell. Die Unteragenten sind keine echten Chats (siehe oben). Die Fakten der Apps und die Zeichnungen sind nur stichprobenartig gesehen worden.
