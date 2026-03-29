# AETHERIS: Clash of the Primal Shards

**A strategic card game of fractured worlds and primal power.**

AETHERIS is an original trading card game for 2 players (with multiplayer variant for 3-4). Players take on the role of Shapers — mortals who channel raw Aether flowing through the cracks of a shattered reality to summon entities, cast rites, and battle for dominance across five primal domains.

Drawing inspiration from Magic: The Gathering, Pokemon, Yu-Gi-Oh!, and Duel Masters, AETHERIS combines an elegant resource system (any card can become an Aether source), a built-in comeback mechanic (Soul Crystals that become cards in hand when broken), face-down Ward traps for reactive play, and five deeply thematic domains with unique keywords and strategies.

The game features 150 cards across five domains, each with its own identity, legendary figures, and playstyle — from the aggressive burn of Pyraxis to the patient control of Tideborn, the overwhelming growth of Verdantis, the unified armies of Luminara, and the relentless recursion of Umbrath.

## Project Structure

```
Aetheris/
├── README.md              ← This file
├── RULES.md               ← Complete game rulebook
├── LORE.md                ← World lore, history, and domain details
├── cards/
│   ├── pyraxis.json       ← 30 Pyraxis (Fire/Chaos) cards
│   ├── tideborn.json      ← 30 Tideborn (Water/Mind) cards
│   ├── verdantis.json     ← 30 Verdantis (Nature/Growth) cards
│   ├── luminara.json      ← 30 Luminara (Light/Order) cards
│   └── umbrath.json       ← 30 Umbrath (Shadow/Void) cards
├── art-prompts/
│   ├── pyraxis-prompts.md ← AI art generation prompts for Pyraxis
│   ├── tideborn-prompts.md
│   ├── verdantis-prompts.md
│   ├── luminara-prompts.md
│   └── umbrath-prompts.md
├── design/
│   ├── keywords.md        ← Complete keyword reference
│   └── balance-guide.md   ← Balance philosophy and cost curves
└── tools/
    └── card-renderer.html ← Visual card gallery (open in browser)
```

## Quick Start

1. **Read the rules**: Start with `RULES.md` for the complete game rules.
2. **Explore the cards**: Open `tools/card-renderer.html` in any modern browser, then load the JSON files from `cards/` to browse all 150 cards visually.
3. **Build a deck**: 40-60 cards, max 3 copies of any card, max 1 Primal Shard.
4. **Generate art**: Use the prompts in `art-prompts/` with Midjourney, DALL-E, Stable Diffusion, or any AI image generator.

## Card Summary

| Domain | Element | Cards | Strategy |
|---|---|---|---|
| 🔥 Pyraxis | Fire / Chaos | 30 | Aggressive burn, fast creatures |
| 🌊 Tideborn | Water / Mind | 30 | Control, card draw, tempo |
| 🌿 Verdantis | Nature / Growth | 30 | Ramp, massive creatures |
| ✨ Luminara | Light / Order | 30 | Army buffs, protection |
| 🌑 Umbrath | Shadow / Void | 30 | Sacrifice, recursion |
| | **Total** | **150** | |

Each domain contains: 15 Entities, 6 Rites, 4 Relics, 4 Wards, 1 Primal Shard.

## Using the Card Renderer

1. Open `tools/card-renderer.html` in a web browser.
2. Click "Load Cards" and select all five JSON files from the `cards/` folder.
3. Browse, filter by domain/type/rarity, search by name, and click any card for a detailed view.
4. Use the deck builder sidebar to assemble and export deck lists.

## Credits

Designed with Claude (Anthropic).
