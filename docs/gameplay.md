# Gameplay

<div class="panel-banner panel-gameplay"><span class="dot"></span> Gameplay panel</div>

Everything under `gameplay.<format>` except `sections` (its own panel — [see Sections & layout](/sections)): the starting hand, how turns flow, tokens, and what's on the board before the first turn.

<span class="pip-legend">
  <span><i class="pip pip-string">S</i> string</span>
  <span><i class="pip pip-number">N</i> number</span>
  <span><i class="pip pip-boolean">B</i> boolean</span>
  <span><i class="pip pip-array">[]</i> array</span>
  <span><i class="pip pip-object">{}</i> object</span>
</span>

::: tip Reminder: the name link
`gameplay.<format>` must be named exactly like the `gameplay` value used in a `deckBuilding.formats[]` entry — that's what connects a deck-building format to the rules on this page.
:::

## General settings {#gameplay-settings}

<FieldGroup id="gameplay-settings" />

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

Two arrays that are easy to mix up, because they're both called "tokens" — the difference is **what they're attached to**:

::: tip tokens vs draggableTokens
- **`tokens`** belong to a **player** — e.g. "who currently has the Monarch". Never attached to a card.
- **`draggableTokens`** belong to a **card** — dragged onto one specific card as a marker (a shield, a damage counter). Never held by a player directly.
:::

<FieldGroup id="gameplay-tokens" />
<FieldGroup id="gameplay-draggable-tokens" />

## Initial board setup {#before-game-start}

Some games deal cards automatically before the first turn — face-down prize cards, a starting board state, and so on. That's `beforeGameStart.initialBoardSetup`: an array of actions, each either drawing from a pile or creating a specific card directly.

<FieldGroup id="before-game-start" />

```json
"beforeGameStart": {
  "initialBoardSetup": [
    { "drawFromTop": "Deck", "count": 3, "destination": "Prize_1" },
    { "drawFromTop": "Deck", "count": 3, "destination": "Prize_2" }
  ]
}
```

::: tip Different setup per seat
`initialBoardSetup` can also be an object keyed by player index instead of a flat array — `{ "0": [...], "1": [...] }` — when the two seats need different starting boards. Combine with `waitForPlayerTurn` to delay one seat's setup until it's actually their turn.
:::

### Advanced setup options

For games with a pre-match step beyond simple dealing — picking a Leader, choosing what goes to the sideboard, letting players decide who starts:

<FieldGroup id="before-game-start-settings" />
<FieldGroup id="board-card-selection-item" />

```json
"beforeGameStart": {
  "boardCategoriesInSideboard": ["Leaders", "Bases"],
  "boardCardSelection": [
    { "category": "LEADERS_DUO", "min": 2, "max": 2, "unselectedDestination": "ExileHidden" }
  ],
  "chooseAnotherStartingPlayer": true
}
```

Continue with [Sections & layout →](/sections) — where the board itself gets built.
