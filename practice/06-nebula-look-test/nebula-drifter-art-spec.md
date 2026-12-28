# Nebula Drifter art direction

**Accepted reference** — Part A, revision 2. Compare the five local `NV-Final-*.png` files in `artifacts/Nebula-captures/`. Each has matching settings JSON. The [handover](handover.md) explains how to restore a pose.

## What should catch the eye?

The player is a living plasma form with a luminous core, flowing tendrils and a trailing wake. Preserve its organic silhouette as it pulses, banks and stretches with speed. Avoid mechanical details. Keep enough dark space around bright forms to read their direction of travel.

The sky should feel like luminous telescope imagery. Smooth color transitions, fine filaments and irregular dark lanes give clouds depth. Avoid visible grain, brush texture and fuzzy silhouettes. Keep highlights local to the material. Factory bloom is zero because the developer found the full-screen glow softened objects even with outlines disabled.

## Depth and motion

| Layer | Visual cues | What to check in motion |
| --- | --- | --- |
| Sky | Distant stars and broad nebula bands | Turning reveals more sky. Forward flight should leave distant stars steady. |
| Middle | Puffs, ringed planets, beacons, spirals, suns and black holes | Slow parallax makes landmarks easy to follow. Preserve fine rings and atmospheric edges. |
| Near | Rocks, crystals, orbs, light rings, jelly creatures and dust | Strong parallax conveys speed. Check close rocks, translucent jelly and orb edges against light and dark backgrounds. |

Use the entity and the reticle as stable points of reference. Keep instruments legible without covering the flight path. Reduced motion should preserve the hierarchy of these layers without banking, streaks or speed-dependent lens effects.

## Region references

| Region | Recognizable feature | Review cue |
| --- | --- | --- |
| Deep void | Broad dark gaps, cool blue and violet clouds, sparse objects | Leave room for distant landmarks to stand out. |
| Neon reef | Luminous arcs, paired crystal shards and beacons | Separate the bright shard edges from the background. |
| Soft glow | Soft bands, puffs and drifting jelly forms | Keep soft interiors and distinct silhouettes. |
| Inside a nebula | Warm rose and violet mist, golden filaments and rings | The accepted pass increased background mist. The strongest nearby fog still occurs in local cloud volumes. |
| Ember belt | Narrow amber debris band, tumbling rocks and suns | Preserve dark rock shapes against hot highlights. |

## Look comparisons

In Look lab, use Layers → gallery to isolate a subject. Compare Adaptive, Rim, Ink, Halo and Off with bloom fixed at zero. Planet atmospheres remain visible independently. Inspect exported images at 100% and check for shimmer again in motion.

Empty slots 3–5 offer three variations. Frozen Silence emphasizes sparse icy space, Bioluminescent Reef emphasizes turquoise crystals and Ember Storm emphasizes rapid amber debris. These pin a region. Choose Layers → area → Travel to restore transitions.

## Requested refinements awaiting planning

The [latest feedback](backlog/TODOs.md) asks for continuous surrounding mist throughout Inside a nebula, including between local clouds. It also asks for wider spacing with occasional irregular groups, smooth distant arrivals distinguishable from stars, stable object identity across region changes, and six color variants per type (three common, two uncommon and one rare). Move the target label lower between the reticle and the entity's head. These are review targets for a future pass.

See the [technical spec](nebula-drifter-tech-spec.md) for rendering controls and the [gameplay draft](nebula-drifter-game-spec.md) for proposed interactions and audio.
