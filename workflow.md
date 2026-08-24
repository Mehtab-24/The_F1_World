# Workflow & Tool Usage Guide — Mehtab Sandhu Portfolio

## 1. How the pieces fit together

Antigravity, connected to your local project folder in VS Code, is the **single source of truth**. Everything else — Figma Make, Framer, Meshy/Luma, this planning conversation — produces content or code that eventually lands *inside* that folder. Nothing lives only in a separate tool's cloud account; if it matters, it gets pulled into the repo.

General rule of thumb: **use the AI design tools (Figma Make, Framer) to generate a first draft fast, then bring the result into Antigravity to integrate, clean up, and make production-correct.** Don't treat any of them as the final home for code.

## 2. Recommended folder structure

Create this structure locally, then open the root folder in VS Code and connect it to Antigravity.

```
mehtab-portfolio/
├── build.md
├── requirements.md
├── design.md
├── workflow.md
│
├── content/                  ← Phase 0 output lives here first
│   ├── bio.md
│   ├── projects/
│   │   ├── code-bhasha.md
│   │   ├── ai-stack-auditor.md
│   │   └── future-forge.md
│   ├── work-experience.md
│   ├── contact.md
│   └── quiz-questions.md
│
├── design-assets/            ← Phase 1 output
│   ├── livery/
│   ├── garages/
│   ├── track/
│   └── figma-framer-exports/
│
├── design-assets-source/     ← Phase 2 raw output: .blend files, WIP exports (backup only, not served)
│   ├── car/
│   ├── garages/
│   └── track/
│
├── src/                      ← Phase 3-5 output, built in Antigravity
│   ├── home/
│   ├── projects/
│   ├── work/
│   ├── contact/
│   ├── play/
│   └── shared/
│
└── public/                   ← final compressed assets, served as-is at runtime
    └── models/
        ├── car/              ← e.g. public/models/car/car.glb, loaded in code as "/models/car/car.glb"
        ├── garages/
        └── track/
```

**Important distinction:** `design-assets-source/` is your working/backup copy (uncompressed Blender files, iterations) — Git-tracked but never loaded by the live site. `public/models/` holds only the final, compressed, production-ready `.glb` files your code actually fetches at runtime. Keep both — don't skip the source folder just because the compressed version exists in `public/`.

Every phase in `build.md` has a clear folder to write into. When a phase checklist is complete, that folder should be fully populated — this doubles as your backup, since it's all in one Git-trackable place.

**First step:** initialize this as a Git repo and push it to a private GitHub repo. That's your real backup, not just the local folder — Antigravity can work directly against a GitHub-connected repo.

## 3. When to use each tool

### Figma Make
**Use it for:** generating a working first version of any page or component that needs real interactivity or logic — not just a static layout. Best fit: the Projects page, the Work page, the Contact page, and UI screens inside Play (the quiz interface, the results card).

**Use it when:** you're starting a new page from a written description and want a functional draft fast, before hand-refining anything. Its output is real, working code — that's the point of using it first.

**Don't use it for:** the Home cinematic or the 3D car/track/customizer in Play. It generates standard web UI, not custom WebGL scenes — it can't build the camera choreography or 3D interactions this project depends on.

**Workflow:** prompt it with the real content from `content/`, export the result into `design-assets/figma-framer-exports/`, then bring the code into `src/` via Antigravity for integration and cleanup.

### Framer
**Use it for:** the final polish pass on the same standalone pages (Projects, Work, Contact) — especially motion details, page transitions, and the persistent nav bar that needs to feel smooth across the whole site. Framer's strength is published, high-polish motion on standard layouts.

**Use it when:** a page's structure is basically settled (from Figma Make or your own draft) and what it needs now is animation polish, not new logic.

**Don't use it for:** anything requiring custom game logic (the quiz's branching, the leaderboard, the 3D customizer) — Framer isn't built for that kind of interactivity.

**Credit budget note:** you have 1,000 Framer credits/month vs 3,000 Figma Make credits/month — spend Framer credits deliberately on the pages/components where motion polish matters most, not on early rough drafts.

### Antigravity
**Use it for:** everything that isn't covered above — which is most of the actual engineering. Specifically:
- All Three.js/GSAP/camera choreography work (the entire Home cinematic)
- All 3D interaction code in Play (customizer, race controls, strategy decision logic)
- Integrating whatever Figma Make/Framer produced into the real, unified codebase
- Wiring the Supabase leaderboard
- Performance optimization and debugging — its browser subagent can actually scroll/click through the live site and catch stutter or broken interactions you might miss by eye
- Final cross-browser/cross-device fixes

**Use it when:** in doubt. Antigravity is your home base — if something doesn't clearly belong to Figma Make or Framer's strengths above, it belongs here.

### Other AI (Meshy/Luma, Blender, any general-purpose AI assistant)
**Meshy or Luma AI** — Phase 2 only: generating first-pass 3D concepts for the car and garages from text/image prompts. Output goes to `models/`, then gets cleaned up in Blender before it ever reaches Antigravity.

**Blender** — not AI, but sits in the same pipeline step as Meshy/Luma: rigging, geometry cleanup, compression, export. Free and open-source, always used after generation, before integration.

**A general AI writing assistant** (this conversation, ChatGPT, etc.) — Phase 0 only: drafting bio, case study, and quiz copy into the `content/` folder as plain markdown. This content then feeds every other tool downstream — Figma Make prompts, Framer content blocks, and Antigravity's copy for the Home cinematic.

## 4. Quick-reference flow per phase

| Phase | Primary tool(s) | Output folder |
|---|---|---|
| 0 — Content | General AI assistant, you | `content/` |
| 1 — Identity & Design | You, Figma/Framer for early visual exploration | `design-assets/` |
| 2 — 3D Assets | Meshy/Luma, Blender | `design-assets-source/` (raw), then compressed into `public/models/` |
| 3 — Home Cinematic | Antigravity | `src/home/` |
| 4 — Standalone Pages | Figma Make → Framer → Antigravity | `src/projects/`, `src/work/`, `src/contact/` |
| 5 — Play Area | Figma Make (UI) + Antigravity (3D/logic) | `src/play/` |
| 6 — Performance Pass | Antigravity | across `src/` |
| 7 — Launch | Antigravity, Vercel | — |
