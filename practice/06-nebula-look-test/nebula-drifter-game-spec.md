# Nebula Drifter: game spec

A very casual, visually rich take on the endless runner in free 3D space. Related files: `nebula-drifter-tech-spec.md`, `nebula-drifter-backlog.md`.

## Current look test

For the look test, visual detail takes priority over frame rate. SL 0 hovers and SL 1–99 represents 0.01–0.99% of light speed. M selects Cruise or Sprint, Q/E roll and ? lists controls. Settings stop travel while the scene stays alive. F explicitly freezes the view.

Choose a destination to fly there under autopilot or teleport to a clear landing point. X cancels autopilot. Pinning a look changes the preview in place. The five regions emphasize open space, crystal clusters, jelly forms, dense filaments and rocky debris respectively.

## Pillars for future gameplay

1. **Always moving.** The entity never stops.
2. **Always something to chase.** At least two interesting objects are visible or hinted at.
3. **Spectacle over realism.**
4. **Smooth first.** Frame rate beats any single effect.

## The player

A living energy entity, organic in feel, with no metal or engines: a glowing core, flowing tendrils and a light trail. It pulses, stretches when boosting and curls into turns.

## Art and audio

- **Style:** smooth, luminous nebulae like telescope imagery, with no grain or brush texture.
- **Space:** mostly black, in three layers: static far nebulae, slowly approaching middle objects and near objects that fly past. Being inside a thick cloud is rare and limited to certain areas.
- **Areas:** Deep void, Neon reef, Soft glow, Inside a nebula and Ember belt, each with its own colors and settings, blending smoothly.
- **Glow:** varies by area, from soft to neon.
- **Music:** gentle and melodic.
- **Reactive sound:** each pickup plays a note in the music's key, so the flight path composes a melody.

## Three layers

- **Background:** static nebulae that never get closer.
- **Middle:** waypoints that approach slowly and guide the player to interesting areas, such as nebula puffs, ringed planets, beacons and spirals.
- **Near:** objects that fly past and that the player mostly interacts with, such as rocks, ice crystals, energy orbs, light rings and jelly creatures.

## Core loop

- A run lasts 10 minutes. The world itself is endless.
- Scan objects by flying close; gather floating particles.
- **Creatures** are collectible discoveries, added to the catalog. They are not dangers.
- **Flow chains:** quick successive pickups brighten the glow and build the music. Breaking a chain has no penalty.
- **Gravity slingshots:** swoop close to a planet for a burst of speed.
- **Rare events:** a comet shower, supernova or giant creature, about once per run.

## Danger

Mild only, no game over. Hitting an asteroid bumps the entity and causes one of these at random:

- **Signal scramble:** the latest scan is corrupted until the player rescans an object.
- **Sensor blackout:** HUD and markers hide for a few seconds.

## Between runs

Saved in the browser: catalog of finds, entity upgrades, unlocked regions, cosmetic trails and colors.

Each run ends with a **postcard**: a snapshot of the best view and a shareable universe seed.

## Later

- **Visible evolution:** collected matter reshapes the entity. Deferred because it is hard to build and playtest.

## Open questions

- How are upgrades and unlocks earned?
- What do upgrades do?
- What else appears on the end-of-run screen?
