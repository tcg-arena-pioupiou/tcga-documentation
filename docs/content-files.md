---
prev:
  text: 'Sections & layout'
  link: '/sections'
next:
  text: 'Translations'
  link: '/translations'
---

# Card & deck files

<div class="panel-banner panel-content"><span class="dot"></span> Card & deck files panel</div>

`cards.json` (pointed to by `cards.dataUrl`) is **not written by hand** (recommended). You generate it from whatever source already holds your card data (a spreadsheet export, a CMS, an API...). `decks.json` (pointed to by `defaultRessources.decksUrl`) is the opposite. You build each deck yourself in the app's deck builder, the same way a player would.

## Card file {#card-file}

`cards.json` is a **dictionary keyed by card id**, not an array. Each entry needs at least the shape below. `face.front` holds what's shown on the card, and the flat `name`/`type`/`cost` fields are used by search and deck-building filters.

```json
{
  "cardId": {
    "id": "cardId",
    "face": {
      "front": {
        "name": { "name": "cardName" },
        "type": "cardType",
        "cost": 3,
        "image": "https://example.com/cards/cardId.webp"
      }
    },
    "name": "cardName",
    "type": "cardType",
    "cost": 3
  }
}
```

<FieldGroup id="card-file" />

### Dual faced cards {#card-file-dual-faced-cards}

If the card has a playable back, you can add a back face as shown below. 

```json
{
  "cardId": {
    "id": "cardId",
    "face": {
      "front": {
        "name": { "name": "cardName" },
        "type": "cardType",
        "cost": 3,
        "image": "https://example.com/cards/cardId.webp"
      },
      "back": {
        "name": { "name": "backCardName" },
        "type": "backCardType",
        "cost": 7,
        "image": "https://example.com/cards/backCardId.webp"
      }
    },
    "name": "cardName",
    "type": "cardType",
    "cost": 3
  }
}
```

::: tip `face.back` is not for regular card back
The regular card back image is defined in the `gamefile.json`. `face.back` is optional and only for cards that can be flipped to play the back face instead of the front face.
:::

### Card legality {#card-file-legality}

If you have defined in your deckbuilding format a `legalityCode`, add a `_legal` map to your cards with a key for each `legalityCode` you have defined. The code value can be `true` if he card is legal, `false` if the card is not legal, or a `number` to override the deckbuilding limit for this card.

```json
{
  "cardId": {
    "id": "cardId",
    "face": {},
    "_legal": {
      "CODE1": true,
      "CODE2": false,
      "CODE3": 9999
    }
  }
}
```

### Token creation shortcut {#card-file-tokens-shortcut}

Add a `tokens` array of card ids to any card entry (referencing other entries in the same `cards.json`) to let players right-click that card and create one of those as a token, the same way some games let certain cards summon their own token creatures. The referenced card can be any card and doesn't need to be a token itself. Whatever gets created through this field is simply treated as one.

## Card file generation scripts {#card-file-script}

Both scripts below do the same thing: loop over your raw card data and write `cards.json`. They only differ in *where the raw data comes from*. The only part you need to edit is `mapCard()`: fill in whatever fields your own source actually has.

### Generation script from a URL

```js
// generate-cards-from-url.js
import fs from 'fs'

const SOURCE_URL = 'https://example.com/my-raw-cards.json'

// The only function you need to edit: map your raw card
// data to the shape gamefile.json expects.
function mapCard(raw) {
  return {
    id: raw.id,
    face: {
      front: {
        name: { name: raw.name },
        type: raw.type,
        cost: raw.cost,
        image: raw.imageUrl
      }
    },
    name: raw.name,
    type: raw.type,
    cost: raw.cost
  }
}

async function main() {
  const res = await fetch(SOURCE_URL)
  const rawCards = await res.json()

  const cards = {}
  for (const raw of rawCards) {
    const card = mapCard(raw)
    cards[card.id] = card
  }

  fs.writeFileSync('cards.json', JSON.stringify(cards, null, 2))
  console.log(`Wrote ${Object.keys(cards).length} cards to cards.json`)
}

main()
```

### Generation script from a local JSON file

```js
// generate-cards-from-local-file.js
import fs from 'fs'

const SOURCE_FILE = './raw-cards.json'

// The only function you need to edit: map your raw card
// data to the shape gamefile.json expects.
function mapCard(raw) {
  return {
    id: raw.id,
    face: {
      front: {
        name: { name: raw.name },
        type: raw.type,
        cost: raw.cost,
        image: raw.imageUrl
      }
    },
    name: raw.name,
    type: raw.type,
    cost: raw.cost
  }
}

function main() {
  const rawCards = JSON.parse(fs.readFileSync(SOURCE_FILE, 'utf-8'))

  const cards = {}
  for (const raw of rawCards) {
    const card = mapCard(raw)
    cards[card.id] = card
  }

  fs.writeFileSync('cards.json', JSON.stringify(cards, null, 2))
  console.log(`Wrote ${Object.keys(cards).length} cards to cards.json`)
}

main()
```

Run either with `node generate-cards-from-url.js`, then point `cards.dataUrl` at wherever you host the resulting `cards.json`.

## Prebuilt decks {#prebuilt-decks}

`defaultRessources.decksUrl` is optional. It points to `decks.json`, an **array** of starter decks players can pick up and play immediately, with no deck-building required.

Unlike `cards.json`, this one really is recommended to be built by hand, the same way you'd build any deck: use the in-app deck builder, then **Export → Starter Deck**, and paste the resulting decklist into the array. The array of pasted decklists *is* `decks.json`, one entry per starter deck you want to offer.

::: tip No decksUrl? No problem
Both `defaultRessources.backgrounds` and `decksUrl` are optional. Skip `decksUrl` entirely if you don't want to offer prebuilt decks yet.
:::
