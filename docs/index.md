---
layout: home

hero:
  name: gamefile.json
  text: Define your game with JSON, from cards and decks to gameplay.
  tagline: A guide for TCG Arena game creators.
  actions:
    - theme: brand
      text: Quick start
      link: /#quick-start
    - theme: alt
      text: Deck building
      link: /deck-building
    - theme: alt
      text: Gameplay
      link: /gameplay
    - theme: alt
      text: Sections & layout
      link: /sections
---

## What this file does

A `gamefile.json` describes a game end to end: its name, how a legal deck is built, what happens on each turn, which board sections exist (units, resources, token zone...), and how they're laid out visually. The engine reads this file and renders the matching game. You never touch the engine's code.

> **Examples.** You can find full game files from complete games on Discord.

## Top-level structure

| Key | Contains |
|---|---|
| `name` | The game's display name |
| `menuBackgroundImage` | Background image for the menu screen |
| `cardRotation` | Rotation applied to tapped cards |
| `customHelp` | Text shown in the in-game Help menu |
| `deckBuilding` | Playable formats and deck-construction rules |
| `gameplay` | One block per format: mulligan, turn structure, tokens, board layout |
| `defaultRessources` | Default background images and a link to prebuilt decks |
| `cards` | Where card data and the card-back image come from |
| `translationsUrl` | Optional translation file, see Translations |
| `scriptsUrls` | Optional .js files, see Scripting |

## Quick start

This is the smallest valid file: a single section, nothing optional.

```json
{
  "name": "My Card Game",
  "deckBuilding": {
    "mainFilters": ["type", "cost"],
    "formats": [
      { "title": "Standard format", "gameplay": "Standard" }
    ]
  },
  "gameplay": {
    "Standard": {
      "mulligan": { 
        "startingHandSize": 5 
      },
      "newTurn": { 
        "drawPerTurn": 1 
      },
      "countersStartingValues": [],
      "sections": {
        "layout": {
          "direction": "column",
          "content": [{ "section": "Board" }]
        },
        "sectionsDict": {
          "Board": { "isHidden": "no", "height": 20, "alignment": "CENTER" }
        }
      }
    }
  },
  "cards": {
    "dataUrl": "https://example.com/cards.json",
    "cardBack": "https://example.com/card-back.jpg"
  }
}
```

## General information {#general}

<FieldGroup id="general" />

## Resources & cards {#resources}

Where the game's content lives: background images, prebuilt decks, and the card data itself.

<FieldGroup id="resources" />

## Where to go next

Six panels cover the rest of the configuration, each focused on one specific part:

<div class="card-grid">
  <a class="mini-card" href="/deck-building"><span class="dot dot-gold"></span><strong>Deck building</strong><br>Formats and deck-construction rules.</a>
  <a class="mini-card" href="/gameplay"><span class="dot dot-main"></span><strong>Gameplay</strong><br>Mulligan, turns, tokens, board setup.</a>
  <a class="mini-card" href="/sections"><span class="dot dot-blue"></span><strong>Sections & layout</strong><br>How the board itself is built. The densest chapter.</a>
  <a class="mini-card" href="/content-files"><span class="dot dot-green"></span><strong>Card & deck files</strong><br>Generate cards.json and build prebuilt decks.</a>
  <a class="mini-card" href="/translations"><span class="dot dot-violet"></span><strong>Translations</strong><br>Optional: multiple languages for cards and UI text.</a>
  <a class="mini-card" href="/scripting"><span class="dot dot-main"></span><strong>Scripting</strong><br>Optional: custom behavior through .js files.</a>
</div>

<style>
.card-grid{ display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:14px; margin:20px 0 40px; }
.mini-card{
  display:block; padding:16px 18px; border:1px solid var(--vp-c-divider); border-radius:8px;
  background:var(--vp-c-bg-alt); color:var(--vp-c-text-2); text-decoration:none !important;
  transition:border-color .15s;
}
.mini-card:hover{ border-color:var(--tcg-main); }
.mini-card strong{ color:var(--vp-c-text-1); }
.mini-card .dot{ display:inline-block; width:8px; height:8px; border-radius:50%; margin-right:8px; }
.dot-gold{ background:var(--pip-number); }
.dot-main{ background:var(--tcg-main); }
.dot-blue{ background:var(--pip-string); }
.dot-green{ background:var(--pip-array); }
.dot-violet{ background:var(--pip-object); }
</style>
