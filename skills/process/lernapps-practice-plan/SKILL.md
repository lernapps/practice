---
name: lernapps-practice-plan
description: Use in Plan of a lernapps practice plan when the occasion and the scope of the material are clear - decide the app yourself and propose it to the creator for one yes, briefly and with your guesses highlighted - pages that explain before they practise, a self-assessment, figures, richer and interactive forms beyond choice and true-false.
license: MIT
---

# Die App vorschlagen

## Wann benutzen

- [coding-agent] Plan des Plans aus der Plan-Vorlage von lernapps practice (`.vibe/plans/01-<anlass>.md`), wenn Anlass und
  Umfang aus Explore feststehen.
- Das Ergebnis ist ein Vorschlag, dem der Creator mit einem Ja zustimmt. Er steht unter „Key decisions“ und in den
  Aufgaben von Code.

## Ein Vorschlag, kurz

Eltern haben keine Zeit für Rückfragen. Entscheide selbst und lege einen Vorschlag vor, den der Creator in einem Zug
liest. Nicht Seite für Seite: Hebe hervor, was besonders ist, kurz und gegliedert, zum Beispiel:

- der Schwerpunkt und warum,
- was die App erklärt, bevor das Kind übt,
- die reicheren Formen und die nachgebauten Abbildungen,
- Deine Vermutungen, sichtbar markiert („(Vorschlag)“), damit der Creator sie mit einem Blick findet,
- die Fakten, die er prüfen sollte.

Bleib beim Umfang aus Explore. Was nicht im Material steht, kommt nicht hinzu.

## Erst erklären, dann üben

Die App vermittelt den Stoff und prüft ihn dann. Jede Themenseite erklärt zuerst: herleiten, ein Beispiel, eine
Abbildung, wo sie hilft. Danach kommen die Aufgaben zu genau dem, was die Seite erklärt hat. Nur die
Selbsteinschätzung prüft ohne zu erklären.

| Anlass | Seiten |
| --- | --- |
| Eine Arbeit steht an | Selbsteinschätzung zuerst, dann je Thema eine Seite; die Themen mit viel Raum im Material oder vielen Fehlern im Selbsttest ausführlicher |
| Eine Vertretungsstunde | wenige Seiten in der Reihenfolge der Stunde; eine Seite zum Abschluss |
| Den Stand einer Klasse feststellen | Fragen quer durch den Stoff mit Auswertung zuerst, dann je Thema eine Seite zum Nacharbeiten |
| Verpasster Stoff | je Thema eine Seite in der Reihenfolge des Unterrichts |

- **Selbsteinschätzung:** die Selbsteinschätzung des Explainers (`selfAssessment`, Skill
  `lernapps-explainer-self-assessment`): Aufgaben quer durch den Stoff, und am Ende sagt sie je Seite, ob das Kind sie
  schon kann oder noch einmal ansehen sollte. Sie steht in der Struktur vorn, geschrieben wird sie aber erst in Commit,
  wenn die Seiten feststehen (so sagt es der Skill `lernapps-explainer-self-assessment`): Plane sie hier, schreibe sie dort.
- Keine Seite nur mit Plan, Etappen oder Inhaltsverzeichnis: Die App hat ihre Navigation schon, und eine Aufgabe
  dazu prüft nichts vom Stoff.

Sage dem Creator dabei: Die App speichert nichts über die Lernenden außerhalb ihres Browsers. Antworten zählt die
Seite nur, solange sie offen ist; eine offene Antwort bleibt, bis der Tab geschlossen wird. Auf einem anderen Gerät
beginnt man von vorn.

## Reichere Formen vorschlagen

Über Auswahl und Wahr-oder-falsch hinaus ist viel möglich. Wähle selbst, was zu diesem Material passt, und schlage es
mit einer groben Skizze vor: was das Kind tut und was ihm das bringt.

Reichhaltige Blöcke des Explainers (wie, sagt der Skill `lernapps-explainer`):

- `labelled-figure` mit den Buchstaben des Materials als `marker` und `legend: false`; dazu ein `matching` mit
  `pairsFrom: material`: Das Kind beschriftet die Abbildung.
- `matching` mit `distractors`: Zuordnen, bei dem nicht alles aufgeht.
- `ordering` und `timeline`: Ereignisse, Schritte, Feste in ihre Reihenfolge bringen.
- `generated`: Aufgaben, die bei jedem Durchgang neu sind.
- `number` mit `mistakes`: Rückmeldung genau auf den typischen Fehler.
- `open-task`: Das Kind antwortet in eigenen Worten, getippt oder auf Papier mit Foto, und vergleicht dann mit den
  Punkten einer guten Antwort. Schlage sie vor, wo das Material beschreiben, erklären, vergleichen oder einen eigenen
  Text verlangt, besonders in Deutsch, Fremdsprachen und Fächern wie Religion; nicht für das, was eine Auswahl
  prüfen kann. Höchstens 1 bis 2 je Seite. Mit oder ohne Tutor.
- `video` und `figure`: zeigen, was ein Text nur beschreibt.
- `vue-component`: alles, wofür kein Block passt.

## Schwieriger machen, ohne zu überfordern

Mehr Schwierigkeit kommt aus dem Stoff des Materials, nicht aus der Form:

- Falsche Optionen sind übliche Missverständnisse des Stoffs oder halbwegs plausible Verwechslungen, die ein Kind wirklich
  wählen würde (das Material nennt sie oder legt sie nahe), kein offensichtlicher Unsinn. Die Rückmeldung zeigt, woran man
  den Irrtum erkennt.
- Steigere in Stufen: Wissen, dann ein Fall aus dem Material, dann begründen („Prüfe die Aussage und erkläre“).
- `matching` mit `distractors` oder `ordering` statt der vierten Auswahlfrage.
- Rechnen nur, wenn die Zahl etwas zeigt. „Um wie viele Sekunden schneller?“ prüft nur das Rechnen.
- Eine Seite aus lauter offenen Aufgaben ist keine Steigerung, sondern Arbeit ohne Rückmeldung.

## Typische Stolpersteine

- Eine Seite beginnt mit Aufgaben. Dann rät das Kind, statt zu lernen. Erst erklären, dann üben.
- Du fragst nach Gewichtung oder Aufgabenformen. Schlage sie vor; der Creator ändert, was ihm nicht passt.
- Der Vorschlag beschreibt jede Seite. Der Creator liest ihn dann nicht. Nenne das Besondere.
- Fragen zu Stoff, der nicht im Material steht. Die App wird breit und unscharf. Bleib beim Umfang.
