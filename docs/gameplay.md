---
prev:
  text: 'Deck building'
  link: '/deck-building'
next:
  text: 'Sections & layout'
  link: '/sections'
---

# Gameplay

<div class="panel-banner panel-gameplay"><span class="dot"></span> Gameplay panel</div>

Everything under `gameplay.<format>` except `sections` (its own panel, see [Sections & layout](/sections)): the starting hand, how turns flow, tokens, and what's on the board before the first turn.

<span class="pip-legend">
  <span><i class="pip pip-string">S</i> string</span>
  <span><i class="pip pip-number">N</i> number</span>
  <span><i class="pip pip-boolean">B</i> boolean</span>
  <span><i class="pip pip-array">[]</i> array</span>
  <span><i class="pip pip-object">{}</i> object</span>
</span>

::: tip Reminder: the name link
`gameplay.<format>` must be named exactly like the `gameplay` value used in a `deckBuilding.formats[]` entry. That's what connects a deck-building format to the rules on this page.
:::

## General settings {#gameplay-settings}

<FieldGroup id="gameplay-settings" />

```json
"defaultNotes": "P1 life: 20\nP2 life: 20",
"countersStartingValues": [20]
```

### Extending another format {#gameplay-extends}

A format that is close to another one doesn't have to repeat everything. `extends` takes the name of another block of `gameplay` in the same file, and the format only writes what changes.

```json
"Duel": {
  "extends": "Classic",
  "newTurn": { "drawOnStart": false },
  "countersStartingValues": [20, 0]
}
```

Everything else (layout, sections, mulligan, events) comes from `Classic`. `newTurn` is merged, so the `drawPerTurn` of `Classic` is kept and only `drawOnStart` is replaced.

**How blocks are resolved**

- The parent is resolved first, so chains work: C extends B, B extends A.
- The child is then merged on top of it, and the `extends` key is removed from the result.
- A loop (A extends B extends A) raises the error "Circular extends". A parent that doesn't exist raises "Unknown format".

**Default merge rules**

- Object and object: merged key by key, recursively. The keys the child doesn't write are kept from the parent.
- Any other value replaces the parent's: string, number, boolean, null, and arrays. Arrays are never merged by default, so `"countersStartingValues": [20, 0]` replaces the parent's array entirely.
- For `sections.layout`, writing `content` replaces the whole layout. The other keys of the parent's `layout` object (`style`, `direction`...) are kept if the child doesn't write them.
- For `sectionsDict`, every entry of the parent is kept. An entry written in the child is merged field by field with the parent's.

**Operators**

To change how a value is merged, write an object containing one of these keys instead of the value.

| Operator | Effect |
|---|---|
| `{ "$replace": value }` | Sets `value` as is, without merging. Use it to replace a whole object, such as a `sectionsDict` entry or an `events` object. |
| `{ "$remove": true }` | Removes this key from the result, such as a section of `sectionsDict` or `teams`. |
| `{ "$append": [...] }` | Adds elements at the end of the parent's array. |
| `{ "$prepend": [...] }` | Adds elements at the start of the parent's array. It can be combined with `$append`. |
| `{ "$mergeItems": { "2": { ... } } }` | Changes elements of an array by index, starting at 0. Each patch is merged with the same rules. |

An operator object is only read for its operator, the other keys next to it are ignored. The priority is `$replace`, then `$remove`, then `$append` and `$prepend`, then `$mergeItems`.

```json
"Variant": {
  "extends": "Classic",
  "teams": { "$remove": true },
  "sections": {
    "sectionsDict": {
      "Temporary": { "$remove": true },
      "Creatures": { "events": { "$replace": { "onCardsEnter": "await myOtherScript(transitionCards)" } } }
    },
    "autoPlayFromHand": { "Token": "Creatures" }
  },
  "draggableTokens": { "$append": [{ "id": "Poison", "name": "Poison", "image": "https://example.com/poison.png" }] }
}
```

## Mulligan {#gameplay-mulligan}

<FieldGroup id="gameplay-mulligan" />

```json
"mulligan": {
  "startingHandSize": 7,
  "mulliganCount": { "max": 1 },
  "mulliganCycle": {
    "steps": ["toBottom", "draw"],
    "selectionRange": { "min": 7 }
  }
}
```

## New turn {#gameplay-new-turn}

<FieldGroup id="gameplay-new-turn" />

```json
"newTurn": {
  "drawOnStart": true,
  "drawPerTurn": 1
}
```

## Teams {#gameplay-teams}

Adding a `teams` object turns a 4-player room into 2v2: the first two players to join become a team against the other two, and the board automatically switches to the 2v2 layout.

<FieldGroup id="gameplay-teams" />

```json
"teams": {
  "placement": "diagonal",
  "cardsVisibleToTeam": true
},
"newTurn": {
  "turnOrder": "teamsAlternating"
}
```

## Tokens {#gameplay-tokens}

Two arrays that are easy to mix up, because they're both called "tokens". The difference is **what they're attached to**:

::: tip tokens vs draggableTokens
- **`tokens`** belong to a **player**. For example, tracking who currently holds a shared "Crown" token. Never attached to a card.
- **`draggableTokens`** belong to a **card**. Dragged onto one specific card as a marker (a shield, a damage counter). Never held by a player directly.
:::

<FieldGroup id="gameplay-tokens" />

```json
"tokens": [
  { "name": "Crown", "image": "https://example.com/crown.png", "isUnique": true }
]
```

<FieldGroup id="gameplay-draggable-tokens" />

```json
"draggableTokens": [
  { "id": "Shield", "name": "Shield", "image": "https://example.com/shield.png" }
]
```

## Initial board setup {#before-game-start}

Some games deal cards automatically before the first turn: face-down prize cards, a starting board state, and so on. That's `beforeGameStart.initialBoardSetup`, an array of actions, each either drawing from a pile or creating a specific card directly.

<FieldGroup id="before-game-start" />

```json
"beforeGameStart": {
  "initialBoardSetup": [
    { "drawFromTop": "Deck", "count": 3, "destination": "Prize" }
  ]
}
```

::: tip Different setup per seat
`initialBoardSetup` can also be an object keyed by player index instead of a flat array, like `{ "0": [...], "1": [...] }`, when the two seats need different starting boards. Combine with `waitForPlayerTurn` to delay one seat's setup until it's actually their turn.
:::

### Advanced setup options

For games with a pre-match step beyond simple dealing: picking a leader, choosing what goes to the sideboard, letting players decide who starts.

<FieldGroup id="before-game-start-settings" />
<FieldGroup id="board-card-selection-item" />

```json
"beforeGameStart": {
  "boardCategoriesInSideboard": ["Leaders"],
  "boardCardSelection": [
    { "category": "LEADER", "min": 1, "max": 1, "unselectedDestination": "ExileHidden" }
  ],
  "chooseAnotherStartingPlayer": true
}
```

Continue with [Sections & layout →](/sections), where the board itself gets built.
