# Minimal-Beispiel (Format 1)

### `src/app.yaml`

```yaml
title: Probe
intro: Eine kleine App, die nur prüft, ob der Bau auf GitHub läuft.
languages: [de]
chapters: [kapitel]
scope:
  out: [alles andere]
```

### `src/kapitel/chapter.yaml`

```yaml
title: Kapitel
summary: Ein Kapitel mit einer Seite.
pages: [seite]
```

### `src/kapitel/seite.yaml`

```yaml
title: Seite
description: Eine Seite mit Text und einer Übung.
scope: Die Seite hat einen Text und eine Übung.
blocks:
  - type: section
    id: text
    title: Text
    blocks:
      - type: text
        text: Ein Hund ist ein Tier. Eine Rose ist eine Pflanze.
  - type: section
    id: uebung
    title: Übung
    blocks:
      - type: matching
        id: zuordnen
        text: Ordne jedem Wort seine Gruppe zu.
        pairs:
          - { left: Hund, right: Tier }
          - { left: Rose, right: Pflanze }
        explanation: Ein Hund gehört zu den Tieren, eine Rose zu den Pflanzen.
        links:
          - { title: Tiere (Wikipedia), url: "https://de.wikipedia.org/wiki/Tiere" }
```
