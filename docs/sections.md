# Sections & layout

<div class="panel-banner panel-sections"><span class="dot"></span> Sections & layout panel</div>

This is the densest part of the file. Three different structures work together under the `sections` key. This chapter takes them one at a time.

<span class="pip-legend">
  <span><i class="pip pip-string">S</i> string</span>
  <span><i class="pip pip-number">N</i> number</span>
  <span><i class="pip pip-boolean">B</i> boolean</span>
  <span><i class="pip pip-array">[]</i> array</span>
  <span><i class="pip pip-object">{}</i> object</span>
</span>

## Why arrays? {#why-arrays}

The confusion almost always comes from the same place: seeing `[ ]` where `{ }` was expected. Here's the rule.

::: tip Rule of thumb
Whenever the game can have **more than one** of something (several sections shown side by side, several tokens, several formats...), it's an **array** `[ ]` of objects, one per instance. Whenever there's only **one** of something at that level (the mulligan settings, the general info), it's an **object** `{ }`.
:::

Three arrays of objects intersect under `sections`. It's their nesting, not any one of them alone, that makes the whole thing hard to read at a glance.

1. **The `layout` tree**: a recursive array of "containers" (rows/columns) that can themselves contain other containers.
2. **The `sectionsDict` dictionary**: not an array, an object mapping each section *name* used in the layout to its settings (size, alignment, visibility...).
3. **Custom sections**: a special section type whose visual content is itself described by a tree of objects (a small UI language).

## The layout tree {#the-layout-tree}

`sections.layout` describes the **visual arrangement** of the board: which sections sit side by side, which are stacked. `direction` controls this literally. `"column"` stacks its children top to bottom, `"row"` places them side by side, left to right. A node can nest, so a column can contain a row as one of its children.

<div class="diagram-scroll">
<svg viewBox="0 0 300 210" width="100%" style="min-width:260px; overflow:hidden;" role="img" aria-label="A column with a section on top, then a nested row below it">
  <g font-family="monospace" font-size="7">
    <text x="150" y="13" text-anchor="middle" fill="#6FA8D6">column</text>
    <rect x="15" y="22" width="270" height="172" rx="4" fill="none" stroke="#4ea8de" stroke-dasharray="4 3"/>
    <rect x="35" y="34" width="230" height="48" rx="3" fill="none" stroke="#52b788"/>
    <text x="150" y="61" text-anchor="middle" fill="#B6BAC8" font-size="8">"Board"</text>
    <text x="150" y="93" text-anchor="middle" fill="#e9c46a">row</text>
    <rect x="35" y="98" width="230" height="82" rx="4" fill="none" stroke="#e9c46a" stroke-dasharray="4 3"/>
    <rect x="51" y="112" width="96" height="52" rx="3" fill="none" stroke="#52b788"/>
    <text x="99" y="141" text-anchor="middle" fill="#B6BAC8" font-size="8">"Mana"</text>
    <rect x="153" y="112" width="96" height="52" rx="3" fill="none" stroke="#52b788"/>
    <text x="201" y="141" text-anchor="middle" fill="#B6BAC8" font-size="8">"Items"</text>
  </g>
</svg>
</div>

That diagram is the visual result of this exact JSON: a column with two children, first a section, then a nested row.

```json
{
  "direction": "column",
  "content": [
    { "section": "Board" },
    {
      "direction": "row",
      "content": [
        { "section": "Mana" },
        { "section": "Items" }
      ]
    }
  ]
}
```

The outer `column` stacks its two children top to bottom: first `Board`, then the row block. Inside that row block, `direction: "row"` places `Mana` and `Items` side by side. That's the whole mechanism. Nest `row`s and `column`s to build any arrangement, exactly like nested `<div>`s on a web page.

Every node in the tree has the same shape:

<FieldGroup id="layout-node" />

```json
{
  "direction": "row",
  "content": [
    { "section": "Bench", "style": { "width": "15vh" } },
    { "section": "Field" }
  ]
}
```

::: tip Building your own
Start with a single leaf (`{ "content": [{ "section": "Board" }] }`), confirm it renders, then add one section at a time. Building the tree incrementally beats trying to write it all in one pass.
:::

## Shared zone {#shared-zone}

Some games have a zone that only exists **once**, shared by every player, instead of being duplicated on each side of the board. For example, a battlefield row in a two-team format. That's `sections.sharedZone`, a sibling of `layout`.

<FieldGroup id="shared-zone" />

```json
"sharedZone": {
  "height": 14,
  "layout": {
    "direction": "column",
    "content": [{ "section": "Attackers" }]
  }
}
```

`sharedZone.layout` uses the exact same node shape as `layout` above. It's a separate tree, not a special node type.

## sectionsDict {#sectionsdict}

Once a section is placed in the `layout` tree, you still need to define **how it behaves**. Is it hidden from the opponent? How big? How aligned? That's `sectionsDict`, **not an array**, an object keyed by the exact name used in the layout.

<FieldGroup id="section-dict-item" />

```json
"sectionsDict": {
  "Board": {
    "isHidden": "no",
    "height": "MEDIUM",
    "alignment": "CENTER"
  }
}
```

::: warning Common mistake
A section name used in `layout` (for example `"section": "Field"`) with no matching entry in `sectionsDict` won't render correctly. The two structures must stay in sync: layout says *where*, the dictionary says *how*.
:::

::: warning No spaces in section names
Every key in `sectionsDict` (and every matching `"section": "..."` in `layout`) must be a single word with no spaces. Use `Extra_Deck` or `ExtraDeck`, never `Extra Deck`. Use `displayedTitle` if you want a label with spaces shown to the player.
:::

### Extra decks

An "extra deck" (a second, separate deck players draw or play from, common in many card games) is just a `sectionsDict` entry with `alignment: "DECK"`. Most of the optional fields aren't needed for a basic one.

```json
"sectionsDict": {
  "Extra-deck": {
    "isHidden": "yes",
    "height": "MEDIUM",
    "alignment": "DECK",
    "displayedTitle": "Extra deck"
  }
}
```

Clicking a card in this section plays it using the section's `autoPlayFromHand` value (below). Use `drawDestinations` on the same entry if drawn cards should scatter to different sections depending on card type instead of a single default.

### Auto-play destinations

`autoPlayFromHand` and `autoPlayFromStack` are dictionaries, not arrays. They map a **card type** to the section it lands in, so each type only needs one destination.

<FieldGroup id="auto-play" />

```json
"autoPlayFromHand": {
  "Creature": "Board",
  "Resource": "Mana",
  "Spell": "Stack"
},
"autoPlayFromStack": {
  "Spell": "Discard"
}
```

### Custom sections {#custom-sections}

A custom section **isn't a separate structure**. It's a normal `sectionsDict` entry, just with `"type": "custom"` instead of the usual `isHidden`/`height`/`alignment` fields. Use it for a section that renders a small UI instead of cards, such as a life or mana counter panel, described as a tree of elements (much like HTML) via `blueprint`.

<FieldGroup id="custom-section" />

```json
"sectionsDict": {
  "Counters": {
    "type": "custom",
    "defaultValue": { "white": 0, "blue": 0 },
    "blueprint": {
      "type": "div",
      "children": [
        {
          "type": "input-number",
          "props": { "value": "{{ game.data.Counters.white }}" },
          "onChange": "game.data.Counters.white = value"
        }
      ]
    }
  }
}
```

A custom section can also react to game events instead of only user input. See the `events` row in the table above (`onStart`, `onNewTurn`, `onOpponentUpdate`).

::: tip Placement matters
Custom sections are often positioned with absolute CSS (`position: absolute`) so they can float over the board. Place them **last** in your `layout` tree, otherwise a section defined after them can end up rendered on top and block their inputs from being clicked.
:::

This mode is more technical than the rest of the file. For a first game, it's fine to define only plain sections and add a custom one later if you need a specific widget.

## Naming conventions {#naming-conventions}

A handful of section names carry built-in meaning, or are reserved outright. No extra config needed beyond naming the section this way (or avoiding the name) in `sectionsDict`.

::: tip Special name: "Mana"
Naming a section **`Mana`** makes the engine display a simple card-count indicator for that zone instead of rendering full cards. Useful for a resource pool where only the count matters, not which cards are in it.
:::

::: warning Reserved names
`Stack`, `Hand`, `Deck`, `Discard`, `Sideboard`, `Remove`, and `RemoveHidden` are used internally by the engine. Don't use them as the name of a new custom section. Only reference them in `sectionsDict` if you're deliberately overriding one of the engine's own built-in sections.
:::

## Cheat sheet

| Structure | Role |
|---|---|
| `layout` | Visual arrangement, who sits next to who. A tree of rows/columns, duplicated per player. |
| `sharedZone` | Same tree shape as `layout`, but rendered once and shared by all players. |
| `sectionsDict` | Behaviour of each named section: size, visibility, alignment. |
| `blueprint` | Custom sections only, a small UI described as a tree of elements. |

::: tip Not sure if something should be an array?
Ask: "can this spot in the game legitimately hold more than one thing side by side?" If yes, array `[ ]`. If it's a fixed set of settings for one single thing, object `{ }`.
:::
