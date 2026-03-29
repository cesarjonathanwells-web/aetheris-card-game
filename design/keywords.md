# AETHERIS: Clash of the Primal Shards -- Keyword Reference

This document provides a comprehensive reference for every keyword in the game, including rules text, interaction notes, and example card interactions.

---

## Universal Keywords

These keywords can appear on cards of any Domain.

---

### Swift

- **Type:** Universal
- **Domain:** Any
- **Rules Text:** This entity can attack the turn it enters play.
- **Detailed Explanation:** Normally, an entity cannot attack during the Battle Phase of the turn it was summoned (often called "summoning fatigue"). Swift removes this restriction entirely. The entity may be declared as an attacker the same turn it enters the battlefield.
- **Interaction Notes:**
  - Swift does not affect blocking. Any entity (with or without Swift) can block on the turn it enters play.
  - Swift does not allow an entity to attack during the opponent's turn or outside the Battle Phase.
  - If an entity gains Swift after it has already been played (e.g., from a Relic or Rite), it can attack that same turn if it has not already been tapped.
  - If an entity with Swift is tapped by an ability before the Battle Phase, it cannot attack (it must be untapped to be declared as an attacker).
- **Example Card Interaction:**
  > You play *Pyraxis Vanguard* (2/1, Swift) during your Main Phase. Immediately after, during your Battle Phase, you declare it as an attacker. Your opponent has no blockers, so it hits directly and breaks 1 Soul Crystal.

---

### Guard

- **Type:** Universal
- **Domain:** Any
- **Rules Text:** This entity must be attacked before the defending player can be targeted by unblocked attackers.
- **Detailed Explanation:** Guard creates an attack restriction. When the defending player controls one or more Guard entities, the attacking player must assign enough attackers to engage all Guard entities before any remaining attackers can be directed at the defending player. If the attacker does not have enough entities to cover all Guards, all their attackers must target Guard entities.
- **Interaction Notes:**
  - Guard does not force the opponent to attack at all. They may skip the Battle Phase entirely.
  - Multiple Guard entities all must be engaged before the player can be hit.
  - If a Guard entity is tapped (e.g., from an ability), it cannot block, but the Guard restriction is also lifted for that entity -- the opponent does not need to "attack into" a tapped Guard entity.
  - Guard does not affect which entities can be chosen as blockers. Guard only restricts attacker assignment.
  - An entity with both Guard and Stealth still has Guard's restriction in effect -- Stealth prevents targeting by abilities, not combat.
- **Example Card Interaction:**
  > Your opponent controls *Luminara Shieldbearer* (1/5, Guard) and *Luminara Cleric* (1/2). You attack with three 2/2 entities. You must assign at least one attacker to the Shieldbearer before any can go unblocked. You assign one to the Shieldbearer and leave the other two unblocked, breaking 2 Soul Crystals.

---

### Stealth

- **Type:** Universal
- **Domain:** Any
- **Rules Text:** This entity cannot be targeted by the opponent's abilities.
- **Detailed Explanation:** Stealth provides protection from targeted effects controlled by the opponent. This includes Rites that say "target entity," activated abilities that say "target," and Blaze effects (since Blaze says "target entity"). Stealth does NOT protect against non-targeted effects.
- **Interaction Notes:**
  - Stealth does NOT prevent blocking. An entity with Stealth can be blocked normally in combat.
  - Stealth does NOT protect against effects that say "all," "each," or "every" -- these are non-targeting.
  - Stealth does NOT protect against the entity's own controller's effects. You can target your own Stealth entity with your own Rites.
  - Haunt is a targeted effect -- Stealth prevents Haunt from attaching to the Stealth entity.
  - Undertow is a targeted effect -- a Stealth entity cannot be bounced by an opponent's Undertow.
  - Ward effects that target are blocked by Stealth. Ward effects that are non-targeting still affect Stealth entities.
- **Example Card Interaction:**
  > Your opponent plays *Tideborn Manipulator* (2/2, Undertow). They try to return your *Shadow Phantom* (3/2, Stealth) to your hand. This fails because Undertow targets and Stealth prevents opponent targeting. Your opponent must choose a different entity or the Undertow effect fizzles.

---

### Drain

- **Type:** Universal
- **Domain:** Any
- **Rules Text:** When this entity destroys another entity in combat, its controller restores 1 Soul Crystal.
- **Detailed Explanation:** If a Drain entity deals lethal combat damage to an opposing entity (damage >= Toughness), its controller takes the top card of their Void and places it face-down as a new Soul Crystal. This restoration happens immediately after the destruction is confirmed in the combat damage step.
- **Interaction Notes:**
  - Drain only triggers from **combat** damage, not from ability damage (e.g., Blaze does not trigger Drain).
  - Drain only triggers when the entity **destroys** another entity. If both entities destroy each other simultaneously, the Drain entity's controller still restores a crystal (Drain checks if the opposing entity was destroyed, not if the Drain entity survived).
  - If the Drain entity's controller already has 5 Soul Crystals, the restoration does nothing.
  - If the controller's Void is empty, the restoration does nothing (there is no card to place).
  - Drain does not trigger when hitting an opponent directly (breaking Soul Crystals is not the same as destroying an entity).
  - Multiple Drain entities destroying multiple enemies in the same combat each trigger separately.
- **Example Card Interaction:**
  > Your *Umbral Reaper* (4/3, Drain) attacks and is blocked by an enemy *Verdantis Treant* (2/4). The Reaper deals 4 damage to the Treant (destroyed, since 4 >= 4). The Treant deals 2 damage to the Reaper (survives, since 2 < 3). Drain triggers: you take the top card of your Void and place it face-down as a Soul Crystal. You now have one more crystal than before the attack.

---

### Volatile

- **Type:** Universal
- **Domain:** Any
- **Rules Text:** This entity is destroyed at the end of the turn.
- **Detailed Explanation:** During the Dusk Phase, after end-of-turn effects resolve, all Volatile entities are destroyed. This happens regardless of whose turn it is. Volatile entities go to their owner's Void when destroyed.
- **Interaction Notes:**
  - Volatile entities CAN trigger "when destroyed" effects such as Haunt.
  - If a Volatile entity gains Anchor, it still gets destroyed (Anchor prevents return to hand/deck, not destruction).
  - Volatile entities are typically very powerful for their cost, reflecting the drawback of being temporary.
  - If a Volatile entity enters play during the Dusk Phase somehow, it is immediately destroyed as part of that Dusk Phase's Volatile check.
  - A Replacement effect that says "instead of being destroyed" CAN save a Volatile entity.
- **Example Card Interaction:**
  > You play *Pyraxis Firestorm Elemental* (6/4, Swift, Volatile) for 2P. It attacks immediately thanks to Swift, breaks a Soul Crystal, then is destroyed during the Dusk Phase. High impact, but temporary.

---

### Anchor

- **Type:** Universal
- **Domain:** Any
- **Rules Text:** This card cannot be returned to its owner's hand or deck by any effect.
- **Detailed Explanation:** Anchor prevents "bounce" effects (return to hand) and "tuck" effects (shuffle into or place on top of deck). This applies to both friendly and enemy effects.
- **Interaction Notes:**
  - Anchor does NOT prevent destruction, exile, or sacrifice. Only return-to-hand and return-to-deck effects are blocked.
  - Undertow cannot affect an entity with Anchor (the return to hand is prevented).
  - If an effect says "return all entities to their owners' hands," Anchor entities are simply not affected by that portion of the effect.
  - Anchor works while the card is on the battlefield. It does not function in hand, Void, or as an Aether source.
  - Anchor applies to the card itself, not to tokens that copy it (unless the token also has Anchor).
- **Example Card Interaction:**
  > Your opponent plays *Tidal Wave* (Rite: Return all entities to their owners' hands). Your *Verdantis Ancient Oak* (5/7, Anchor) stays on the battlefield while all other entities are returned. This makes Anchor a powerful counter to Tideborn bounce strategies.

---

### Piercing

- **Type:** Universal
- **Domain:** Any
- **Rules Text:** When this entity is blocked, excess combat damage (Power minus blocker's Toughness) breaks 1 Soul Crystal.
- **Detailed Explanation:** If a Piercing entity is blocked and its Power is greater than the blocking entity's Toughness, the excess damage "pierces through" and breaks exactly 1 Soul Crystal from the defending player. The crystal break follows normal Soul Crystal rules (reveal, Shatter, add to hand).
- **Interaction Notes:**
  - Piercing always breaks exactly 1 crystal regardless of how much excess damage exists. A 10 Power Piercing entity blocked by a 1 Toughness entity still only breaks 1 crystal.
  - If the blocker has damage prevention (e.g., Sanctify), the prevented damage reduces the damage dealt, which may reduce or eliminate the excess.
  - Piercing only applies when the entity is blocked. If unblocked, it breaks a crystal normally (no double-break).
  - If an entity with Piercing is blocked by a Guard entity and destroys it, the crystal break from Piercing occurs in addition to the Guard entity's destruction.
  - Piercing does not trigger Drain (the crystal break is not "destroying an entity").
  - If a Piercing entity is blocked by multiple blockers (via a special ability), total the blockers' Toughness. If the Piercing entity's Power exceeds that total, 1 crystal breaks.
- **Example Card Interaction:**
  > Your *Crimson Lancer* (5/3, Piercing) attacks. Your opponent blocks with *Forest Sprite* (1/2). The Lancer deals 5 damage to the Sprite (destroyed). Excess damage: 5 - 2 = 3. Since excess > 0, 1 Soul Crystal breaks. Your opponent reveals the crystal and adds it to their hand.

---

### Shatter

- **Type:** Universal
- **Domain:** Any
- **Rules Text:** When this card is revealed as a broken Soul Crystal, activate its Shatter effect for free.
- **Detailed Explanation:** Shatter is unique because it triggers from the Soul Crystal zone, not from the battlefield or hand. When an unblocked attacker (or Piercing excess, or card effect) breaks a Soul Crystal and the revealed card has Shatter, the Shatter effect activates immediately and for free before the card is added to the owner's hand.
- **Interaction Notes:**
  - Shatter does not cost any Aether. It is always free.
  - The Shatter effect is separate from the card's normal effect. After Shatter resolves, the card goes to the player's hand and can later be played normally for its full cost.
  - If multiple Soul Crystals break simultaneously, Shatter effects resolve one at a time, left to right from the crystal owner's perspective.
  - Shatter effects CAN be responded to by Wards.
  - Shatter effects that target still follow targeting rules (including Stealth restrictions).
  - A card can have both Shatter and any other keyword. Its Shatter effect is completely independent of its battlefield abilities.
- **Example Card Interaction:**
  > Two of your crystals break from two unblocked attackers. The first crystal revealed is *Luminara Guardian Angel* (Entity, Shatter: Summon this entity onto the battlefield with 0 cost). It immediately enters play as a 2/4 Guard entity, potentially blocking the second attacker. The second crystal is a generic Rite with no Shatter -- it goes to your hand.

---

## Domain-Specific Keywords

---

## Pyraxis (Fire/Chaos)

### Blaze X

- **Type:** Domain-Specific
- **Domain:** Pyraxis
- **Rules Text:** When this entity enters play, deal X damage to target entity.
- **Detailed Explanation:** Blaze is an "enters the battlefield" triggered ability. When the entity is summoned, its controller must choose a target entity (friendly or enemy) and deal X damage to it. If no valid target exists, the ability does nothing and the entity still enters play.
- **Interaction Notes:**
  - Blaze targets -- it is blocked by Stealth on enemy entities.
  - Blaze damage is ability damage, not combat damage. It does NOT trigger Drain.
  - Blaze resolves before the entity can attack (it triggers during Main Phase when summoned).
  - Blaze can target the entity's own controller's entities (this is rarely beneficial but is legal).
  - If the target is destroyed by Blaze, any "when destroyed" effects trigger normally (e.g., Haunt).
  - Multiple Blaze triggers (if an entity somehow has Blaze 2 and Blaze 3) resolve as separate effects, each requiring a target.
  - Blaze damage does not break Soul Crystals (it targets entities only, not players).
- **Example Card Interaction:**
  > You play *Pyraxis Flame Drake* (3/2, Blaze 2) targeting your opponent's *Tideborn Scholar* (2/2). The Scholar takes 2 damage and is destroyed. The Flame Drake is now on the field as a 3/2 ready to attack next turn.

---

### Ignite

- **Type:** Domain-Specific
- **Domain:** Pyraxis
- **Rules Text:** This card gains a bonus effect if you control at least one other Pyraxis entity.
- **Detailed Explanation:** Ignite checks whether you control at least one other Pyraxis entity at the moment the Ignite effect would apply. For entities, this check typically happens when the entity enters play or when it attacks (depending on the card). For Rites, the check happens on resolution. The specific bonus is described after the Ignite keyword in the card's rules text.
- **Interaction Notes:**
  - "Another Pyraxis entity" means a Pyraxis entity other than the card with Ignite. The Ignite card itself does not count toward its own condition.
  - If the other Pyraxis entity leaves play after the Ignite check passes (for "enters play" effects), the bonus is not retroactively removed. For continuous Ignite effects, losing all other Pyraxis entities turns off the bonus.
  - Dual-domain entities that include Pyraxis count as Pyraxis entities for Ignite.
  - Ignite checks only entities you **control**, not entities in your hand, Void, or Aether Zone.
- **Example Card Interaction:**
  > You control *Pyraxis Ember Imp* (1/1). You play *Pyraxis Berserker* (3/2, Ignite: Gains Swift). Because you control another Pyraxis entity (the Ember Imp), the Berserker gains Swift and can attack immediately.

---

## Tideborn (Water/Mind)

### Foresight X

- **Type:** Domain-Specific
- **Domain:** Tideborn
- **Rules Text:** Look at the top X cards of your deck, then put them back in any order.
- **Detailed Explanation:** Foresight lets you look at and rearrange the top X cards of your deck. You see the cards, decide the order (with any card on top), then place them back. You do not reveal these cards to your opponent. This is powerful for planning future draws, setting up Shatter-heavy crystals, and avoiding dead draws.
- **Interaction Notes:**
  - Foresight does not draw cards. The cards stay on top of the deck.
  - If your deck has fewer than X cards, you look at all remaining cards and reorder them.
  - Foresight can be triggered by "enters play" effects (entities), Rite effects, or Relic activated abilities.
  - Multiple Foresight effects can stack -- if you use Foresight 3 and then Foresight 2, the second Foresight rearranges the top 2 cards that you previously placed.
  - Foresight synergizes with any effect that cares about the top card of your deck.
- **Example Card Interaction:**
  > You play *Tideborn Seer* (1/3, Foresight 3). You look at the top 3 cards: *Tidal Surge* (Rite), *Pyraxis Flamecaller* (Entity with Shatter), and *Aether Relic* (Relic). You place *Pyraxis Flamecaller* on top (so if a Soul Crystal breaks next turn, you draw it) and arrange the other two below it. Next turn, you draw the Flamecaller.

---

### Undertow

- **Type:** Domain-Specific
- **Domain:** Tideborn
- **Rules Text:** When this entity enters play, return target entity to its owner's hand.
- **Detailed Explanation:** Undertow is a bounce effect that triggers when the Undertow entity enters the battlefield. The controller chooses a target entity (friendly or enemy) and returns it to its owner's hand. The targeted entity's "leaves the battlefield" effects trigger, but it is not considered "destroyed" (so Haunt does not trigger, and it does not go to the Void).
- **Interaction Notes:**
  - Undertow targets -- it is blocked by Stealth (on enemy entities) and by Anchor.
  - Bouncing an enemy entity removes all buffs, debuffs, damage, and attachments from it. It returns to its base state in hand.
  - Bouncing a friendly entity can be used to re-trigger "enters play" effects (Blaze, Foresight, Undertow itself, etc.).
  - Bouncing an Aether source is NOT possible with Undertow -- Aether sources are not entities.
  - If the target entity is removed from the battlefield before Undertow resolves (e.g., destroyed by a Ward), the effect fizzles.
  - Undertow can target the Undertow entity itself if you want to return it to your own hand (this is legal but usually wastes the summon).
- **Example Card Interaction:**
  > Your opponent plays their expensive *Verdantis World Tree* (7/8, Flourish). On your turn, you play *Tideborn Tidecaller* (2/3, Undertow), targeting the World Tree. It returns to your opponent's hand. They now need to re-summon it and pay its full cost again. Meanwhile, you have a 2/3 on the field.

---

## Verdantis (Nature/Growth)

### Overgrowth

- **Type:** Domain-Specific
- **Domain:** Verdantis
- **Rules Text:** This effect triggers each time you place an Aether source.
- **Detailed Explanation:** Overgrowth is a triggered ability that activates once each time you place a card into your Aether Zone during your Aether Phase. Since you can place one Aether source per turn, Overgrowth typically triggers once per turn. The specific effect is described on each card.
- **Interaction Notes:**
  - Overgrowth triggers during the Aether Phase, immediately after you place the source.
  - If a card effect allows you to place additional Aether sources (beyond the normal one per turn), Overgrowth triggers for each one.
  - Overgrowth triggers only from YOUR Aether sources, not your opponent's.
  - Multiple Overgrowth effects on different cards all trigger from the same Aether placement.
  - If you choose not to place an Aether source on a given turn, Overgrowth does not trigger.
  - Overgrowth checks only the act of placing, not what card was placed. Placing a Pyraxis card still triggers Verdantis Overgrowth effects.
- **Example Card Interaction:**
  > You control *Verdantis Seedling* (0/1, Overgrowth: Gets +1/+1 permanently). Over the course of 4 turns, you place an Aether source each turn. The Seedling grows from 0/1 to 4/5. By the late game, this small investment has become a major threat.

---

### Flourish

- **Type:** Domain-Specific
- **Domain:** Verdantis
- **Rules Text:** This entity gets +1/+1 for each Aether source you control.
- **Detailed Explanation:** Flourish is a continuous passive ability that scales with the number of Aether sources you control. The bonus updates in real-time: as you place more sources, the entity grows; if sources are somehow removed, the entity shrinks. The bonus is always calculated as +1/+1 per source.
- **Interaction Notes:**
  - Flourish counts ALL your Aether sources, regardless of Domain. A Verdantis Flourish entity benefits from Pyraxis, Tideborn, or any other Domain sources.
  - Flourish is a static ability, not a triggered one. It does not use the stack and cannot be responded to.
  - If a Flourish entity's Toughness is reduced to 0 or less due to source removal (e.g., an effect destroys your Aether sources), the entity is destroyed.
  - Flourish stacks with other buffs and debuffs. A Flourish entity with +1/+1 from Radiance and 5 sources would have base stats + 5/5 (Flourish) + 1/1 (Radiance).
  - Flourish makes Verdantis entities extremely powerful in the late game but weak early when you have few sources.
- **Example Card Interaction:**
  > You play *Verdantis Titan Sapling* (0/1, Flourish) on turn 2 when you have 2 Aether sources. It is a 2/3. By turn 6, you have 6 sources and it is a 6/7 -- comparable to the most expensive entities in the game, but you only paid its original low cost.

---

## Luminara (Light/Order)

### Radiance

- **Type:** Domain-Specific
- **Domain:** Luminara
- **Rules Text:** All other friendly entities gain the stated bonus while this entity is in play.
- **Detailed Explanation:** Radiance is an aura ability that provides a continuous passive buff to every other entity you control. The buff is described in the card's rules text. The buff is active only while the Radiance entity is on the battlefield. If the Radiance entity is destroyed, bounced, or otherwise removed, the buff immediately ends.
- **Interaction Notes:**
  - Radiance affects ALL other friendly entities, not just Luminara entities. A Pyraxis entity benefits from a Luminara Radiance buff.
  - The Radiance entity does NOT buff itself.
  - Multiple Radiance effects stack. Two entities with "Radiance: +1/+0" give all other entities +2/+0 (and each gives the other +1/+0).
  - Radiance is a continuous effect. Entities that enter play after the Radiance entity immediately gain the buff.
  - If losing the Radiance buff would reduce an entity's Toughness to 0 or less (due to accumulated damage now exceeding Toughness), that entity is destroyed.
  - Radiance buffs are not permanent -- they exist only as long as the source is in play.
- **Example Card Interaction:**
  > You control *Luminara Bannerlord* (2/3, Radiance: +1/+1 to all other friendly entities) and three 1/1 Luminara Soldiers. All three Soldiers are effectively 2/2. If the Bannerlord is destroyed, they revert to 1/1. This makes the Bannerlord a high-priority target for your opponent.

---

### Sanctify X

- **Type:** Domain-Specific
- **Domain:** Luminara
- **Rules Text:** Prevent the next X damage dealt to target entity or player.
- **Detailed Explanation:** Sanctify creates a protective shield on a target entity or player. The shield absorbs the next X damage from any source (combat, abilities, effects). Once the shield has absorbed its total, it is consumed.
- **Interaction Notes:**
  - Sanctify is a targeted ability -- it is blocked by Stealth if targeting an opponent's entity (though you would rarely Sanctify an enemy).
  - Applying a new Sanctify to a target that already has an active Sanctify shield replaces the previous shield. They do not stack on the same target.
  - Sanctify can be applied to players as well as entities. When applied to a player, it prevents Soul Crystal breaks (since Soul Crystal breaks require "damage" in the form of unblocked attackers -- the shield would absorb hits). Clarification: each unblocked attacker deals "1 hit" to break a crystal. Sanctify on a player prevents X such hits.
  - Sanctify shields persist across turns until consumed. They do not expire at end of turn.
  - Sanctify can be applied at any time during the Main Phase as an activated ability (or whenever the card specifies).
  - If a single source deals more damage than the remaining shield, the shield absorbs what it can and the excess damage is dealt normally.
- **Example Card Interaction:**
  > You play *Luminara Priest* (1/3, Sanctify 2 -- on entry, prevent the next 2 damage to target entity). You target your *Luminara Bannerlord* (2/3). Later, your opponent's *Pyraxis Flamecaller* uses Blaze 1, dealing 1 damage to the Bannerlord. The Sanctify shield absorbs 1 damage (1 point of shield remains). The Bannerlord takes no damage.

---

## Umbrath (Shadow/Void)

### Consume

- **Type:** Domain-Specific
- **Domain:** Umbrath
- **Rules Text:** Sacrifice another entity you control to activate this ability.
- **Detailed Explanation:** Consume is an activated ability with a sacrifice cost. To use it, you must choose another entity you control and send it to the Void (sacrifice it). Then the Consume effect resolves as described on the card. The sacrificed entity is considered "destroyed" for the purposes of triggers like Haunt.
- **Interaction Notes:**
  - You must sacrifice a DIFFERENT entity -- you cannot sacrifice the Consume entity to its own ability (unless the card specifically says "sacrifice this entity").
  - Sacrifice is a cost, not an effect. The sacrifice happens before the ability resolves. If the ability is somehow countered, you still lost the entity.
  - Consume can be activated multiple times per turn if you have enough entities to sacrifice and the card does not specify a usage limit.
  - Sacrificed entities trigger all "when destroyed" and "leaves the battlefield" effects.
  - Tokens sacrificed via Consume are removed from the game (they do not go to the Void).
  - Consume pairs powerfully with entities that have Haunt (sacrifice them to trigger their Haunt, then use the Consume effect).
- **Example Card Interaction:**
  > You control *Void Devourer* (3/3, Consume: Gains +2/+2 until end of turn) and two 1/1 *Umbral Wraith* tokens. You sacrifice both tokens one at a time to Consume twice, making the Devourer a 7/7 until end of turn. Both tokens are removed from the game (they are tokens). The Devourer attacks as a 7/7.

---

### Haunt

- **Type:** Domain-Specific
- **Domain:** Umbrath
- **Rules Text:** When this entity is destroyed, it attaches to target enemy entity, giving it -1/-1 permanently.
- **Detailed Explanation:** Haunt triggers when the Haunt entity is destroyed by any means (combat, ability damage, sacrifice, card effects). Its controller chooses a target enemy entity. That entity receives a permanent -1/-1 modification to its stats. The Haunt card itself goes to the Void normally.
- **Interaction Notes:**
  - Haunt targets -- it is blocked by Stealth on the target entity.
  - If no valid enemy entity exists when Haunt triggers, the effect does nothing.
  - The -1/-1 is permanent and persists even if the original Haunt entity is later returned from the Void.
  - If the -1/-1 reduces the target's Toughness to 0 or less, the target is immediately destroyed.
  - Multiple Haunt effects can stack on the same entity (-1/-1, then another -1/-1 = -2/-2 total).
  - Haunt triggers from sacrifice (via Consume), making it a synergistic combo.
  - Bouncing (returning to hand) the haunted entity removes the -1/-1 debuff (it resets to base state in hand).
  - The -1/-1 is tracked with counters or markers. It persists through turn changes and cannot be "untapped" or "cleared" normally.
- **Example Card Interaction:**
  > Your *Umbral Shade* (2/2, Haunt) is blocked by your opponent's *Verdantis Treant* (2/4). The Treant deals 2 damage to the Shade (destroyed, since 2 >= 2). Haunt triggers: you target the Treant itself, giving it -1/-1 permanently. The Treant is now a 1/3 (with 2 damage this turn, but damage clears at Dusk). After Dusk, it is a clean 1/3 -- permanently weakened. If you had a second Haunt entity die, you could make it 0/2, and a third would destroy it.

---

## Keyword Interaction Matrix

This section covers how keywords interact with each other in common scenarios.

### Swift + Piercing
An entity with both Swift and Piercing can attack the turn it enters play and deal excess damage through blockers. This is an aggressive combination that puts immediate pressure on both the opponent's entities and Soul Crystals.

### Guard + Drain
A Guard entity with Drain creates a defensive entity that heals you when it destroys attackers. Since Guard forces the opponent to attack it, and Drain triggers when it destroys attackers in combat, this is a powerful sustain combination.

### Stealth + Haunt
An entity with both Stealth and Haunt is hard to remove with targeted abilities, and when it dies in combat, it still weakens an enemy entity. The opponent must use non-targeted removal or unfavorable combat trades to deal with it.

### Volatile + Swift
The classic "glass cannon" combination. The entity enters play, attacks immediately (Swift), then is destroyed at end of turn (Volatile). Designed for burst damage with significant stat bonuses to offset the temporary nature.

### Anchor + Flourish
An Anchor entity with Flourish cannot be bounced back to hand, making it resilient against Tideborn control strategies. Combined with Verdantis ramp (lots of Aether sources), this creates a growing threat that is very hard to remove.

### Consume + Haunt
Sacrificing a Haunt entity to a Consume ability triggers Haunt's "when destroyed" effect. This lets you voluntarily activate Haunt at the time of your choosing while also powering up the Consume entity.

### Radiance + Guard
A Radiance entity that grants Guard to other entities (e.g., "Radiance: All other friendly entities gain Guard") forces the opponent to deal with a wall of blockers before they can target the player. Removing the Radiance entity becomes critical.

### Undertow + Overgrowth
Bouncing your own Overgrowth entity and replaying it does not reset the permanent Overgrowth counters if the card says "permanently." However, if the Overgrowth effect is a static buff (not counter-based), returning to hand and replaying it does reset the entity to base stats.

### Foresight + Shatter
Using Foresight to arrange cards with Shatter near the top of your deck means those cards are more likely to become Soul Crystals. If they do become crystals and are broken, their Shatter effects trigger for free, providing excellent defensive value.

### Blaze + Ignite
An entity with both Blaze and Ignite might read: "Blaze 2, Ignite: Blaze deals 4 damage instead." This conditional upgrade makes Pyraxis entity-based removal devastating when you have board presence.

---

## Comprehensive Keyword List (Alphabetical)

| Keyword | Type | Domain | One-Line Summary |
|---|---|---|---|
| Anchor | Universal | Any | Cannot be returned to hand or deck. |
| Blaze X | Domain | Pyraxis | Deal X damage to target entity on entry. |
| Consume | Domain | Umbrath | Sacrifice another entity to activate ability. |
| Drain | Universal | Any | Restore 1 Soul Crystal when destroying in combat. |
| Flourish | Domain | Verdantis | +1/+1 per Aether source you control. |
| Foresight X | Domain | Tideborn | Look at and reorder top X cards of deck. |
| Guard | Universal | Any | Must be attacked before the player. |
| Haunt | Domain | Umbrath | On death, target enemy entity gets -1/-1 permanently. |
| Ignite | Domain | Pyraxis | Bonus if you control another Pyraxis entity. |
| Overgrowth | Domain | Verdantis | Triggers each time you place an Aether source. |
| Piercing | Universal | Any | Excess blocked damage breaks 1 Soul Crystal. |
| Radiance | Domain | Luminara | Aura granting a bonus to all other friendly entities. |
| Sanctify X | Domain | Luminara | Prevent next X damage to target entity or player. |
| Shatter | Universal | Any | Free effect when revealed as broken Soul Crystal. |
| Stealth | Universal | Any | Cannot be targeted by opponent's abilities. |
| Swift | Universal | Any | Can attack the turn it enters play. |
| Undertow | Domain | Tideborn | Bounce target entity to owner's hand on entry. |
| Volatile | Universal | Any | Destroyed at end of turn. |
