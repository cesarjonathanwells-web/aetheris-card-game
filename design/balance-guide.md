# AETHERIS: Clash of the Primal Shards -- Game Balance Guide

This document defines the balance philosophy, cost curves, rarity guidelines, domain identities, and power-level benchmarks for designing cards in Aetheris.

---

## Table of Contents

1. [Core Balance Philosophy](#1-core-balance-philosophy)
2. [Cost Curve and Stat Baselines](#2-cost-curve-and-stat-baselines)
3. [Keyword Cost Adjustments](#3-keyword-cost-adjustments)
4. [Rarity Guidelines](#4-rarity-guidelines)
5. [Domain Identity -- What Each Domain Should and Should Not Do](#5-domain-identity)
6. [Card Type Balance](#6-card-type-balance)
7. [Archetype Examples by Domain](#7-archetype-examples-by-domain)
8. [Multi-Domain Synergy Guidelines](#8-multi-domain-synergy-guidelines)
9. [Safety Valve Cards](#9-safety-valve-cards)
10. [Power Level Benchmarks by Rarity](#10-power-level-benchmarks-by-rarity)
11. [The Golden Rules of Aetheris Balance](#11-the-golden-rules-of-aetheris-balance)

---

## 1. Core Balance Philosophy

### 1.1 Design Pillars

**Meaningful Choices:** Every card played and every card placed as an Aether source should feel like a meaningful decision. If a card is so powerful that it is always correct to play it, or so weak that it is never correct, the design has failed.

**Domain Identity Over Raw Power:** Each Domain should feel distinct. A Pyraxis deck and a Luminara deck should play fundamentally differently, even at similar power levels. Balance is achieved not just through numbers but through forcing each domain to solve problems in its own way.

**The Comeback Curve:** The Soul Crystal system means that falling behind gives you more cards. This built-in rubber-banding must be respected in design -- overly aggressive cards that break crystals quickly may be giving the opponent more fuel. The best aggressive cards are the ones that close out games before the opponent can use their new cards.

**Resource Tension:** Since any card can become an Aether source, every card in hand has dual value: its effect and its potential as a resource. Cards should be designed so that this tension is interesting, not trivial. Low-cost cards with useful effects are more painful to sacrifice as Aether than high-cost cards you cannot afford to play yet.

**No Strictly Better Cards:** At the same rarity, no card should be strictly better than another in all situations. There should always be a context where the "weaker" card is preferable (different keyword, different domain, different synergy).

### 1.2 Power Budget System

Each card has a **power budget** determined by its total Aether cost. The budget is spent on:
- Base stats (Power and Toughness for entities)
- Keywords and abilities
- Card advantage (drawing, recurring, etc.)
- Flexibility (modal effects, targeting range)

Higher rarity cards can be slightly above the expected budget for their cost, but never by more than one "tier" of advantage.

---

## 2. Cost Curve and Stat Baselines

### 2.1 Entity Stat Baselines ("Vanilla" Stats)

A "vanilla" entity (no abilities, no keywords) has baseline stats based on its total Aether cost. These baselines represent 100% of the stat budget being spent on Power and Toughness.

| Total Cost | Vanilla Baseline | Stat Total (P+T) | Notes |
|---|---|---|---|
| 1 | 1/2 or 2/1 | 3 | One-drops. Aggressive or defensive. |
| 2 | 2/3 or 3/2 | 5 | Early game workhorses. |
| 3 | 3/3 or 4/2 or 2/4 | 6 | The midpoint. Flexible stat spreads. |
| 4 | 4/4 or 5/3 or 3/5 | 8 | Solid midrange. |
| 5 | 5/5 or 6/4 or 4/6 | 10 | Late-midrange threats. |
| 6 | 6/6 or 7/5 or 5/7 | 12 | Big threats. Should have impact. |
| 7 | 7/7 or 8/6 | 14 | Near-finishers. Should feel powerful. |
| 8+ | 8/8+ | 16+ | Game-enders. Must have keywords or impact. |

**Important:** These are maximums for vanilla entities. Adding keywords or abilities REDUCES the stat budget proportionally.

### 2.2 Stat Distribution Philosophy

- **High Power, Low Toughness** (e.g., 4/2): Aggressive, fragile. Pyraxis identity.
- **Balanced** (e.g., 3/3): Versatile, no weakness. Good for multi-domain.
- **Low Power, High Toughness** (e.g., 2/4): Defensive, wall. Luminara and Verdantis identity.
- **Extreme Power** (e.g., 6/1): Glass cannon. Usually paired with Volatile or Swift.
- **Extreme Toughness** (e.g., 1/7): Near-unkillable wall. Must not also have strong offensive keywords.

### 2.3 Rite Cost Guidelines

Rites do not have stats, so their costs are based on effect power:

| Effect Type | Baseline Cost | Example |
|---|---|---|
| Deal 2 damage to target entity | 1 + domain | `1P` |
| Deal 3 damage to target entity | 2 + domain | `2P` |
| Deal 2 damage to ALL enemy entities | 3 + domain | `3P` |
| Draw 1 card | 1 + domain | `1T` |
| Draw 2 cards | 2 + domain | `2T` |
| Draw 3 cards | 4 + domain | `4T` |
| Return target entity to hand | 1 + domain | `1T` |
| Return all enemy entities to hand | 5 + double domain | `5TT` |
| Destroy target entity | 2 + double domain | `2UU` |
| Destroy all entities | 4 + double domain | `4UU` or `4LL` |
| Restore 1 Soul Crystal | 3 + domain | `3L` |
| Place 1 extra Aether source | 1 + domain | `1V` |

### 2.4 Relic Cost Guidelines

Relics provide persistent value, so they cost more than a one-time Rite of similar power:

| Effect Type | Baseline Cost | Example |
|---|---|---|
| Tap: Deal 1 damage to target entity | 2 + domain | `2P` |
| Tap: Draw 1 card (once per turn) | 3 + domain | `3T` |
| Passive: Your entities get +1/+0 | 3 + domain | `3P` |
| Passive: Your entities get +0/+1 | 2 + domain | `2L` |
| Passive: Reduce costs by 1 generic | 4 + domain | `4V` |
| Tap: Restore 1 Soul Crystal (once per turn) | 5 + double domain | `5LL` |

### 2.5 Ward Cost Guidelines

Wards are priced slightly below equivalent Rites because they require a trigger condition (you cannot freely choose when they resolve):

| Effect Type | Baseline Cost | Example |
|---|---|---|
| Deal 2 damage to attacking entity | 1 domain | `P` |
| Return attacking entity to hand | 1 domain | `T` |
| Target entity gains +3/+3 until end of turn | 1 + domain | `1L` |
| Destroy target attacking entity | 1 + double domain | `1UU` |
| Negate a Rite (counter it) | 2 + domain | `2T` |
| When a friendly entity is destroyed, return it to hand | 1 + domain | `1V` or `1T` |

---

## 3. Keyword Cost Adjustments

When an entity has a keyword, its stats must be reduced from the vanilla baseline to compensate. Below is the approximate stat-budget cost of each keyword.

### 3.1 Universal Keywords

| Keyword | Stat Cost | Notes |
|---|---|---|
| Swift | -1 P/T total | Roughly -1/0 or -0/-1 from baseline. |
| Guard | -0 to -1 P/T | Guard is defensive and does not provide tempo advantage. Minor cost. |
| Stealth | -1 P/T total | Strong protective ability. |
| Drain | -1 to -2 P/T total | Powerful in the right context. Scale cost with the entity's combat viability. |
| Volatile | +2 to +3 P/T total | A BONUS, not a cost. Volatile entities gain extra stats to compensate for being temporary. |
| Anchor | -0 P/T | Very situational. Mostly free. |
| Piercing | -1 P/T total | Strong on high-Power entities. |
| Shatter | -0 P/T (on the entity itself) | Shatter is evaluated separately; it triggers from the crystal zone, not the battlefield. The Shatter effect's power determines the card's overall rarity. |

### 3.2 Domain Keywords

| Keyword | Stat Cost | Notes |
|---|---|---|
| Blaze X | -X P/T total | Each point of Blaze damage costs roughly 1 stat point. Blaze 2 = -2 total stats. |
| Ignite | -1 P/T (for the conditional bonus) | The bonus itself can be significant since it requires setup. |
| Foresight X | -1 P/T total (regardless of X) | Information advantage is valuable but doesn't affect the board directly. |
| Undertow | -2 P/T total | Bounce is a powerful tempo effect. |
| Overgrowth | -1 to -2 P/T total | Depends on the Overgrowth effect's power. |
| Flourish | Start at 0/1 base | Flourish entities should start very weak and scale. Base stat total should be 1-2 at most. |
| Radiance | -2 to -3 P/T total | Aura effects multiply across your board. Very powerful, very costly in stats. |
| Sanctify X | -X P/T total | Each point of prevention costs roughly 1 stat point. |
| Consume | -0 to +1 P/T | The sacrifice IS the cost. The entity can have slightly above-curve stats since activating its ability costs a whole entity. |
| Haunt | -1 P/T total | Decent death trigger. Should not be free on large entities. |

---

## 4. Rarity Guidelines

### 4.1 What Rarity Represents

Rarity is NOT purely a measure of power. It represents **complexity, uniqueness, and format impact.**

| Rarity | Gem | Design Philosophy |
|---|---|---|
| **Common** | Gray | Simple, clean, one ability or vanilla. The backbone of any deck. Should teach new players how the game works. No more than 1 keyword. |
| **Uncommon** | Green | Slightly more complex. May have 1-2 keywords or a conditional ability. Enables deck strategies without being build-arounds. |
| **Rare** | Blue | Complex or powerful. May have 2 keywords, unique abilities, or strong effects. Cards you build decks around. |
| **Mythic** | Orange | Highly unique, impactful, and complex. Game-changers when they hit the table. Often have multiple abilities. Should feel special. |
| **Primal** | Rainbow | Reserved exclusively for Primal Shard cards. One per deck maximum. The most powerful and unique effects in the game. |

### 4.2 Rarity Rules

**Common Cards Must:**
- Have at most 1 keyword.
- Have straightforward rules text (no more than 2 sentences of rules text).
- Not create complex board states.
- Not generate card advantage (no "draw 2" at Common).

**Uncommon Cards May:**
- Have up to 2 keywords.
- Have conditional effects (Ignite, etc.).
- Generate minor card advantage (Foresight, draw 1 with a condition).
- Have up to 3 sentences of rules text.

**Rare Cards May:**
- Have 2+ keywords.
- Have powerful standalone effects.
- Generate significant card advantage.
- Have complex interactions with the board state.
- Be efficient "answer" cards to specific strategies.

**Mythic Cards May:**
- Have 3+ keywords or a unique mechanic.
- Warp the game around themselves.
- Have powerful "enters play" and "leaves play" effects.
- Be the centerpiece of an entire archetype.
- NOT be strictly necessary for a deck to function (avoid pay-to-win).

**Primal Cards Must:**
- Be Primal Shards (card type).
- Have a unique, game-changing effect worthy of the 1-per-deck restriction.
- Have a high Aether cost (minimum 5 total).
- Feel legendary and exciting.

### 4.3 Stat Limits by Rarity

| Rarity | Max P+T Above Vanilla | Notes |
|---|---|---|
| Common | At or below vanilla | Commons should not exceed the vanilla baseline for their cost. |
| Uncommon | +1 above vanilla (with significant drawback) | Only with meaningful downside (e.g., Volatile). |
| Rare | +1 above vanilla (with moderate drawback or high domain requirement) | Stronger stats justified by demanding costs. |
| Mythic | +2 above vanilla | Mythics can push stat boundaries. |
| Primal | +3 above vanilla | Primal Shards are intentionally above curve. |

---

## 5. Domain Identity

Each Domain has a clear identity: things it excels at, things it can do adequately, and things it should NEVER do. Respecting these boundaries creates meaningful deck-building decisions and prevents any single domain from being self-sufficient.

### 5.1 Pyraxis (Fire/Chaos)

**Theme:** Aggression, speed, direct damage, chaos.

**Strengths (Pyraxis SHOULD):**
- Deal direct damage to entities and (rarely) players
- Have Swift entities
- Have high-Power, low-Toughness entities
- Finish games quickly (aggro archetype)
- Punish slow, controlling strategies
- Have efficient low-cost entities
- Destroy Relics through "burn" effects

**Adequate (Pyraxis CAN but not best-in-class):**
- Light card draw (impulsive draw: exile top card, play it this turn or lose it)
- Self-damage for powerful effects
- Token generation (small, aggressive tokens)

**Weaknesses (Pyraxis should NEVER):**
- Have efficient large entities (6+ cost entities should be rare and not dominant)
- Draw multiple cards reliably
- Restore Soul Crystals
- Have Guard entities (except at Rare+ with significant cost)
- Counter or negate opponent's cards
- Gain Aether advantage (ramp)
- Bounce entities to hand

### 5.2 Tideborn (Water/Mind)

**Theme:** Control, card advantage, tempo, manipulation.

**Strengths (Tideborn SHOULD):**
- Draw cards efficiently
- Bounce (return to hand) entities
- Counter or negate Rites and abilities
- Manipulate the top of the deck (Foresight)
- Control the tempo of the game
- Have evasive entities (Stealth)
- Manipulate Soul Crystals (arrange them via Foresight)

**Adequate (Tideborn CAN but not best-in-class):**
- Freeze/tap effects (tap target entity, it doesn't untap next turn)
- Light entity removal (through bounce, not destruction)
- Moderate entity stats (balanced but not impressive)

**Weaknesses (Tideborn should NEVER):**
- Deal direct damage efficiently
- Have high-Power aggressive entities
- Destroy entities outright (bounce yes, destroy no)
- Ramp Aether sources
- Restore Soul Crystals
- Have entities with Piercing
- Sacrifice its own cards for effects

### 5.3 Verdantis (Nature/Growth)

**Theme:** Growth, ramp, big creatures, resilience, the long game.

**Strengths (Verdantis SHOULD):**
- Ramp (place additional Aether sources)
- Have the largest entities in the game
- Scale into the late game (Flourish, Overgrowth)
- Regenerate or heal entities
- Have high-Toughness entities
- Benefit from having many Aether sources
- Interact with its own Aether Zone (effects that care about number of sources)

**Adequate (Verdantis CAN but not best-in-class):**
- Token generation (plant/beast tokens)
- Light card draw (tied to Aether placement)
- Destroying Relics and Wards (nature reclaiming artifacts)
- Fighting effects (your entity deals damage equal to its Power to target entity)

**Weaknesses (Verdantis should NEVER):**
- Have efficient low-cost aggressive entities (early game should be weak)
- Deal direct damage to players
- Bounce entities
- Draw cards without conditions
- Counter or negate cards
- Have Swift entities (growth is slow and deliberate)
- Have entity removal that is not combat-based

### 5.4 Luminara (Light/Order)

**Theme:** Defense, protection, unity, army synergy, buffs.

**Strengths (Luminara SHOULD):**
- Have Guard entities (the best Guard entities in the game)
- Buff other entities (Radiance, targeted buffs)
- Prevent damage (Sanctify)
- Restore Soul Crystals (the primary domain for crystal healing)
- Generate tokens (soldier/angel tokens for army building)
- Have anthem effects (global buffs to your board)
- Protect entities from destruction

**Adequate (Luminara CAN but not best-in-class):**
- Light removal (exile-based, conditional: "destroy target entity with Power 4+")
- Card draw (tied to number of entities you control)
- Moderate entity stats (not the biggest, but tough)

**Weaknesses (Luminara should NEVER):**
- Deal direct damage
- Have high-Power aggressive entities without drawbacks
- Ramp Aether sources
- Manipulate the opponent's hand or deck
- Have Stealth entities (Light does not hide)
- Sacrifice its own entities for power
- Bounce entities

### 5.5 Umbrath (Shadow/Void)

**Theme:** Removal, sacrifice, death, recursion, attrition.

**Strengths (Umbrath SHOULD):**
- Destroy entities outright (the best hard removal)
- Sacrifice its own entities for powerful effects (Consume)
- Return cards from the Void (recursion, the only domain that should do this reliably)
- Apply debuffs (Haunt, -X/-X effects)
- Force the opponent to discard cards
- Drain life and resources from the opponent
- Have "death trigger" entities (effects when they die)

**Adequate (Umbrath CAN but not best-in-class):**
- Light card draw (draw from sacrifice or death triggers)
- Moderate entity stats (efficient but not dominant)
- Self-damage effects for power

**Weaknesses (Umbrath should NEVER):**
- Have efficient large entities without sacrifice costs
- Buff other entities
- Prevent damage or restore Soul Crystals
- Counter or negate Rites
- Have Guard entities
- Ramp Aether sources
- Generate tokens (except through recursion or specific death effects)

### 5.6 Domain Identity Matrix

This matrix shows which mechanics each domain has access to, rated as Primary (best-in-class), Secondary (has access), or Tertiary/None (should not have or only at rare+ with significant cost).

| Mechanic | Pyraxis | Tideborn | Verdantis | Luminara | Umbrath |
|---|---|---|---|---|---|
| Direct damage (entities) | **Primary** | None | Tertiary | None | Secondary |
| Direct damage (players) | Secondary | None | None | None | Tertiary |
| Card draw | Tertiary | **Primary** | Secondary | Tertiary | Secondary |
| Entity removal (destruction) | Tertiary | None | None | Tertiary | **Primary** |
| Entity removal (bounce) | None | **Primary** | None | None | None |
| Ramp (extra Aether) | None | None | **Primary** | None | None |
| Damage prevention | None | None | Secondary | **Primary** | None |
| Soul Crystal restoration | None | None | None | **Primary** | Tertiary |
| Buffs (friendly entities) | Tertiary | None | Secondary | **Primary** | None |
| Debuffs (enemy entities) | None | Tertiary | None | None | **Primary** |
| Counter/negate effects | None | **Primary** | None | Tertiary | None |
| Recursion (from Void) | None | None | Tertiary | Tertiary | **Primary** |
| Token generation | Secondary | Tertiary | Secondary | **Primary** | Tertiary |
| Discard (force opponent) | None | Tertiary | None | None | **Primary** |
| Self-sacrifice | None | None | None | None | **Primary** |
| Deck manipulation | None | **Primary** | None | None | None |
| Relic/Ward destruction | Secondary | Tertiary | **Primary** | Tertiary | Secondary |
| Guard | Tertiary | Tertiary | Secondary | **Primary** | None |
| Swift | **Primary** | Tertiary | None | Tertiary | Secondary |
| Stealth | None | **Primary** | None | None | Secondary |
| Piercing | **Primary** | None | Secondary | None | Tertiary |

---

## 6. Card Type Balance

### 6.1 Recommended Deck Composition

A well-balanced deck should roughly follow this distribution (for a 40-card deck):

| Card Type | Count Range | Percentage | Purpose |
|---|---|---|---|
| Entities | 16-22 | 40-55% | Your primary win condition and board presence. |
| Rites | 6-10 | 15-25% | Removal, card draw, utility. |
| Relics | 2-5 | 5-12% | Persistent advantage engines. |
| Wards | 3-6 | 8-15% | Reactive defense, surprise plays. |
| Primal Shard | 0-1 | 0-2% | Optional game-changer. |

### 6.2 Why These Ratios Matter

**Entities** form the core because Aetheris is fundamentally a combat-oriented game. Without entities, you cannot attack, break crystals, or win. Decks that skew too heavily toward Rites/Relics will lack board presence.

**Rites** provide interaction and flexibility. Too few Rites means you cannot answer threats. Too many means you lack proactive plays.

**Relics** provide compounding value over time. They are best in small numbers because they do not directly affect the board when played, and drawing too many creates "do nothing" turns.

**Wards** add depth and mind games. Too few and your opponent plays without fear. Too many and you are purely reactive with no proactive strategy.

### 6.3 Card Type Design Rules

**Entities:**
- Should form 50-60% of each Domain's card pool.
- Every cost point from 1 to 6 should have at least 2-3 entity options per Domain.
- Cost 7+ entities should be rare and impactful (2-4 per Domain total).

**Rites:**
- Should form 20-25% of each Domain's card pool.
- Each Domain should have efficient removal/interaction at Common and Uncommon.
- Powerful Rites should be Rare or Mythic.

**Relics:**
- Should form 10-15% of each Domain's card pool.
- Most Relics should be Uncommon or Rare.
- Relics at Common should have simple, easy-to-understand effects.

**Wards:**
- Should form 10-15% of each Domain's card pool.
- Wards should exist at all rarities.
- Common Wards should have simple triggers and effects.
- The best Wards are Uncommon/Rare to prevent overly defensive gameplay at low investment.

---

## 7. Archetype Examples by Domain

Each Domain should support at least 2-3 distinct deck archetypes. Below are the primary and secondary archetypes for each.

### 7.1 Pyraxis Archetypes

**Blitz Aggro (Primary)**
- Strategy: Play cheap, high-Power Swift entities. Attack every turn. Break crystals fast.
- Key cards: Low-cost Swift entities, burn Rites, Ignite synergies.
- Curve: Very low (majority 1-3 cost).
- Win condition: Break all crystals before opponent stabilizes.
- Weakness: Runs out of cards. Vulnerable to Guard-heavy boards.

**Burn Control (Secondary)**
- Strategy: Use direct damage Rites and Blaze entities to clear the opponent's board, then attack with mid-range threats.
- Key cards: Blaze entities, damage Rites, mid-cost entities (3-5 range).
- Curve: Low to mid (peak at 2-4 cost).
- Win condition: Board control through damage, then chip away at crystals.
- Weakness: Inefficient against high-Toughness entities.

**Pyraxis Tokens (Tertiary)**
- Strategy: Generate many small Pyraxis tokens, then buff them with Ignite and domain-specific anthems.
- Key cards: Token generators, Ignite payoffs, cheap entities.
- Curve: Low (1-3 cost).
- Win condition: Overwhelm with numbers.
- Weakness: Vulnerable to "deal damage to ALL entities" effects.

### 7.2 Tideborn Archetypes

**Tempo Control (Primary)**
- Strategy: Bounce opponent's entities, draw cards, maintain card advantage. Win through inevitability.
- Key cards: Undertow entities, card draw Rites, Foresight for planning.
- Curve: Mid (peak at 2-4 cost).
- Win condition: Out-resource the opponent. Slowly chip with evasive entities.
- Weakness: Slow. Vulnerable to aggressive decks that can deal damage faster than Tideborn can answer.

**Crystal Manipulation (Secondary)**
- Strategy: Use Foresight to stack Shatter cards as Soul Crystals. Benefit defensively from taking damage.
- Key cards: Foresight entities, Shatter cards, defensive Wards.
- Curve: Mid (2-5 cost).
- Win condition: Turn defense into offense. Shatter effects generate massive value when crystals break.
- Weakness: Requires specific cards in specific positions. Inconsistent without Foresight.

**Counter Control (Tertiary)**
- Strategy: Counter and negate the opponent's key plays. Deny their strategy entirely.
- Key cards: Counter Wards, negation Rites, card draw to maintain answers.
- Curve: Low to mid (cheap answers, mid-range threats).
- Win condition: Lock the opponent out of meaningful plays, then win with any entity.
- Weakness: Must answer the right threats. Can be overwhelmed by decks that play many cheap threats.

### 7.3 Verdantis Archetypes

**Ramp (Primary)**
- Strategy: Place extra Aether sources rapidly. Deploy massive entities ahead of curve. Overwhelm with size.
- Key cards: Ramp Rites ("place an additional Aether source"), Flourish entities, Overgrowth triggers.
- Curve: Skips the middle -- plays 1-2 cost ramp early, then jumps to 5-7 cost threats.
- Win condition: Play entities that are bigger than anything the opponent can handle.
- Weakness: Slow early game. Vulnerable to fast aggro. Ramp cards are weak topdecks in late game.

**Overgrowth Engine (Secondary)**
- Strategy: Build around Overgrowth triggers. Every Aether source placed generates value.
- Key cards: Multiple Overgrowth entities, Relics with Overgrowth, Rites that place extra Aether.
- Curve: Low to mid (cheap Overgrowth entities, mid-cost payoffs).
- Win condition: Incremental advantage through Overgrowth triggers snowballing.
- Weakness: Slow to start. Requires multiple Overgrowth cards to be effective.

**Verdantis Midrange (Tertiary)**
- Strategy: Play efficiently-statted entities at every point on the curve. Out-value the opponent.
- Key cards: Above-curve entities, fight effects, light card draw.
- Curve: Even distribution across 2-6 cost.
- Win condition: Play the best entity at every cost and overwhelm through quality.
- Weakness: Lacks the explosive power of dedicated archetypes.

### 7.4 Luminara Archetypes

**Token Army (Primary)**
- Strategy: Generate many tokens. Buff them with Radiance and anthem effects. Win through numbers.
- Key cards: Token generators, Radiance entities, anthem Relics.
- Curve: Low to mid (cheap tokens, mid-cost buffers).
- Win condition: Build a wide board, buff everything, attack with overwhelming force.
- Weakness: Vulnerable to "destroy all entities" effects. Losing a key Radiance entity collapses the board.

**Fortress Defense (Secondary)**
- Strategy: Build an impenetrable defense with Guard entities and Sanctify. Restore crystals. Win through attrition.
- Key cards: Guard entities, Sanctify abilities, crystal restoration cards.
- Curve: Mid (3-5 cost Guard entities, defensive Wards).
- Win condition: Outlast the opponent. Never lose crystals. Win slowly with chip damage.
- Weakness: Very slow. Can be outpaced by ramp or out-valued by recursion. Struggles against evasive threats.

**Luminara Aggro (Tertiary)**
- Strategy: Play cheap Luminara entities, buff them quickly, and attack before opponent stabilizes.
- Key cards: Cheap entities, targeted buffs, Swift (the few Luminara entities that have it).
- Curve: Very low (1-3 cost).
- Win condition: Fast clock backed by protection (Sanctify to keep threats alive).
- Weakness: Limited burn and reach. If the board is cleared, recovery is difficult.

### 7.5 Umbrath Archetypes

**Sacrifice Engine (Primary)**
- Strategy: Sacrifice your own entities for powerful Consume effects. Use Haunt and death triggers for value.
- Key cards: Consume entities, Haunt entities, token generators (as sacrifice fodder), recursion.
- Curve: Mid (3-5 cost sacrifice payoffs, cheap sacrifice fodder).
- Win condition: Generate value from every entity death. Consume creates massive threats.
- Weakness: Requires a board to sacrifice. Without entities, Consume does nothing.

**Recursion Control (Secondary)**
- Strategy: Return cards from the Void repeatedly. Grind the opponent out of resources.
- Key cards: Recursion Rites, Void-interactive Relics, efficient removal.
- Curve: Mid to high (3-6 cost recursion and removal).
- Win condition: Never run out of resources. Recur the same threats until the opponent cannot answer them.
- Weakness: Slow. Vulnerable to exile effects (which remove cards from the game entirely, bypassing the Void).

**Attrition/Discard (Tertiary)**
- Strategy: Force the opponent to discard cards. Destroy their board. Win with whatever survives.
- Key cards: Discard Rites, destruction effects, efficient entities.
- Curve: Low to mid (cheap discard, mid-range removal).
- Win condition: Strip the opponent of options. They cannot play what they do not have.
- Weakness: Ineffective against topdecking (drawing and playing one card at a time). Soul Crystal breaks give the opponent cards back.

---

## 8. Multi-Domain Synergy Guidelines

### 8.1 Philosophy

Multi-domain decks sacrifice consistency (harder to pay domain-specific costs) for versatility (access to two domains' strengths). A well-designed multi-domain pair should complement each domain's weaknesses.

### 8.2 Recommended Pairings

| Pair | Synergy Theme | What Each Adds |
|---|---|---|
| **Pyraxis + Umbrath** | Aggressive Sacrifice | Pyraxis brings speed and damage. Umbrath adds removal and sacrifice synergy. Pyraxis tokens fuel Umbrath Consume. |
| **Pyraxis + Verdantis** | Ramp into Burn | Verdantis ramps Aether. Pyraxis spends it on massive burn effects and mid-range threats. Unusual but explosive. |
| **Tideborn + Umbrath** | Control and Recursion | Tideborn controls the board through bounce and counters. Umbrath provides hard removal and recurs key cards. The ultimate attrition pair. |
| **Tideborn + Luminara** | Protective Tempo | Tideborn provides card advantage and tempo. Luminara protects key entities with Sanctify and Guard. Defensive but inevitable. |
| **Verdantis + Luminara** | Ramp and Protect | Verdantis ramps into big threats. Luminara protects them with Guard, Sanctify, and buffs. A late-game powerhouse. |
| **Verdantis + Umbrath** | Growth and Decay | Verdantis provides big entities and Overgrowth value. Umbrath provides removal and recursion. The "circle of life" pairing. |
| **Luminara + Umbrath** | Light and Shadow | Luminara generates tokens and buffs. Umbrath sacrifices them for power. Unusual flavor, strong mechanics. |
| **Pyraxis + Tideborn** | Aggro-Tempo | Pyraxis brings aggressive entities. Tideborn bounces blockers out of the way and draws cards to fuel the aggression. |
| **Pyraxis + Luminara** | Aggressive Anthem | Pyraxis tokens + Luminara Radiance buffs = many buffed attackers. Wide and aggressive. |
| **Tideborn + Verdantis** | Ramp and Draw | Verdantis ramps. Tideborn draws. Together, they out-resource anyone. Slow but overwhelming. |

### 8.3 Multi-Domain Card Design

Dual-domain cards should:
- Have costs that require BOTH domains (e.g., `1PT` for Pyraxis+Tideborn).
- Have effects that reference or combine mechanics from both domains.
- Be Uncommon or higher rarity (dual-domain at Common creates complexity issues).
- Provide an effect that neither domain could achieve alone, creating a reason to play both.
- When placed as an Aether source, provide either domain (flexible but only one at a time).

### 8.4 Three-Domain Decks

Three or more domains in a single deck is possible but should be extremely challenging to build correctly. Design should not explicitly support three-domain cards at the start. The challenge of managing three Aether source types is the natural balancing factor.

---

## 9. Safety Valve Cards

Safety valve cards are "answers" that must exist in the card pool to prevent any single strategy from being unbeatable. These are cards specifically designed to check powerful strategies.

### 9.1 Required Safety Valves

**Against Aggressive Decks (Crystal Rush):**
- Cheap Guard entities at Common (every domain except Umbrath should have a 2-cost Guard option).
- Efficient damage prevention (Luminara Sanctify at low cost).
- Cheap removal Rites (1-2 cost, at least Common in Pyraxis and Umbrath).
- Wards that punish overcommitting attackers.

> Example safety valve: *Luminara Peacekeeper* -- `1L`, 0/4, Guard. Common. A pure wall that stops early aggression cold.

**Against Control Decks (Lockdown):**
- Entities with Anchor (cannot be bounced by Tideborn).
- Entities with Stealth (cannot be targeted by removal).
- Aggressive entities that punish slow starts.
- Rites that destroy Relics (control often relies on Relic-based engines).

> Example safety valve: *Pyraxis Emberstrike* -- `2PP`, 4/2, Swift, Anchor. Rare. Cannot be bounced, attacks immediately.

**Against Ramp Decks (Verdantis Too Fast):**
- "Destroy target Aether source" effects (very rare, Uncommon+ only, should be expensive or conditional).
- Aggressive entities that end games before ramp pays off.
- Rites that punish having many Aether sources ("deal 1 damage to target player for each Aether source they control").

> Example safety valve: *Pyraxis Aether Disruption* -- `2P`, Rite. "Destroy target Aether source. Deal 1 damage to its controller." Rare.

**Against Token Swarm:**
- "Deal X damage to ALL enemy entities" effects (Pyraxis specialty).
- "Destroy all entities" effects (Umbrath and Luminara at high cost).
- Entities with Piercing (do not care about small blockers).

> Example safety valve: *Pyraxis Firestorm* -- `3PP`, Rite. "Deal 2 damage to each enemy entity." Uncommon.

**Against Recursion (Umbrath Infinite Loop):**
- Exile effects (remove from game, bypassing the Void entirely).
- "Cards in the Void cannot be played or returned" Relics.
- Effects that exile the entire Void.

> Example safety valve: *Luminara Purifying Light* -- `2LL`, Rite. "Exile up to 3 cards from target player's Void." Uncommon.

**Against Primal Shards:**
- At least one card per Domain that says "Destroy target Primal Shard" or "Destroy target non-entity card."
- Counter Wards that can negate Primal Shards (Tideborn specialty, Rare+).

> Example safety valve: *Tideborn Rift Denial* -- `2TT`, Ward. "Trigger: When an opponent plays a card with cost 6 or more. Effect: Counter that card. It is placed in its owner's Void." Rare.

**Against Ward-Heavy Decks:**
- "Destroy target face-down Ward" effects.
- Effects that force face-down Wards to be revealed.
- Entities that are "immune to Ward effects."

> Example safety valve: *Umbrath Shadow Seeker* -- `2U`, 2/2. "When this entity enters play, look at all face-down Wards your opponent controls. You may destroy one." Uncommon.

### 9.2 Safety Valve Design Rules

- Safety valves should be **efficient but not game-winning**. They answer a problem; they do not win on their own.
- Safety valves should exist at **Uncommon or Rare** so they are accessible but not auto-includes in every deck.
- Every Domain should have at least one way to interact with each major strategy, even if it is not the best answer.
- The best answers should require domain commitment (double domain costs) so that splashing for answers is costly.

---

## 10. Power Level Benchmarks by Rarity

These benchmarks provide concrete examples of what a well-balanced card looks like at each rarity for each card type.

### 10.1 Common Benchmarks

**Common Entity (Aggressive):**
> *Pyraxis Recruit* -- `P`, 2/1. No abilities. A clean, efficient 1-drop for aggressive decks. The 1 Toughness makes it fragile.

**Common Entity (Defensive):**
> *Luminara Sentinel* -- `1L`, 1/3, Guard. A basic Guard entity. Low Power means it only blocks; it does not threaten.

**Common Entity (Versatile):**
> *Verdantis Sapling* -- `1V`, 1/2, Overgrowth: Gets +0/+1 permanently. A slow grower that becomes a solid blocker over time.

**Common Rite:**
> *Pyraxis Bolt* -- `P`, Rite. "Deal 2 damage to target entity." Simple, efficient, clean removal for small threats.

**Common Ward:**
> *Luminara Shield Wall* -- `L`, Ward. "Trigger: When an enemy entity attacks you. Effect: That entity gets -2/-0 until end of turn." Simple combat trick.

### 10.2 Uncommon Benchmarks

**Uncommon Entity:**
> *Tideborn Wavecaller* -- `2T`, 2/3, Foresight 2. A solid body with useful information advantage. Nothing broken, but consistent value.

**Uncommon Entity (Build-Around):**
> *Umbral Specter* -- `2U`, 2/2, Haunt. A decent body that leaves behind value when destroyed. Encourages sacrifice strategies.

**Uncommon Rite:**
> *Tideborn Insight* -- `1T`, Rite. "Draw 2 cards, then place 1 card from your hand on top of your deck." Card advantage with a minor cost (losing one draw's worth of selection).

**Uncommon Relic:**
> *Pyraxis War Banner* -- `2P`, Relic. "Your Pyraxis entities get +1/+0." A simple anthem that encourages commitment to Pyraxis.

**Uncommon Ward:**
> *Verdantis Entangle* -- `1V`, Ward. "Trigger: When an enemy entity attacks. Effect: That entity does not untap during its controller's next Dawn Phase." Tempo disruption.

### 10.3 Rare Benchmarks

**Rare Entity:**
> *Tideborn Leviathan* -- `4TT`, 4/5, Undertow, Stealth. A powerful mid-game threat that bounces an entity on entry and is hard to remove. The double-T cost demands commitment.

**Rare Entity (Finisher):**
> *Verdantis Colossus* -- `5VV`, 3/3, Flourish. With 7+ Aether sources (likely by the time you can cast this), it is a 10/10+. An enormous threat that demands an answer.

**Rare Rite:**
> *Umbrath Dark Pact* -- `2UU`, Rite. "Destroy target entity. Its controller draws 1 card." Unconditional removal with a drawback (giving the opponent a card). The double-U cost prevents easy splashing.

**Rare Relic:**
> *Tideborn Scrying Pool* -- `3T`, Relic. "At the start of your Dawn Phase, Foresight 2. Once per turn, you may pay `1` to draw 1 card." A card advantage engine that requires investment.

**Rare Ward:**
> *Umbrath Death Sentence* -- `1UU`, Ward. "Trigger: When an opponent summons an entity with cost 4 or more. Effect: Destroy that entity." Powerful conditional removal.

### 10.4 Mythic Benchmarks

**Mythic Entity:**
> *Luminara Archangel of Dawn* -- `5LL`, 4/6, Swift, Guard, Radiance: All other friendly entities gain +1/+1. A game-changing entity that provides immediate board impact (Swift), protection (Guard), and buffs the whole team (Radiance). The stats (4/6) are below vanilla for cost 7 (baseline ~7/7) because the keywords are very powerful.

**Mythic Entity:**
> *Umbrath Lord of the Void* -- `5UUU`, 6/6, Consume: Destroy target entity. Haunt. "When this entity enters play, return up to 2 entity cards from your Void to your hand." A recursion powerhouse. The triple-U cost is extremely demanding.

**Mythic Rite:**
> *Pyraxis Cataclysm* -- `4PP`, Rite. "Deal 4 damage to ALL entities and 2 damage to each player (breaking 2 Soul Crystals from each player, including you)." A board wipe that also damages everyone's crystals. High risk, high reward.

**Mythic Relic:**
> *Verdantis World Root* -- `4VV`, Relic. "Overgrowth: When you place an Aether source, draw 1 card. Your Flourish entities get an additional +1/+1 per Aether source." A build-around engine piece for Verdantis ramp.

### 10.5 Primal Benchmarks

**Primal Shard:**
> *Shard of Pyraxis -- The Undying Flame* -- `4PPP`, Primal Shard (Persistent). "When this card enters play, deal 3 damage to ALL enemy entities. As long as this card is in play, your Pyraxis entities gain +2/+0 and Swift." A devastating board clear that also serves as a permanent aggressive buff. 7 total cost, triple Pyraxis commitment.

**Primal Shard:**
> *Shard of Tideborn -- The Infinite Depth* -- `5TTT`, Primal Shard (Persistent). "When this card enters play, draw 3 cards. Once per turn, you may return target entity to its owner's hand without paying any cost. Your opponent's cards cost `1` more to play." Total lockdown if unanswered. 8 total cost, triple Tideborn commitment.

**Primal Shard:**
> *Shard of Verdantis -- The Eternal Bloom* -- `5VVV`, Primal Shard (Persistent). "When this card enters play, place the top 3 cards of your deck as Aether sources. Your Flourish entities gain Anchor and Guard. At the start of your Dawn Phase, restore 1 Soul Crystal." A late-game inevitability engine. 8 total cost.

**Primal Shard:**
> *Shard of Luminara -- The Radiant Aegis* -- `5LLL`, Primal Shard (Persistent). "When this card enters play, restore all broken Soul Crystals (up to 5). Your entities cannot be destroyed by Rites or abilities (they can still be destroyed in combat). Radiance: All friendly entities gain Guard." The ultimate defensive Primal Shard. 8 total cost.

**Primal Shard:**
> *Shard of Umbrath -- The Consuming Void* -- `6UUUU`, Primal Shard (Burst). "Destroy ALL entities (including yours). For each entity destroyed this way, deal 1 damage to your opponent (breaking 1 Soul Crystal per damage). Return up to 3 entities from your Void to the battlefield." A massive board wipe with recursive payoff. 10 total cost, quad Umbrath commitment. This is the most expensive card in the game and should feel like it.

---

## 11. The Golden Rules of Aetheris Balance

These are the overarching principles that should guide every card design decision:

### Rule 1: The Resource Tax
Every card must cost something proportional to its effect. Free effects should not exist outside of Shatter triggers. If something feels "free," increase the cost or add a drawback.

### Rule 2: Domain Commitment Should Be Rewarded
Cards with multiple domain-specific letters in their cost (e.g., `UUU`) should be notably more powerful than their generic-cost equivalents. The difficulty of assembling domain-specific Aether is itself a balancing factor.

### Rule 3: No Uninteractable Win Conditions
Every strategy must have a viable counter. If a combo or strategy cannot be disrupted, it must be redesigned. No card should say "you win the game" without an extremely high cost and meaningful counterplay window.

### Rule 4: The Soul Crystal Economy
Crystal breaks give the opponent cards. Aggressive cards must account for this. The best aggressive cards are those that break crystals AND limit the opponent's ability to use the cards they gain (through tempo, hand disruption, or closing speed).

### Rule 5: Rarity Is Not Power
Higher rarity means more complexity and uniqueness, not strictly more power. A well-built Common-heavy deck should be competitive against a Mythic-heavy deck. Mythics and Primals provide interesting options, not insurmountable advantages.

### Rule 6: Every Card Should Have a Home
No card should be designed without an archetype or strategy in mind. If a card does not fit into any conceivable deck strategy, it should be redesigned. Even niche cards should have a purpose in at least one archetype.

### Rule 7: Benchmark, Then Iterate
Design new cards by comparing them to the benchmarks in this guide. If a card is significantly above the benchmark at its rarity, it needs a drawback, a higher cost, or to be moved to a higher rarity. If it is significantly below, it needs a buff or a lower cost.

### Rule 8: Fun Is the Final Test
A perfectly balanced but boring card is a failure. A slightly pushed but exciting card is acceptable as long as answers exist. Aetheris should be fun to play, and that requires cards that make players excited to draw them.

---

*This balance guide is a living document. As the game evolves through playtesting and expansion design, benchmarks and guidelines will be updated to reflect the state of the game.*
