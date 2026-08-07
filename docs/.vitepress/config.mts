import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'gamefile.json',
  description: 'Docs for TCG Arena game creators',
  appearance: 'dark', // default appearance; the light/dark switch itself is hidden in custom.css — this site is dark-only
  cleanUrls: true,

  // Custom domain (documentation.tcg-arena.fr) serves the site at the root —
  // if you ever move back to the default *.github.io/<repo>/ URL, set this
  // to '/<repo>/' instead.
  base: '/',

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Deck building', link: '/deck-building' },
      { text: 'Gameplay', link: '/gameplay' },
      { text: 'Sections & layout', link: '/sections' },
      { text: 'Card & deck files', link: '/content-files' }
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
          { text: 'deckBuilding', link: '/deck-building#deckbuilding-object' },
          { text: 'formats[] entry', link: '/deck-building#format-item' },
          { text: 'deckRulesets{} entry', link: '/deck-building#deck-ruleset-item' }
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
          { text: 'Why arrays?', link: '/sections#why-arrays' },
          { text: 'The layout tree', link: '/sections#the-layout-tree' },
          { text: 'Shared zone', link: '/sections#shared-zone' },
          { text: 'sectionsDict', link: '/sections#sectionsdict' },
          { text: 'Extra decks', link: '/sections#extra-decks' },
          { text: 'Auto-play destinations', link: '/sections#auto-play-destinations' },
          { text: 'Custom sections', link: '/sections#custom-sections' },
          { text: 'Naming conventions', link: '/sections#naming-conventions' }
        ]
      },
      {
        text: '🗂️ Card & deck files',
        items: [
          { text: 'Card file generation script', link: '/content-files#card-file-generation-script' },
          { text: 'Prebuilt decks (decksUrl)', link: '/content-files#prebuilt-decks-decksurl' }
        ]
      }
    ],

    socialLinks: [
      // { icon: 'github', link: 'https://github.com/<your-org>/<your-repo>' }
    ],

    search: {
      provider: 'local'
    },

    // No right-hand outline column — the sidebar already links straight into
    // every section, and dropping it gives the content column its full width.
    outline: false
  }
})
