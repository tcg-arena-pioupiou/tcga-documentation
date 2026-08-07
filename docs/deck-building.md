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

## deckBuilding {#deckbuilding-object}

<FieldGroup id="deck-building" />

```json
"deckBuilding": {
  "mainFilters": ["aspects", "type", "cost"],
  "formats": [
    { "title": "Premier", "gameplay": "Classic" },
    { "title": "Twin Suns", "gameplay": "Classic" }
  ]
}
```

::: tip A format doesn't need a ruleset
`deckRuleset` and `deckRulesets` are both optional. Star Wars Unlimited's file, for example, defines two formats that share the same `gameplay` block and skip deck-building restrictions entirely.
:::

## formats[] entry {#format-item}

Each element of `deckBuilding.formats` is a mode offered to the player, independent from the others.

<FieldGroup id="format-item" />

::: tip Reusing a gameplay block across formats
In the Magic: The Gathering example, Modern, Vintage, Standard, Legacy and Pioneer all point at the same `"gameplay": "Classic"` and `"deckRuleset": "Classic"` — only `title` and `legalityCode` differ. You don't need a new `gameplay` block for every format if the match rules are identical.
:::

## deckRulesets{} entry {#deck-ruleset-item}

Not an array — an object keyed by ruleset name, referenced by `formats[].deckRuleset`.

<FieldGroup id="deck-ruleset-item" />

```json
"deckRulesets": {
  "Coconut": {
    "general": { "min": 61, "max": 61, "maxPerCard": 4 },
    "categories": [
      { "category": "Coconut", "min": 1, "max": 1 }
    ]
  }
}
```

Continue with [Gameplay →](/gameplay) or [Sections & layout →](/sections).
