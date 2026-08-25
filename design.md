# Design System — Mehtab Sandhu Portfolio ("Pit Stop")

## 1. Visual identity

**Original team livery** (placeholder values — finalize in Phase 1 of `build.md`):

| Role | Color | Hex (starting point) |
|---|---|---|
| Primary — body | Deep navy | `#131A2B` |
| Accent — stripe/number | Amber/gold | `#E0A33C` |
| Secondary — highlights | Off-white | `#F4F2EC` |
| Background — world | Near-black | `#0A0B10` |
| Muted text | Cool gray | `#6E7080` |

These are the colors used in the prototypes built so far. They read as "F1-inspired" without copying any real team's scheme. Final decision on car number, team name, and any decal pattern happens in Phase 1.

**Typography**

- Display / headings: a serif with warmth and presence (e.g. Fraunces) — used sparingly, for names and section titles only
- Body / UI / HUD elements: a monospace (e.g. IBM Plex Mono) — reinforces the "telemetry / broadcast graphics" feel and doubles as the technical, engineering-minded voice appropriate for a developer

**Tone of the whole site:** confident, precise, a little cinematic. No narration text explaining what's happening — the visuals and motion carry the meaning.

## 2. Home page — full structure

The Home page is now two distinct experiences in sequence, not one continuous 3D scene: a **lightweight identity section** (avatar, name, About Me) that loads instantly, and a **lazy-loaded 3D cinematic** entered only by explicit choice. This split fixes the earlier framing/performance problems and keeps the heavy 3D bundle out of every visitor's first load.

### 2.1 Opening reveal (avatar hero)

On load, the visitor's 3D avatar renders large — filling most of the viewport, the clear focal point, nothing competing with it yet. As the visitor begins scrolling (a short scroll range), the camera **orbits partially around the avatar** — a reveal motion, not a full spin. This is a scroll-scrubbed rotation, not autoplay: the visitor's scroll speed controls how fast the orbit happens.

### 2.2 Zoom out & settle

Continuing the same scroll range, the avatar **scales down and repositions** from center-large to a smaller position on the right side of the screen. Simultaneously, the name ("Mehtab Sandhu") and role line fade/settle in on the left. This transition hands off from "avatar as the whole show" to "avatar as a steady visual companion" for the section that follows.

### 2.3 About Me (sticky avatar, progressive text)

The avatar is now pinned/sticky in its smaller right-side position for the remainder of this section. As the visitor scrolls, 2–3 short text fragments crossfade in on the left beside it — one idea per scroll step (who you are, what you build, what you love). Keep each fragment brief; this is not the place for the full bio.

### 2.4 Foreshadow the 3D world

Before the CTA appears, give a small, subtle visual hint of what's below — a thin strip of dark asphalt-toned color or a soft glowing silhouette shape at the bottom edge of the screen. This must be a flat 2D/CSS element, not real 3D geometry — the point is to build anticipation without loading anything heavy yet. As the visitor scrolls closer to the CTA, this hint can grow slightly or brighten.

### 2.5 The CTA — "Enter the 3D world"

A clear, deliberate call to action. Clicking it triggers **one smooth programmatic scroll** to the start of the 3D section — the same familiar feel as an anchor link, not a hijack of scroll behavior. This is also the trigger point for lazy-loading: nothing in the 3D bundle (Three.js, car model, garage geometry) downloads or initializes until this click happens. The "warming up the engine" loading screen plays here, exactly once, while that on-demand load completes — not on every page visit.

### 2.6 The 3D cinematic (fully manual scroll from here)

Once inside, scrolling is entirely visitor-controlled — no autoscroll, no timed reading windows. The visitor sets the pace for the whole sequence below. An honest, visible "skip to Projects page" or "back to top" link should be present throughout this section, so no one feels gated in.

**Final structure (one bay, three walls):** the car drives once to a single pit garage bay, turns in, and parks. From there, the camera does not travel between separate rooms or bays — it rotates in place around a fixed point inside the one room, turning to face a different wall as the visitor scrolls. This is the simplest and smoothest version of the concept: one interior to build in detail, one entry, one exit, and all three content reveals handled by camera rotation rather than translation.

**Phase A — Drive (chase cam)**
Camera sits behind and slightly above the car as it travels down the approach/pit lane toward the garage. Camera position and car position move together at a fixed offset — driven from the same scroll-linked timeline, not separate/uncoordinated animations, to keep the motion gliding rather than snapping.

**Phase B — Turn & dive in**
Car turns right and pulls into the bay, camera following in close behind. Single transition into the interior — highest-risk phase for jank, keep it one simple eased curve.

**Phase C — Face left wall: Projects**
Camera settles inside, facing the left wall. Reading beat, minimal movement.

**Phase C.2 — Face front wall: Work**
Camera rotates (yaws) to face the front wall — the wall facing the pit exit, where a large screen/display naturally sits. Reading beat on arrival.

**Phase C.3 — Face right wall: Contact/Info**
Camera rotates to face the right wall. Reading beat on arrival. Keep the tone calm here, consistent with the original "quietest moment" intent for this content.

**Phase D — Pull out**
Camera retreats back out of the bay, **and the car also exits with it** — both animated together on the same timeline. (Note: an earlier build had the car remain parked while only the camera left — both must move together here.)

**Per-wall content:**

- **Left wall — Projects:** small physical representations of each project (a screen displaying the Code-Bhasha interface, a trophy-style object for the hackathon win) rather than a flat text wall.
- **Front wall — Work:** styled like the reference's wall-mounted screen setup — a timing-board display showing real metrics (450ms→300ms API latency, 30% load speed improvement) presented like lap-time telemetry.
- **Right wall — Contact/Info:** the quietest wall — a single light over a contact card, calmer than the other two.

**Ending:** after the right wall, the car and camera pull out together toward a finish/checkered-flag moment, transitioning into the footer (large visual + contact menu).

## 3. Standalone pages (Projects / Work / Contact)

These pages intentionally do **not** use the 3D engine. Design direction:

- Clean, fast, content-forward layouts built in Figma Make / Framer
- Carry the same color system and typography as Home for continuity
- Telemetry/HUD visual motifs (small stat readouts, sector-style dividers) can echo the Home page's racing aesthetic without needing 3D
- Case studies on the Projects page should read as: problem → build → result, matching the tone already used in this planning process

## 4. Play area — "Build Your Car"

**Stage 1 — Quiz:** 5–10 short questions (personality/style-based, not generic color pickers), each answer nudging a starting livery configuration. Every question must be answered before advancing (input validation, no skipping silently).

**Stage 2 — Customize:** visitor's quiz-generated livery loads onto an orbit-controllable 3D car. Color and decal controls let them adjust freely before continuing.

**Stage 3 — Race:** the visitor's custom car runs a short timed lap on the original track loop. Midway through, a single strategy decision appears (e.g. pit now for a fresh tire vs push on) that measurably affects the final time — this is the moment that shows systems/logic thinking, not just a driving reflex test.

**Stage 4 — Results:** final time displayed, a shareable result card generated, and an optional entry into the Supabase-backed leaderboard (name/handle only, no login).

## 5. UI components

- **Custom cursor:** tire-styled circular cursor on Home and Play, replacing the default system cursor
- **Loading screen:** full-screen burnout animation with a soft engine-warmup sound cue (muted by default, toggle available), gating the page until all assets are preloaded
- **Persistent nav:** thin, unobtrusive bar present on every page including throughout the Home cinematic — Home / Projects / Work / Contact / Play
- **HUD elements (Play + Home telemetry moments):** monospace stat readouts styled like broadcast graphics — sector times, tire compound badges used as skill tags, lap counters

## 6. Sound design

All sound is optional and muted by default with a clear, discoverable toggle — never autoplay loud audio.

- Lamp/engine click on loading screen
- Soft ambient hum during the Home cinematic drive phases
- Mechanical clicks on hover/interaction in garages
- Light engine sound during Play area racing
- All sourced from CC0 libraries (Freesound.org) — no copyrighted audio

## 7. Responsive / mobile design

- Home and Play need a genuinely redesigned lighter experience for mobile — not the desktop 3D scene with fewer polygons, but a deliberately simpler interaction model if needed (e.g. tap-to-advance through the 4 camera phases instead of scroll-scrub, if scroll-scrub proves unreliable on mobile browsers)
- Standalone pages (Projects/Work/Contact) should already be naturally responsive since they're built without 3D
- Every interactive control (quiz, customizer, race controls) needs a touch-friendly equivalent, not just a mouse-based one
