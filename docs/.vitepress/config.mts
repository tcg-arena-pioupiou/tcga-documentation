import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'TCGA Game Files',
  description: 'Docs for TCG Arena game creators',
  appearance: 'dark', // default appearance; the light/dark switch itself is hidden in custom.css, this site is dark-only
  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
  ],

  // Custom domain (documentation.tcg-arena.fr) serves the site at the root.
  // If you ever move back to the default *.github.io/<repo>/ URL, set this
  // to '/<repo>/' instead.
  base: '/',

  themeConfig: {
    logo: '/favicon.svg',

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Deck building', link: '/deck-building' },
      { text: 'Gameplay', link: '/gameplay' },
      { text: 'Sections & layout', link: '/sections' },
      { text: 'Card & deck files', link: '/content-files' },
      { text: 'Translations', link: '/translations' },
      { text: 'Scripting', link: '/scripting' }
    ],

    sidebar: [
      {
        text: 'Getting started',
        items: [
          { text: 'Introduction', link: '/' },
          { text: 'Quick start', link: '/#quick-start' },
          { text: 'General information', link: '/#general' },
          { text: 'Resources & cards', link: '/#resources' }
        ]
      },
      {
        text: '📘 Deck building',
        items: [
          { text: 'Deck building', link: '/deck-building#deckbuilding-object' },
          { text: 'Formats', link: '/deck-building#format-item' },
          { text: 'Deck rulesets', link: '/deck-building#deck-ruleset-item' }
        ]
      },
      {
        text: '🎮 Gameplay',
        items: [
          { text: 'General settings', link: '/gameplay#gameplay-settings' },
          { text: 'Mulligan', link: '/gameplay#gameplay-mulligan' },
          { text: 'New turn', link: '/gameplay#gameplay-new-turn' },
          { text: 'Teams (2v2)', link: '/gameplay#gameplay-teams' },
          { text: 'Tokens', link: '/gameplay#gameplay-tokens' },
          { text: 'Draggable tokens', link: '/gameplay#gameplay-draggable-tokens' },
          { text: 'Initial board setup', link: '/gameplay#before-game-start' },
          { text: 'Advanced setup options', link: '/gameplay#advanced-setup-options' }
        ]
      },
      {
        text: '🧩 Sections & layout',
        items: [
          { text: 'The layout tree', link: '/sections#the-layout-tree' },
          { text: 'Shared zone', link: '/sections#shared-zone' },
          { text: 'The sectionsDict', link: '/sections#sectionsdict' },
          { text: 'Extra decks', link: '/sections#extra-decks' },
          { text: 'Auto-play destinations', link: '/sections#auto-play-destinations' },
          { text: 'Starting cards on board', link: '/sections#starting-cards-already-on-the-board' },
          { text: 'Custom sections', link: '/sections#custom-sections' },
          { text: 'Naming conventions', link: '/sections#naming-conventions' }
        ]
      },
      {
        text: '🗂️ Card & deck files',
        items: [
          { text: 'Card file', link: '/content-files#card-file' },
          { text: 'Dual faced cards', link: '/content-files#card-file-dual-faced-cards' },
          { text: 'Legality', link: '/content-files#card-file-legality' },
          { text: 'Tokens shortcut', link: '/content-files#card-file-tokens-shortcut' },
          { text: 'Advanced mana', link: '/content-files#card-file-advanced-mana' },
          { text: 'Card file generation script', link: '/content-files#card-file-script' },
          { text: 'Prebuilt decks', link: '/content-files#prebuilt-decks' }
        ]
      },
      {
        text: '🌐 Translations',
        items: [
          { text: 'Translating a card field', link: '/translations#card-field' },
          { text: 'The translation file', link: '/translations#translation-file' }
        ]
      },
      {
        text: '🛠️ Scripting',
        items: [
          { text: 'Custom type sections', link: '/scripting#custom-type-sections' },
          { text: 'The blueprint tree', link: '/scripting#the-blueprint-tree' },
          { text: 'Events', link: '/scripting#events' },
          { text: 'Javascript files', link: '/scripting#javascript-files' },
          { text: 'Accessing cards', link: '/scripting#accessing-cards' },
          { text: 'Accessing game data', link: '/scripting#accessing-game-data' },
          { text: 'Built-in functions', link: '/scripting#using-built-in-functions-to-interact-with-the-board' }
        ]
      }
    ],

    socialLinks: [
      // { icon: 'github', link: 'https://github.com/<your-org>/<your-repo>' }
    ],

    search: {
      provider: 'local'
    },

    // No right-hand outline column. The sidebar already links straight into
    // every section, and dropping it gives the content column its full width.
    outline: false
  }
})
