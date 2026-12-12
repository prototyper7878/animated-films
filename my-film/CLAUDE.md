# Chronicle Reels — Remotion Animation Rules (`CLAUDE.md`)

## Format & Delivery
- **Resolution & Frame Rate:** `1920x1080` at `30` fps for main films; `1080x1920` at `30` fps for vertical Shorts/Reels cutdowns; `1280x720` for thumbnails.
- **Runtime:** 2 to 3 minutes for main films (or fast 15–45s vertical Shorts/Reels hooks); letterboxed with thin top/bottom bars when specified.
- **Audio & Visuals:** No voiceover. Procedural Web Audio / Remotion sound effects generated in code so audio is royalty-free and safe for YouTube. All visuals drawn declaratively in code (`SVG` / `Canvas` / React) with zero stock video or external AI video clips.

## Art Direction & Visual Identity
- **Atmosphere:** Deep dark obsidian/charcoal backgrounds (`#07090d` to `#11151d`) with crisp floor baselines and object-sourced light (`radialGradient` glows from lamps, screens, streetlamps, moons, or spotlights).
- **Character & Shadow Motif:** Expressive protagonist paired with a taller dark shadow/inner-voice counterpart highlighted by a glowing accent rim and dynamic eyes that scale with tension.
- **Motion & Pacing:** Continuous frame-driven animation via `useCurrentFrame()` and `interpolate()`/`spring()`. Squash-and-stretch on impacts, locked cameras with slow emotional push-ins, hard cuts to object close-ups, calm holds (4–8s), and rapid montage beats (~1s).
- **Title Card:** Final ~12 seconds featuring letter-by-letter title reveal, accent rule, secondary line, and smooth fade to black.
