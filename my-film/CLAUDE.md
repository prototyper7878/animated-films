# Chronicle Reels — Remotion Director & Animator Rules (`CLAUDE.md`)

## Format & Delivery
- **Resolution & Frame Rate:** `1920x1080` (`16:9`) at `30` fps.
- **Runtime:** `2` to `3` minutes long (`3,600` to `5,400` frames at `30` fps) for full films (plus short test clips when requested), framed with thin black bars at top and bottom.
- **Sound Effects & Audio:** No voiceover. All sound effects and audio cues are synthesized purely in code (Web Audio / PCM synthesis in code, zero external audio files, zero stock audio, zero AI audio) so audio is 100% original, royalty-free, and copyright-safe for YouTube.
- **Visuals:** Everything is drawn declaratively in code in Remotion (`SVG` / React / Canvas) with zero AI video or stock footage.

## Look & Lighting
- **Canvas & Floor:** Very dark backgrounds (`#06080c` to `#0c1017`) with a thin grey floor line (`#475569`) in a side-on view, like a 2D video game.
- **Light Sources:** Light comes only from objects in the scene—a lamp, a phone, a street light, the moon, or a spotlight—creating big soft radial glows.
- **Props:** Simple flat shapes with thin, wobbly grey outlines.

## Original Characters & Accent Choice
- **Protagonist:** Original character in **Teal/Cyan (`#38bdf8`)** with a big round head, no neck, dot eyes, one line for each eyebrow, one line for the mouth, and long noodle limbs with no fingers. Most of the emotion is driven by the eyebrows.
- **The Shadow:** The same body silhouette, pure black (`#030406`) and taller, with a glowing outline in the accent colour **Amber Gold (`#f59e0b`)** and two slit eyes. Represents his inner voice and grows bigger as he gets weaker.

## Text & Typography
- **Font:** `Comic Neue` across scene text, counters, and title elements.
- **Narrator Lines:** Small, white, centered at top, **8 words maximum**, fading smoothly in and out.
- **Shadow Lines:** Rendered in the accent colour (`#f59e0b`) and positioned beside the shadow.

## Game Feel
- **Day Counter:** Small `DAY` counter in the top left.
- **Rep Counts:** Rep counts pop on screen during training/effort beats.
- **Persistent Item:** After Day 1, he receives one visible item and keeps it for the rest of the film.
- **Impacts & Movement:** Big hits get speed lines and a flash. When he runs, the city scrolls past behind him.

## Animation & Pacing
- **Continuous Motion:** Everything moves smoothly on every frame via `useCurrentFrame()`, `interpolate()`, and `spring()`—never a slideshow.
- **Squash & Stretch:** Applied on impacts, landings, and surges.
- **Camera & Cuts:** Locked camera, slow push-ins on emotional moments, hard cuts to close-ups of objects.
- **Shot Lengths:** Calm shots hold `4` to `8` seconds (`120` to `240` frames); montage shots hold about `1` second (`~30` frames).

## Title Card
- **Duration:** Final `12` seconds (`360` frames) on full films (or clean outro on short tests).
- **Sequence:** The film's one word types on letter by letter in big white letters with a wavy accent colour underline (`#f59e0b`), followed by one white line, one short accent colour line, and a smooth fade to black.
