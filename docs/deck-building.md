---
prev:
  text: 'Introduction'
  link: '/'
next:
  text: 'Gameplay'
  link: '/gameplay'
---

# Deck building

<div class="panel-banner panel-deckbuilding"><span class="dot"></span> Deck building panel</div>

Everything under `deckBuilding`: which formats are offered when a player builds a deck, and what legality rules apply to each. This is the part of the file read *before* a match starts.

<span class="pip-legend">
  <span><i class="pip pip-string">S</i> string</span>
  <span><i class="pip pip-number">N</i> number</span>
  <span><i class="pip pip-boolean">B</i> boolean</span>
  <span><i class="pip pip-array">[]</i> array</span>
  <span><i class="pip pip-object">{}</i> object</span>
</span>

## Deck building {#deckbuilding-object}

<FieldGroup id="deck-building" />

```json
"deckBuilding": {
  "mainFilters": ["type", "cost", "color"],
  "formats": [
    { "title": "Constructed", "gameplay": "Standard" },
    { "title": "Limited", "gameplay": "Standard" }
  ]
}
```

::: tip A format doesn't need a ruleset
`deckRuleset` and `deckRulesets` are both optional. Some games define two formats that share the same `gameplay` block and skip deck-building restrictions entirely.
:::

## Formats {#format-item}

Each element of `deckBuilding.formats` is a mode offered to the player, independent from the others.

<FieldGroup id="format-item" />

```json
{
  "title": "Constructed",
  "legalityCode": "STD",
  "gameplay": "Standard",
  "deckRuleset": "Standard"
}
```

::: tip Reusing a gameplay block across formats
Several formats can share one `gameplay` block. If "Constructed", "Historic" and "Legacy" only differ in which cards are legal, give them the same `"gameplay": "Standard"` and `"deckRuleset": "Standard"`, and vary only `title` and `legalityCode`. No need for a new `gameplay` block per format when the match rules are identical.
:::

## Deck rulesets {#deck-ruleset-item}

Not an array. An object keyed by ruleset name, referenced by `formats[].deckRuleset`.

<FieldGroup id="deck-ruleset-item" />

```json
"deckRulesets": {
  "Limited": {
    "general": { "min": 40, "maxPerCard": 4 },
    "categories": [
      { "category": "Sideboard", "min": 0, "max": 15 }
    ]
  }
}
```

Continue with [Gameplay →](/gameplay) or [Sections & layout →](/sections).
