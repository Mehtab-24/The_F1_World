# Requirements — Mehtab Sandhu Portfolio ("Pit Stop")

## 1. Purpose

Define exactly what the site must do, contain, and perform like, so every build phase in `build.md` has a clear, checkable target. This document is the source of truth if any future decision is ambiguous.

## 2. Site structure (functional requirements)

The site has 5 destinations:

1. **Home (`/`)** — the pit-stop cinematic: hero identity, then a scroll-driven 3D sequence visiting 3 pit stops (Projects, Work, Contact), ending at a footer with a large visual and contact menu.
2. **Projects (`/projects`)** — standalone deep-dive page with full case studies for Code-Bhasha, AI Stack Auditor, and Future.Forge.
3. **Work (`/work`)** — standalone deep-dive page covering the AnnexCode internship and freelance experience, with real metrics.
4. **Contact (`/contact`)** — standalone page with contact details, links, and a simple contact method (email link at minimum; a form is optional, not required).
5. **Play (`/play`)** — the "Build Your Car" mini-game: Quiz → Customize → Race (with a mid-lap strategy decision) → Results/Leaderboard.

**Navigation requirement:** a persistent, unobtrusive nav must be visible on every page, including throughout the Home cinematic, so a visitor can jump directly to any destination at any time. The cinematic must never trap the visitor in a forced sequence with no way out.

## 3. Content requirements

The following real content must exist before Phase 3 of the build begins (see `build.md` Phase 0):

- Bio / identity copy (name, title, one-line positioning)
- 3 project case studies (problem → build → result), sourced from Code-Bhasha, AI Stack Auditor, Future.Forge
- Work/experience copy with real metrics: API latency (450ms → 300ms), mobile load speed improvement (30%)
- Contact information under **one consistent identity** — the resume and LinkedIn profile currently disagree between "Mehtab Sandhu" and "Mehtab Singh" and list two different emails; this must be resolved to a single name/email/handle before the domain and profiles are finalized.
- 5–10 quiz questions for the Play area, each with a defined mapping to a livery/car trait

## 4. Design requirements

Full detail lives in `design.md`. At minimum, the site must have:

- An original car model and livery (no real team names, logos, or liveries)
- An original track/circuit shape (may be loosely inspired by a real Grand Prix layout, but must not use that circuit's name or branding)
- 3 distinct garage interiors, visually differentiated by pit stop
- A consistent color system carried across Home, standalone pages, and Play
- A custom cursor (tire-styled) on Home and Play at minimum
- A loading screen with a burnout animation gating first load of any 3D page

## 5. Performance requirements (non-negotiable — this is the stated top priority)

- **Target 60fps** on Home and Play during all camera motion and interaction, tested on a mid-range laptop, not just high-end hardware
- **No visible asset pop-in** — all models, textures, and fonts for a page must be preloaded before that page's experience begins
- **devicePixelRatio capped at 2**, even on high-DPI displays
- **Code-split by route** — Projects, Work, and Contact must not load the Three.js/GSAP bundle at all
- **Compressed assets only** — all 3D models exported with Draco/glTF compression; no uncompressed textures
- **A real mobile/low-power fallback** must exist for Home and Play — not a blank page or a disabled feature, but a deliberately designed lighter experience
- **No stutter during scroll-scrubbed camera animation** — this is the single most visible failure mode and must be explicitly tested, not assumed

## 6. Technical requirements

- Hosting on Vercel (free tier)
- Leaderboard data persisted via Supabase (free tier)
- All animation/camera work built on Three.js + GSAP (ScrollTrigger, MotionPathPlugin) — no paid animation libraries
- All 3D asset generation and page-building tools used must remain within existing free tiers or education-plan credit allowances (Figma Make, Framer, Meshy/Luma, Antigravity) — see `build.md` for the full tool list
- Site must function correctly in Chrome, Safari, and Firefox on both desktop and mobile

## 7. Explicit non-goals

To keep scope realistic within the extended timeline:

- No real F1 team branding, logos, or liveries anywhere in the project
- No paid subscriptions for any tool in the stack
- No forced narration, auto-playing voiceover, or text that pushes itself at the visitor — all storytelling is spatial/visual
- No login system or user accounts — the Play area leaderboard uses a name/handle only, no authentication
- The Home cinematic is not the only way to reach content — standalone pages are mandatory, not optional

## 8. Definition of done

The project is launch-ready when every checklist item in every phase of `build.md` is complete, the site passes the performance requirements in Section 5 on a real mid-range device (not just the developer's machine), and both mobile and desktop experiences have been manually tested end to end.
