---
prev:
  text: 'Card & deck files'
  link: '/content-files'
next: false
---

# Translations

<div class="panel-banner panel-translations"><span class="dot"></span> Translations panel</div>

Fully optional. Skip this panel entirely if your game only needs one language.

<span class="pip-legend">
  <span><i class="pip pip-string">S</i> string</span>
  <span><i class="pip pip-number">N</i> number</span>
  <span><i class="pip pip-boolean">B</i> boolean</span>
  <span><i class="pip pip-array">[]</i> array</span>
  <span><i class="pip pip-object">{}</i> object</span>
</span>

There are two ways to translate text, and they solve different problems. Translate a card field directly when only that one card needs it. Use a shared translation file when the same text repeats across many cards, or when it's UI text rather than card content (section names, format titles, help text).

## Translating a card field directly {#card-field}

Replace a plain value in `cards.json` with an object of per-language strings.

<FieldGroup id="translated-field-pattern" />

```json
"name": {
  "en": "Swift Falcon",
  "fr": "Faucon Rapide"
}
```

`en` is always the default. If a player's language is French and the `fr` key is missing, the card falls back to `en` automatically.

::: warning The type field is the one exception
`type` can't be translated this way. It has to stay a plain string, since the engine uses it internally for filters and auto-play destinations. To translate how a card type is displayed to players, use the translation file below instead.
:::

## The translation file {#translation-file}

Point the top-level `translationsUrl` field at a separate JSON file. This file translates repeated text: section names, format titles, and any card field value that would otherwise need the same per-card translation over and over (a card type, a rarity, a color name).

<FieldGroup id="translation-file" />

```json
{
  "additionalLanguages": ["fr"],
  "en": {
    "Card types": {
      "Creature": "Creature",
      "Spell": "Spell"
    },
    "UI text": {
      "translations.customHelp": "Drag a card onto the mana zone to add it as a resource."
    }
  },
  "fr": {
    "Card types": {
      "Creature": "Créature",
      "Spell": "Sort"
    },
    "UI text": {
      "translations.customHelp": "Jouez une carte dans votre zone de mana pour l'ajouter à vos ressources."
    }
  }
}
```

### How matching works

Inside each language object, keys fall into two categories.

**Plain keys match a literal value shown elsewhere in the game.** In the example above, wherever the engine displays the exact string `"Creature"` (a card's `type`, a section's name, a format's title), it looks it up in the current language's object and swaps in the translation if one exists. The sub-groups (`"Card types"` above) are purely for your own organization while editing the file. Matching scans every key in the language object regardless of which group it sits under, so you can nest things however keeps the file readable to you.

::: tip Supported languages
Allowed codes are `en`, `fr`, `de`, `zh`, and `es`. `en` is always translated too (it's where your default text actually lives) but never goes in `additionalLanguages`, since it's already available by default.
:::
