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

## 2. Home page — camera choreography

The Home page repeats a **4-phase pattern** for each of the 3 pit stops. Each phase is scroll-scrubbed (tied to scroll position via GSAP + ScrollTrigger), not autoplaying — the visitor controls pacing by scrolling.

**Phase A — Drive (chase cam)**
Camera sits behind and slightly above the car as it travels toward the next garage entrance. Camera position and car position move together at a fixed offset, so the relationship never breaks.

**Phase B — Dive in**
Car slows and parks at the garage entrance. Camera detaches from the chase position and glides through the garage opening toward the interior content wall. This is the highest-risk phase for jank — keep the camera path simple (a single eased curve, not multiple direction changes).

**Phase C — Hold**
Camera settles on the content wall/zone inside the garage. Minimal or no camera movement — this is a reading beat, not a motion beat. Content (project details, work metrics, or contact card) is fully visible here.

**Phase D — Pull out**
Camera reverses back to the chase position behind the car. Car then resumes driving (re-enters Phase A for the next pit stop, or heads to the finish line after Pit 3).

**Per-pit content:**

- **Pit 1 — Projects:** garage interior shows small physical representations of each project (a screen displaying the Code-Bhasha interface, a trophy-style object for the hackathon win) rather than a flat text wall.
- **Pit 2 — Work:** garage interior styled like a real pit crew bay — tools, a timing-board display showing real metrics (450ms→300ms API latency, 30% load speed improvement) presented like lap-time telemetry.
- **Pit 3 — Contact:** the quietest garage — a single light over a contact card, deliberately calmer than the previous two since this beat is the ask, not a showcase.

**Ending:** after Pit 3, the car pulls away toward a finish/checkered-flag moment, transitioning into the footer (large visual + contact menu). A "keep exploring" prompt here should point to Play, Projects, or Work for visitors who want more than the cinematic showed.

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
