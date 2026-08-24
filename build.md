# Build Plan — Mehtab Sandhu Portfolio ("Pit Stop")

## What this project is

A freelance portfolio for Mehtab Sandhu — Full-Stack Engineer & AI Systems builder — built around an original F1 pit-stop metaphor instead of a standard scroll-and-read layout.

The core idea: a visitor lands on a hero identity section, then scrolls into a cinematic 3D world where an original (non-trademarked) race car drives between three pit stops — **Projects**, **Work**, and **Contact** — with the camera diving inside each garage to reveal content, then pulling back out as the car moves to the next stop. Every destination also exists as its own standalone page, reachable from a persistent nav, so the cinematic is an experience, not a gate.

A fourth section, **Play**, is a self-contained mini-game ("Build Your Car"): a short quiz generates a starting livery, the visitor customizes their own car, races it in a timed lap with a mid-lap strategy decision, and gets a shareable result with an optional leaderboard.

No forced narration anywhere. The visitor explores and reads at their own pace; the camera and world do the storytelling.

**Full experience map:** Home (cinematic) → Projects / Work / Contact (standalone deep-dive pages) → Play (the big game).

## Why this direction

Every earlier concept considered (a "workshop" metaphor, a free-roam abstract space) was a good generic device. This one is built from Mehtab's actual material: two real disciplines (full-stack + AI systems) mapped onto two kinds of pit stops, plus a genuine personal passion (Formula 1) instead of a borrowed metaphor. It is the only concept that is unmistakably specific to him rather than swappable with anyone else's portfolio.

**Important constraint:** no real team names, logos, or liveries (e.g. Red Bull) are used anywhere in this build. All car and team identity is original, inspired by racing aesthetics only. This avoids trademark risk on a site carrying Mehtab's real name.

## AI / tool stack — 100% free tier, no subscriptions

| Purpose | Tool | Why / free tier notes |
|---|---|---|
| Fast UI pages (Projects, Work, Contact) | **Figma Make** | Education plan, 3,000 credits/month. Generates working, interactive UI from prompts. |
| UI polish / motion on same pages | **Framer** | Education plan, 1,000 credits/month. Strong at fast, polished marketing-style layouts. |
| Agentic coding & integration | **Google Antigravity** | Free preview, extra usage via Google AI Pro. Writes/debugs code and can browser-test the live site itself. |
| Original 3D concept generation | **Meshy AI** or **Luma AI** | Free tier text/image-to-3D. Used for first-pass car and garage concepts (never real team liveries). |
| 3D asset cleanup, rigging, export | **Blender** | Free, open-source. Wheel rigging, geometry cleanup, glTF export with Draco compression. |
| Animation engine | **Three.js** | Free, open-source. Core 3D rendering for Home and Play. |
| Scroll & camera choreography | **GSAP + ScrollTrigger + MotionPathPlugin** | 100% free since April 2025 (Webflow acquisition made all plugins free, commercial use included). |
| Free 3D filler assets | **Poly Pizza / Sketchfab (CC0 only)** | Free environment props where custom modeling isn't worth the time. |
| Leaderboard backend | **Supabase** | Free tier — small Postgres table for Play area results. |
| Hosting | **Vercel** | Free tier, sufficient for portfolio-level traffic. |
| Sound assets | **Freesound.org (CC0 only)** | Free ambient/UI sound effects. |

Nothing in this stack requires a paid subscription. Antigravity is the only tool with a paid tier at all, and Mehtab already has Google AI Pro credit access for it.

## Build phases

Each phase ends with a checklist. Do not start the next phase until every box in the current one is checked — the phases are ordered so later work depends on earlier decisions being locked (content before assets, assets before scenes, scenes before polish).

---

### Phase 0 — Foundation & Content

- [ ] Final bio copy written (used across Home hero, Work page, and quiz framing)
- [ ] Case study copy written for all 3 projects (Code-Bhasha, AI Stack Auditor, Future.Forge): problem → build → result
- [ ] Work/experience copy written (AnnexCode internship, freelance work) with real metrics (450ms→300ms API latency, 30% mobile load speed)
- [ ] Contact copy + links finalized (email, GitHub, LinkedIn — one consistent identity, not split between "Mehtab Sandhu" and "Mehtab Singh")
- [ ] 5–10 quiz questions drafted for the Play area, each mapped to a livery/design trait
- [ ] Original team identity decided: car number, name, and color palette (no real team branding)

---

### Phase 1 — Identity & Design Direction

- [ ] Full visual design system defined (see `design.md`)
- [ ] Livery concept locked (colors, stripe/decal pattern)
- [ ] Garage interior concepts sketched for all 3 pits (Projects / Work / Contact)
- [ ] Track/circuit layout sketched (original, loosely inspired by a real Grand Prix shape without using its name or branding)
- [ ] Play area flow finalized: Quiz → Customize → Race → Strategy decision → Results

---

### Phase 2 — 3D Asset Creation

- [ ] Car model generated (Meshy/Luma) and cleaned up in Blender
- [ ] Wheels rigged for rotation animation
- [ ] All 3 garage interiors modeled/assembled
- [ ] Track geometry built
- [ ] All models exported as compressed glTF (Draco)
- [ ] Total scene poly count checked against a performance budget (keep it low-poly by design, not by accident)

---

### Phase 3 — Home Cinematic Build

- [ ] Hero section built (identity, name, title, scroll cue)
- [ ] Chase-cam driving sequence working between all 3 pit stops
- [ ] Camera dive-in / hold / pull-out sequence working for Pit 1 (Projects)
- [ ] Same sequence repeated and content-swapped for Pit 2 (Work)
- [ ] Same sequence repeated and content-swapped for Pit 3 (Contact)
- [ ] Ending sequence (finish line → footer) built
- [ ] Persistent nav bar visible throughout, linking to standalone pages and Play
- [ ] Loading screen (burnout animation) built and gates the experience until assets are ready

---

### Phase 4 — Standalone Pages (Projects, Work, Contact)

- [ ] Projects page built in Figma Make / Framer with real case study content
- [ ] Work page built with real experience content and metrics
- [ ] Contact page built with real contact details and links
- [ ] All 3 pages load independently of the Three.js/GSAP bundle (no unnecessary 3D weight)
- [ ] Nav consistent with Home

---

### Phase 5 — Play Area ("Build Your Car")

- [ ] Quiz UI built and functional, answers validated before proceeding
- [ ] Quiz answers correctly generate a starting livery
- [ ] Livery customizer working (real-time color/decal changes on the 3D car)
- [ ] Track loop built with lap timer
- [ ] Mid-lap strategy decision point implemented and affects final time
- [ ] Results screen with shareable card
- [ ] Leaderboard connected to Supabase and tested with multiple entries

---

### Phase 6 — Performance & Smoothness Pass

- [ ] Every page tested for consistent 60fps on a mid-range laptop, not just Mehtab's dev machine
- [ ] devicePixelRatio capped at 2
- [ ] Instancing used for any repeated geometry
- [ ] No asset pop-in after loading screen completes
- [ ] Mobile fallback designed and tested (not just "3D disabled")
- [ ] Antigravity browser-agent pass completed to catch stutter/jank not visible by eye

---

### Phase 7 — Launch

- [ ] Full cross-browser test (Chrome, Safari, Firefox)
- [ ] Full cross-device test (desktop, tablet, phone)
- [ ] Deployed to Vercel
- [ ] Domain connected
- [ ] Submitted to Awwwards / CSSDA / Orpetron for recognition
