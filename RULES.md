# AETHERIS: Clash of the Primal Shards -- Official Rulebook

**Version 1.0**

---

## Table of Contents

1. [Game Overview](#1-game-overview)
2. [Win Conditions](#2-win-conditions)
3. [Card Anatomy](#3-card-anatomy)
4. [Card Types](#4-card-types)
5. [Deck Construction](#5-deck-construction)
6. [Game Setup](#6-game-setup)
7. [Turn Structure](#7-turn-structure)
8. [The Aether Resource System](#8-the-aether-resource-system)
9. [Combat](#9-combat)
10. [Soul Crystals and the Shatter Mechanic](#10-soul-crystals-and-the-shatter-mechanic)
11. [Keywords -- Universal](#11-keywords--universal)
12. [Keywords -- Domain-Specific](#12-keywords--domain-specific)
13. [Ward Mechanics](#13-ward-mechanics)
14. [Primal Shard Rules](#14-primal-shard-rules)
15. [Advanced Rules](#15-advanced-rules)
16. [Multiplayer Variant (3-4 Players)](#16-multiplayer-variant-3-4-players)
17. [Quick Reference](#17-quick-reference)

---

## 1. Game Overview

**AETHERIS: Clash of the Primal Shards** is a strategic card game for 2 or more players. Each player takes on the role of a **Shaper**, a powerful being who channels raw **Aether** from the fractured remains of the world to summon entities, cast rites, deploy relics, lay wards, and unleash devastating Primal Shards.

The world of Aetheris is divided into five **Domains**, each representing a primal force:

| Domain | Colors | Identity |
|---|---|---|
| **Pyraxis** | Crimson / Orange | Fire and Chaos. Aggression, direct damage, speed. |
| **Tideborn** | Deep Blue / Cyan | Water and Mind. Control, card advantage, tempo. |
| **Verdantis** | Emerald / Gold | Nature and Growth. Ramp, large creatures, resilience. |
| **Luminara** | White / Silver | Light and Order. Defense, buffs, army synergy. |
| **Umbrath** | Purple / Black | Shadow and Void. Removal, sacrifice, recursion. |

Players build decks drawing from one or more Domains, manage their Aether resources, and try to shatter all of their opponent's Soul Crystals before delivering a final blow.

---

## 2. Win Conditions

A player **wins** the game when:

- An opponent has **zero Soul Crystals** remaining AND that opponent is dealt at least one more point of unblocked combat damage (i.e., an unblocked attacker hits them after their last crystal is already broken).

A player **loses** the game when:

- They meet the defeat condition above.
- They must **draw a card** and their deck is empty (deckout).
- A card effect specifically states they lose the game.

In multiplayer, the last Shaper standing wins.

---

## 3. Card Anatomy

Every card in Aetheris has the following elements:

- **Name**: The unique name of the card.
- **Cost**: The Aether cost to play the card, written as generic cost + domain-specific letters (e.g., `2PP` means 2 generic Aether + 2 Pyraxis Aether, totaling 4 Aether sources tapped).
- **Domain**: Which Domain the card belongs to (shown by color and icon). Some cards are Domainless (generic).
- **Card Type**: Entity, Rite, Relic, Ward, or Primal Shard.
- **Rarity Gem**: Common (gray), Uncommon (green), Rare (blue), Mythic (orange), or Primal (rainbow).
- **Rules Text**: The card's abilities, keywords, and effects.
- **Flavor Text**: Lore and world-building (italicized, no gameplay effect).
- **Entity Stats** (Entities only): **Power / Toughness** (e.g., 3/4 means 3 Power and 4 Toughness).

---

## 4. Card Types

### 4.1 Entity

Entities are the creatures and beings you summon to the battlefield. They have **Power** (damage dealt in combat) and **Toughness** (damage required to destroy them).

- Entities enter play **untapped** but cannot attack the turn they are played unless they have **Swift**. They tap when declared as attackers.
- Entities can block even on the turn they enter play.

> **Example:** *Pyraxis Flamecaller* -- Cost: `1P`, 2/1, "Blaze 1 (When this entity enters play, deal 1 damage to target entity)."

### 4.2 Rite

Rites are one-time effects. You pay their cost, resolve their effect, then place them in your **discard pile** (called the **Void**).

- Rites can only be played during your Main Phase unless they have the text "Play at any time."

> **Example:** *Tidal Surge* -- Cost: `1T`, Rite. "Return target entity with cost 3 or less to its owner's hand."

### 4.3 Relic

Relics are persistent cards that remain on the battlefield. They provide ongoing effects, activated abilities, or passive bonuses.

- Relics stay on the field until destroyed by a card effect or their own ability removes them.
- Relics do not have Power/Toughness and cannot attack or block.

> **Example:** *Verdant Wellspring* -- Cost: `1V`, Relic. "Overgrowth -- Each time you place an Aether source, prevent the next 1 damage dealt to you."

### 4.4 Ward

Wards are set **face-down** on the field and trigger when specific conditions are met. They function similarly to trap cards.

- You may set one or more Wards during your Main Phase by paying their cost and placing them face-down.
- When the trigger condition is met, you **reveal** the Ward, resolve its effect, and then place it in the Void.
- Your opponent does not know what your face-down Wards are until they trigger.
- See Section 13 for full Ward rules.

> **Example:** *Umbral Snare* -- Cost: `1U`, Ward. "Trigger: When an opponent declares an attack with 2 or more entities. Effect: Destroy the attacking entity with the lowest Power."

### 4.5 Primal Shard

Primal Shards are legendary, extremely powerful cards. Each deck may contain **at most 1 Primal Shard**.

- Primal Shards have high costs and game-changing effects.
- See Section 14 for full Primal Shard rules.

> **Example:** *Shard of Pyraxis -- The Undying Flame* -- Cost: `4PPP`, Primal Shard. "When this card enters play, deal 3 damage to ALL enemy entities. As long as this card is in play, your Pyraxis entities gain +2/+0 and Swift."

---

## 5. Deck Construction

- **Deck size**: Minimum 40 cards, maximum 60 cards.
- **Copy limit**: Maximum **3 copies** of any single card (by name).
- **Primal Shard limit**: Maximum **1 Primal Shard** per deck.
- **Domains**: You may include cards from any number of Domains, but managing resources for multiple Domains is more difficult.
- **No side deck** in standard play. Tournament rules may introduce side decks of up to 10 cards.

### Recommended Deck Composition (guideline, not a rule)

| Component | Suggested Count (in a 40-card deck) |
|---|---|
| Entities | 16-22 |
| Rites | 6-10 |
| Relics | 2-5 |
| Wards | 3-6 |
| Primal Shard | 0-1 |

Since any card can become an Aether source, there is no need for dedicated "land" or "energy" cards. However, lower-cost cards are generally better as Aether sources because you sacrifice less power by setting them aside.

---

## 6. Game Setup

1. **Shuffle** your deck thoroughly.
2. **Determine who goes first**: Both players reveal the top card of their deck. The player whose card has the higher cost goes first. If tied, repeat. The revealed cards are shuffled back into their decks. (Alternatively, players may use any mutually agreed-upon random method.)
3. **Draw opening hand**: Each player draws **5 cards**.
4. **Mulligan**: Each player, starting with the first player, may take **one free mulligan** -- shuffle all 5 cards back into the deck and draw a fresh hand of 5.
5. **Set Soul Crystals**: Each player takes the **top 5 cards** of their deck and places them **face-down** in a row in front of them. These are your **Soul Crystals**. You may not look at them.
6. **First-turn rule**: The player who goes first **skips their first Draw step** (during the Dawn Phase) to compensate for the advantage of going first.
7. Play begins.

---

## 7. Turn Structure

Each turn consists of five phases, executed in order:

### 7.1 Dawn Phase

1. **Untap**: Untap all of your tapped cards (Aether sources, entities, relics).
2. **Draw**: Draw 1 card from the top of your deck. (Skipped on the very first turn of the game for the player going first.)
3. **Dawn triggers**: Resolve any abilities that say "At the start of your turn" or "During your Dawn Phase."

### 7.2 Aether Phase

1. You may place **one card** from your hand **face-down** into your Aether Zone. This card becomes an **Aether source**.
2. This is optional -- you are not required to place an Aether source each turn (though you usually should in the early game).
3. See Section 8 for full Aether rules.

### 7.3 Main Phase

This is when you perform most of your actions. During your Main Phase, you may do any of the following **in any order and any number of times** (as long as you can pay the costs):

- **Summon an Entity** by paying its Aether cost.
- **Cast a Rite** by paying its cost and resolving its effect.
- **Deploy a Relic** by paying its cost and placing it on the battlefield.
- **Set a Ward** by paying its cost and placing it face-down.
- **Activate abilities** on entities, relics, or other cards you control (if they have activated abilities).
- **Play a Primal Shard** by paying its cost.

### 7.4 Battle Phase

This is when your entities attack. The Battle Phase has these steps:

1. **Declare Attackers**: Choose which of your untapped entities will attack. Tap each attacker. (Entities with Guard on the opposing side impose restrictions -- see Section 9.)
2. **Defender Assigns Blockers**: Your opponent chooses which of their untapped entities will block, and which attacker each blocker is assigned to. Each blocker is assigned to exactly one attacker. Multiple blockers cannot be assigned to a single attacker unless a card ability allows it.
3. **Ward Trigger Window**: After blockers are assigned, any face-down Wards whose trigger conditions are met may be activated (by either player).
4. **Combat Damage**: All combat damage is dealt **simultaneously**. Each attacker deals damage equal to its Power to its assigned blocker (if any), and each blocker deals damage equal to its Power to the attacker it is blocking.
5. **Destruction**: Any entity whose accumulated damage this combat step is equal to or greater than its Toughness is **destroyed** and placed in its owner's Void (discard pile).
6. **Crystal Break**: Each attacker that was **not blocked** deals its hit to the defending player, breaking exactly **1 Soul Crystal** per unblocked attacker (regardless of Power, unless a card effect says otherwise).
7. **After-combat triggers**: Resolve any "after combat" or "when this entity deals combat damage" effects.

You may only have one Battle Phase per turn. If you choose not to attack, you skip this phase entirely.

### 7.5 Dusk Phase

1. **End-of-turn effects**: Resolve any abilities that say "At the end of your turn" or "During your Dusk Phase."
2. **Volatile destruction**: Destroy all entities with the Volatile keyword.
3. **Damage clears**: Remove all damage from entities that survived combat. (Damage does not persist between turns.)
4. **Hand size check**: If you have more than **7 cards** in hand, discard down to 7. Discarded cards go to your Void.

---

## 8. The Aether Resource System

### 8.1 Core Concept

There are no dedicated resource cards in Aetheris. Instead, **any card** in your hand can be placed face-down as an **Aether source** during your Aether Phase (one per turn).

When a card is placed face-down as an Aether source:
- It is placed in your **Aether Zone** (a designated area in front of you).
- It retains its Domain identity (the domain color is visible on the card back or a domain indicator is printed on a corner visible when face-down -- specific to Aetheris card design).
- It provides **1 Aether of its printed Domain** when tapped.
- It loses all other properties (it is no longer an Entity, Rite, etc.).
- Once placed as an Aether source, it **cannot be returned to your hand** by normal means (some card effects may interact with Aether sources).

### 8.2 Paying Costs

Card costs are written in the format: `{generic number}{domain letter(s)}`.

- **Domain-specific Aether**: Each domain letter in the cost must be paid by tapping an Aether source of that specific domain. `P` = Pyraxis, `T` = Tideborn, `V` = Verdantis, `L` = Luminara, `U` = Umbrath.
- **Generic Aether**: The number can be paid by tapping Aether sources of **any** domain.

**Examples:**

| Cost | Meaning |
|---|---|
| `P` | 1 Pyraxis Aether (1 total) |
| `2P` | 2 generic + 1 Pyraxis (3 total sources tapped) |
| `2PP` | 2 generic + 2 Pyraxis (4 total sources tapped) |
| `1TU` | 1 generic + 1 Tideborn + 1 Umbrath (3 total) |
| `3` | 3 generic Aether of any domain (3 total) |
| `4PPP` | 4 generic + 3 Pyraxis (7 total) |

### 8.3 Multi-Domain Decks

You can build a deck using cards from multiple Domains. However, since domain-specific costs require the matching Aether source, you need to carefully balance which cards you place as Aether sources.

**Example:** You are playing a Pyraxis/Tideborn deck. Your hand contains a Pyraxis entity (cost `2PP`) and a Tideborn rite (cost `1T`). You currently have 2 Pyraxis sources and 1 Tideborn source. You can play the Tideborn rite (tap the Tideborn source for `T`, tap one Pyraxis source for the generic `1`). But to play the Pyraxis entity, you need 2 Pyraxis sources (for `PP`) plus 2 more sources of any type (for the generic `2`) -- so you need at least 4 sources total, 2 of which must be Pyraxis.

### 8.4 Dual-Domain Cards

Some cards belong to two Domains simultaneously. When placed as an Aether source, a dual-domain card can provide 1 Aether of **either** of its two domains (chosen when tapped), but not both.

---

## 9. Combat

### 9.1 Step-by-Step Combat Resolution

**Step 1 -- Declare Attackers:**
The active player (whose turn it is) chooses any number of their untapped entities to attack. Each chosen attacker is tapped (turned sideways).

- Entities **cannot attack the turn they enter play** unless they have **Swift**.
- If the defending player controls one or more entities with **Guard**, the attacking player **must** attack at least one Guard entity before they can direct any attacks at the defending player. If all attackers are assigned, remaining Guard entities do not need to be attacked. The key rule: the defending player cannot be targeted by unblocked attackers while a Guard entity could have been attacked but was not.

**Step 2 -- Assign Blockers:**
The defending player chooses which of their **untapped** entities will block. Each blocker is assigned to exactly one attacker. An attacker can only be blocked by one entity (unless abilities state otherwise). The defending player is not required to block.

- Entities with **Guard** do not have special blocking rules. Guard restricts attackers, not blockers.

**Step 3 -- Ward Window:**
After blockers are assigned, both players (starting with the defending player) may activate any Wards whose trigger conditions are now met. See Section 13.

**Step 4 -- Combat Damage:**
All combat damage is dealt simultaneously:
- Each attacker deals damage equal to its **Power** to the entity blocking it.
- Each blocker deals damage equal to its **Power** to the attacker it is blocking.
- If an attacker is **not blocked**, it is considered to have "hit" the defending player.

**Step 5 -- Destruction Check:**
Any entity that has taken damage equal to or greater than its Toughness is destroyed and placed in its owner's Void.

**Step 6 -- Soul Crystal Break:**
Each unblocked attacker causes the defending player to **break 1 Soul Crystal** (take the top crystal from the row, reveal it, and add it to the defending player's hand -- triggering Shatter effects if applicable). Note: the number of crystals broken equals the number of unblocked attackers, NOT the total Power of those attackers. One attacker = one crystal, regardless of Power.

- Exception: An entity with **Piercing** that is blocked still breaks 1 Soul Crystal if its Power exceeds the blocker's Toughness (excess damage carries through).

**Step 7 -- After-Combat Triggers:**
Resolve any effects that trigger on dealing combat damage, destroying entities in combat, etc.

### 9.2 Combat Example

> **Situation:** You control *Pyraxis Flamecaller* (2/1, Swift) and *Crimson Wyvern* (4/3). Your opponent controls *Tideborn Sentinel* (1/4, Guard) and has 3 Soul Crystals remaining.
>
> **Step 1:** You declare both entities as attackers and tap them. Because your opponent has a Guard entity (Tideborn Sentinel), you must ensure at least one of your attackers is directed at it. You choose to have Crimson Wyvern attack into the Sentinel, and Pyraxis Flamecaller attacks the opponent directly.
>
> **Step 2:** Your opponent assigns Tideborn Sentinel to block Crimson Wyvern. Flamecaller is unblocked.
>
> **Step 4:** Damage resolves simultaneously. Crimson Wyvern deals 4 damage to Tideborn Sentinel. Tideborn Sentinel deals 1 damage to Crimson Wyvern.
>
> **Step 5:** Tideborn Sentinel has 4 damage and 4 Toughness -- it is destroyed. Crimson Wyvern has 1 damage and 3 Toughness -- it survives.
>
> **Step 6:** Pyraxis Flamecaller was unblocked, so 1 Soul Crystal breaks. Your opponent reveals the crystal card and adds it to their hand. If that card has **Shatter**, the Shatter effect triggers immediately for free.
>
> Your opponent now has 2 Soul Crystals remaining.

---

## 10. Soul Crystals and the Shatter Mechanic

### 10.1 Soul Crystals

At the start of the game, each player sets aside the top 5 cards of their deck face-down as **Soul Crystals**. These serve as your "life" in the game.

- You **may not look** at your own Soul Crystals (they are hidden information for both players).
- When a Soul Crystal breaks (from an unblocked attacker or a card effect), it is **revealed** and added to your hand.
- This creates a comeback mechanic: the more damage you take, the more cards you have access to.

### 10.2 Shatter

Some cards have the **Shatter** keyword followed by an effect.

- If a card with Shatter is revealed as a broken Soul Crystal, its Shatter effect triggers **immediately and for free** (you do not pay its Aether cost).
- The Shatter effect resolves before the card goes to your hand.
- After the Shatter effect resolves, the card is added to your hand as normal.
- If a card effect breaks multiple Soul Crystals simultaneously, each Shatter effect triggers in the order the crystals were broken (left to right from the crystal owner's perspective).

> **Example:** Your opponent's unblocked attacker breaks 1 of your Soul Crystals. You reveal *Pyraxis Retribution* (Rite, Shatter: Deal 2 damage to the attacking entity). Before the card goes to your hand, it deals 2 damage to the entity that just hit you. Then the card is added to your hand (where you could later pay its full cost to cast it normally as a Rite).

### 10.3 Soul Crystal Restoration

Under normal circumstances, broken Soul Crystals are not restored. However, the **Drain** keyword and certain card effects can restore them:

- When a crystal is restored, take the **top card of your Void** (discard pile) and place it face-down as a new Soul Crystal.
- The maximum number of Soul Crystals a player can have at any time is **5**. If an effect would restore a crystal and you already have 5, nothing happens.

---

## 11. Keywords -- Universal

These keywords can appear on cards from any Domain.

### Swift
> *This entity can attack the turn it enters play.*

Normally, entities have "summoning fatigue" and cannot attack until your next turn. Swift bypasses this. The entity can still block normally on the turn it enters play regardless of Swift.

### Guard
> *This entity must be attacked before the defending player can be targeted by unblocked attackers.*

If you control one or more Guard entities, your opponent must direct at least enough attackers to target all Guard entities before any attackers can go unblocked toward your Soul Crystals. If the opponent does not have enough attackers to engage all Guard entities, all their attackers must target Guard entities.

**Clarification:** Guard does not force the opponent to attack. They may choose not to attack at all. Guard only restricts which entities can be left unblocked during an attack.

### Stealth
> *This entity cannot be targeted by the opponent's abilities.*

An entity with Stealth cannot be chosen as the target of an opponent's Rites, activated abilities, or other targeted effects. However, Stealth does NOT prevent:
- Being blocked in combat.
- Being affected by non-targeting effects (e.g., "deal 2 damage to ALL entities").
- Being affected by your own abilities.

### Drain
> *When this entity destroys another entity in combat, its controller restores 1 Soul Crystal.*

The restored crystal is created by taking the top card of your Void and placing it face-down as a Soul Crystal. If your Void is empty or you already have 5 Soul Crystals, nothing happens.

### Volatile
> *This entity is destroyed at the end of the turn.*

Volatile entities are destroyed during the Dusk Phase. This applies regardless of whose turn it is -- if a Volatile entity somehow enters play during your opponent's turn, it is destroyed at the end of that turn, not yours.

### Anchor
> *This card cannot be returned to its owner's hand or deck by any effect.*

Anchor prevents bounce effects (return to hand) and shuffle-in effects (return to deck). It does NOT prevent the card from being destroyed, exiled, or sacrificed.

### Piercing
> *When this entity is blocked, excess combat damage breaks 1 Soul Crystal.*

If this entity's Power exceeds the blocking entity's Toughness, the difference in damage carries through and breaks exactly 1 Soul Crystal (not damage equal to the excess -- always exactly 1 crystal, as long as any excess exists).

> **Example:** Your entity has Piercing and 5 Power. It is blocked by an entity with 3 Toughness. The blocker takes 5 damage and is destroyed. The excess is 2 (5 - 3), which is greater than 0, so 1 Soul Crystal breaks.

### Shatter
> *When this card is revealed as a broken Soul Crystal, activate its Shatter effect for free.*

See Section 10.2 for full Shatter rules.

---

## 12. Keywords -- Domain-Specific

### Pyraxis (Fire/Chaos)

**Blaze X**
> *When this entity enters play, deal X damage to target entity.*

Blaze triggers as an "enters play" effect. You choose the target when the entity is summoned. If there are no valid targets, the Blaze effect does nothing. Blaze can target your own entities if needed (though this is rarely advantageous).

**Ignite**
> *This card gains a bonus effect if you control at least one other Pyraxis entity.*

Ignite checks for other Pyraxis entities you control at the moment the Ignite effect would apply. The specific bonus is described in the card's rules text after the Ignite keyword.

> **Example:** *Pyraxis War-Shaman* -- 2/2, Ignite: Gains +2/+0. (If you control another Pyraxis entity, it becomes a 4/2.)

### Tideborn (Water/Mind)

**Foresight X**
> *Look at the top X cards of your deck, then put them back in any order.*

Foresight lets you rearrange the top of your deck. This is powerful for planning future draws and for manipulating which cards end up as Soul Crystals when cards are placed from the top of the deck.

**Undertow**
> *When this entity enters play, return target entity to its owner's hand.*

Undertow is a bounce effect that triggers on entry. The target entity is returned to its owner's hand (not the Undertow entity's controller's hand). This can target your own entities if desired (to re-trigger "enters play" effects). Undertow cannot target entities with Anchor.

### Verdantis (Nature/Growth)

**Overgrowth**
> *This effect triggers each time you place an Aether source.*

Overgrowth abilities activate every time you place a card into your Aether Zone during your Aether Phase. The specific effect is described on the card.

> **Example:** *Verdant Guardian* -- 1/1, Overgrowth: Gets +1/+1 permanently. (Each turn you place an Aether source, this entity grows.)

**Flourish**
> *This entity gets +1/+1 for each Aether source you control.*

Flourish is a continuous, passive effect. The bonus updates dynamically as you gain or lose Aether sources. A Flourish entity with base stats 0/1 that you control alongside 5 Aether sources would be a 5/6.

### Luminara (Light/Order)

**Radiance**
> *All other friendly entities gain the stated bonus while this entity is in play.*

Radiance provides a passive aura that buffs all other entities you control. The bonus is lost immediately if the Radiance entity leaves play. Multiple Radiance effects stack.

> **Example:** *Luminara Bannerlord* -- 2/3, Radiance: All other friendly entities gain +0/+1. (All your other entities get +0/+1 as long as the Bannerlord is on the field.)

**Sanctify X**
> *Prevent the next X damage dealt to target entity or player.*

Sanctify creates a damage shield. The shield lasts until the specified damage is absorbed or the entity/player it is applied to leaves the game. Sanctify shields do not stack on the same target from the same source -- applying a new Sanctify to the same target replaces the old shield.

### Umbrath (Shadow/Void)

**Consume**
> *Sacrifice another entity you control to activate this ability.*

Consume is an activated ability cost. You must sacrifice (destroy and send to Void) one of your other entities to use the Consume ability. The sacrificed entity's "when destroyed" effects still trigger.

> **Example:** *Void Devourer* -- 3/3, Consume: Gains +2/+2 until end of turn. (Sacrifice one of your other entities to make the Devourer a 5/5 until end of turn.)

**Haunt**
> *When this entity is destroyed, it attaches to target enemy entity, giving it -1/-1 permanently.*

When a Haunt entity is destroyed (by any means), its controller chooses an enemy entity. That entity receives a permanent -1/-1 debuff. If this reduces the target's Toughness to 0 or less, the target is also destroyed. The Haunt card is placed in the Void after the effect resolves (it does not remain attached physically -- use a counter or marker to track the debuff).

---

## 13. Ward Mechanics

### 13.1 Setting a Ward

- Wards are played during your **Main Phase** by paying their Aether cost and placing them **face-down** in your Ward Zone.
- Your opponent can see that you have placed a face-down card, but they do not know what it is.
- There is no limit to the number of Wards you can have set at once (aside from cards available in your hand and Aether to pay for them).

### 13.2 Triggering a Ward

- Each Ward card has a **trigger condition** (e.g., "When an opponent summons an entity," "When an opponent declares an attack," "When you take damage").
- When the trigger condition is met, you **reveal** the Ward face-up and resolve its effect.
- Wards can be triggered **during either player's turn** as long as the trigger condition occurs.
- After resolving, the Ward is placed in your Void.

### 13.3 Ward Timing and Priority

- When a trigger condition is met, you have the **option** to activate the Ward. You are never forced to activate a Ward (you may choose to save it for a better moment if the same trigger might occur again).
- If both players have Wards that could trigger from the same event, the **defending player's** Wards trigger first, then the active player's Wards.

### 13.4 Ward Chaining

- If a Ward's effect creates a new event that triggers another Ward, the second Ward may be activated in response.
- Ward chains resolve in a **last-in, first-out** order (the most recently triggered Ward resolves first).
- Example: Your opponent attacks. Your Ward triggers and deals damage to the attacker. This damage triggers your second Ward ("When an entity takes damage, draw 1 card"). The second Ward resolves first (draw 1 card), then the first Ward finishes resolving.

### 13.5 Destroying Face-Down Wards

- Some card effects can "destroy target face-down Ward." When this happens, the Ward is sent to the Void **without** revealing it and **without** triggering its effect.
- Effects that destroy Relics do NOT destroy Wards (they are different card types).

---

## 14. Primal Shard Rules

### 14.1 Basics

- Each deck may contain **at most 1 Primal Shard**.
- Primal Shards are always **Mythic or Primal rarity**.
- They have high Aether costs and powerful, often game-changing effects.

### 14.2 Playing a Primal Shard

- Primal Shards are played during your **Main Phase** like other cards, by paying their full Aether cost.
- When a Primal Shard enters play, its effect cannot be countered or negated by Wards or Rites unless a card specifically states it can interact with Primal Shards.

### 14.3 Types of Primal Shards

Primal Shards can function differently depending on their design:

- **Persistent Primal Shards**: Stay on the field like Relics, providing ongoing effects. They can be destroyed by effects that specifically say "destroy target Primal Shard" or "destroy target non-entity card."
- **Burst Primal Shards**: Resolve immediately like Rites and go to the Void.
- **Entity Primal Shards**: Enter play as entities with Power/Toughness in addition to their effects. They follow all entity rules in addition to Primal Shard rules.

### 14.4 Primal Shard as Aether Source

You may place a Primal Shard face-down as an Aether source if you choose. This is a strategic sacrifice, turning your most powerful card into a resource. A Primal Shard placed as an Aether source provides 1 Aether of its printed Domain, like any other card.

---

## 15. Advanced Rules

### 15.1 Simultaneous Effects

When multiple effects trigger at the same time:
1. The **active player** (the player whose turn it is) resolves all of their simultaneous effects first, in any order they choose.
2. Then the **non-active player** resolves their simultaneous effects in any order they choose.

### 15.2 Priority and Response Timing

Aetheris uses a simplified priority system:

- During the **Main Phase**, the active player has priority. They play cards and activate abilities one at a time, fully resolving each before the next.
- After each card is played or ability is activated, the opponent has a **response window** to activate Wards or "Play at any time" Rites.
- During the **Battle Phase**, specific windows exist (after attackers are declared, after blockers are assigned) where both players may activate Wards.
- A player cannot activate Wards or fast effects during the Dawn or Aether Phases.

### 15.3 Targeting Rules

- An effect that says "target" requires you to choose a legal target when the effect is activated.
- If the target becomes illegal before the effect resolves (e.g., it is destroyed or gains Stealth), the effect **fizzles** and does nothing.
- An effect that says "all" or "each" does not target and is not prevented by Stealth.
- You cannot target your own entities with an opponent's abilities, and vice versa, unless the effect specifically says "target any entity."

### 15.4 The Void (Discard Pile)

- Each player has their own Void.
- The Void is **public information** -- either player may look through any Void at any time.
- Cards in the Void can be interacted with by recursion effects (primarily Umbrath cards).

### 15.5 Exile (Removed from Game)

- Some effects "exile" a card. Exiled cards are removed from the game entirely and placed in an exile zone.
- Exiled cards cannot be interacted with by any means unless a card specifically says it can.

### 15.6 Copy Effects

- If a card effect creates a "copy" of an entity, the copy has the same name, stats, abilities, and domain as the original, but it is a separate card (token).
- Tokens that leave the battlefield are removed from the game (they do not go to the Void or hand).

### 15.7 Replacement Effects

- Some effects replace an event with a different outcome (e.g., "If this entity would be destroyed, instead return it to your hand").
- If two replacement effects would apply to the same event, the affected card's controller chooses which one applies.

---

## 16. Multiplayer Variant (3-4 Players)

### 16.1 Overview

Aetheris supports a **free-for-all** multiplayer mode for 3-4 players. The core rules remain the same with the following modifications:

### 16.2 Setup Changes

- Each player starts with **6 Soul Crystals** instead of 5 (to account for being attacked by multiple opponents).
- Players sit in a circle. Turn order proceeds clockwise.
- All players draw their opening hand of 5, then the mulligan window occurs (in turn order).
- The first player still skips their first Draw step.

### 16.3 Combat Changes

- During your Battle Phase, you may attack **any one opponent** (not multiple opponents in the same Battle Phase).
- You declare which opponent you are attacking before assigning attackers.
- Only the attacked opponent may assign blockers and activate defensive Wards.
- Other (non-attacked) players **cannot** activate Wards or intervene in combat unless a card specifically says it can affect other players' combats.

### 16.4 Targeting Changes

- Rites and abilities that say "target opponent" let you choose any one opponent.
- Effects that say "each opponent" affect all other players.
- Effects that say "target player" can target any player, including yourself.

### 16.5 Elimination

- When a player loses, all their cards (on the battlefield, in hand, in the Void, in the Aether Zone) are removed from the game.
- Any effects they controlled that were affecting other players' cards end immediately.
- If a player is eliminated during another player's turn, the current turn continues normally.

### 16.6 Politics and Deals

- Players are free to make deals, alliances, and promises. However, no deal is mechanically binding -- a player may break any promise at any time.
- Cards cannot be traded, given, or lent between players during a game.

### 16.7 Optional: Star Format (5 players)

In a 5-player game, each player is assigned a secret role card. The win conditions change based on roles:
- **2 Guardians**: Win if their paired Guardian's Soul Crystals are intact when the game ends.
- **2 Destroyers**: Win if the player sitting across from them is eliminated.
- **1 Sovereign**: Wins by being the last Shaper standing.

This format encourages deduction and hidden agendas.

---

## 17. Quick Reference

### Turn Phases
| Phase | Actions |
|---|---|
| **Dawn** | Untap all. Draw 1 card. Dawn triggers. |
| **Aether** | Place 1 card face-down as Aether source (optional). |
| **Main** | Play cards, activate abilities, set Wards. |
| **Battle** | Declare attackers, assign blockers, resolve combat. |
| **Dusk** | End-of-turn effects, destroy Volatile entities, clear damage, discard to 7. |

### Domain Letters for Costs
| Letter | Domain |
|---|---|
| P | Pyraxis (Fire/Chaos) |
| T | Tideborn (Water/Mind) |
| V | Verdantis (Nature/Growth) |
| L | Luminara (Light/Order) |
| U | Umbrath (Shadow/Void) |

### Keywords Quick Reference

| Keyword | Type | Summary |
|---|---|---|
| Swift | Universal | Can attack the turn it enters play. |
| Guard | Universal | Must be attacked before the player. |
| Stealth | Universal | Can't be targeted by opponent's abilities. |
| Drain | Universal | Destroying in combat restores 1 Soul Crystal. |
| Volatile | Universal | Destroyed at end of turn. |
| Anchor | Universal | Can't be returned to hand/deck. |
| Piercing | Universal | Excess blocked damage breaks 1 crystal. |
| Shatter | Universal | Free effect when revealed as broken crystal. |
| Blaze X | Pyraxis | Deals X damage to target entity on entry. |
| Ignite | Pyraxis | Bonus if you control another Pyraxis entity. |
| Foresight X | Tideborn | Look at top X cards, reorder them. |
| Undertow | Tideborn | Bounce target entity on entry. |
| Overgrowth | Verdantis | Triggers when you place an Aether source. |
| Flourish | Verdantis | +1/+1 for each Aether source you control. |
| Radiance | Luminara | Aura buff to all other friendly entities. |
| Sanctify X | Luminara | Prevent next X damage to target. |
| Consume | Umbrath | Sacrifice another entity to activate. |
| Haunt | Umbrath | Attaches -1/-1 to enemy entity on death. |

### Soul Crystal Summary
- Start with 5 (6 in multiplayer).
- Unblocked attacker breaks 1 crystal.
- Broken crystal goes to owner's hand.
- Shatter effects trigger for free when revealed.
- Drain restores 1 crystal from Void.
- All crystals broken + one more hit = defeat.

### Deck Building at a Glance
- 40-60 cards.
- Max 3 copies of any card.
- Max 1 Primal Shard.
- Any card can be an Aether source.

---

*AETHERIS: Clash of the Primal Shards is a game of strategy, resource management, and calculated risk. Master the Aether, break the crystals, and become the ultimate Shaper.*
