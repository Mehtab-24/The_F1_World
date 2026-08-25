# Garage, Road & World — Code Spec (no 3D generation needed)

Hand this whole file to Antigravity as-is: "build this using Three.js/React Three Fiber, matching the existing project structure and the navy/gold/off-white palette from design.md." Everything below is primitive geometry (boxes, planes, cylinders) — no external model files required except the Meshy car, which stays as its own `.glb` import.

## Why this approach

Text-to-3D generators (Meshy, Luma) are built for one hero object viewed from outside — a car, a character. They are not reliable for structured architecture or empty rooms, and will fuse in extra objects you didn't ask for. Buildings, roads, and environments are all rectilinear/flat shapes, which is exactly what's fast and reliable to write as code instead. This is not a workaround — it's the correct tool for this specific job.

## 1. The world (scene-level setup)

```
- Scene background: near-black (#0A0B10), matching the site's base color
- Fog: same color as background, near=10, far=45 — this is what gives depth and hides the "edge" of the world instead of a hard cutoff
- Ground plane: large flat plane (60m x 60m), dark neutral material, positioned under everything, extending well past the visible road
- Ambient light: soft, warm-tinted, low intensity (~0.4) — fills in shadows so nothing is pure black
- Directional light (sun-equivalent): positioned high and to one side, moderate intensity (~0.6), casts soft shadows
```

That's the entire "world" — background, fog, one big flat ground plane, two lights. Nothing to download.

## 2. The road / pit lane (approach)

```
- Plane, 6m wide x 30m long, dark asphalt-gray material
- Positioned leading from the starting point (where the hero/chase-cam sequence begins) up to the garage door gap
- Thin gold (#E0A33C) centerline stripe: a second, narrower plane (0.15m wide x 30m long) layered slightly above the road surface, centered
```

## 3. Garage exterior (approach view, seen during Phase A drive-in)

```
- Ground floor: box, 8m wide x 10m deep x 4m tall, navy (#131A2B)
- Mezzanine: box, 8m wide x 10m deep x 3m tall, stacked on top of the ground floor, off-white semi-transparent material (#F4F2EC, opacity ~0.6) to read as glazed windows
- Roofline accent: thin box strip (8m x 0.3m x 0.3m) along the top front edge of the ground floor, gold (#E0A33C)
- Door opening: build the front face as TWO separate wall box segments (left segment + right segment) with a 4m gap between them for the car to enter — do not try to cut a hole in one solid wall, two separate boxes is simpler and more reliable
```

## 4. Garage interior (five planes, matches the existing prototype's garage-shell pattern)

```
- Floor: 8m x 10m plane, dark neutral material, with a thin gold stripe texture echoing the floor markings from the reference image (in-palette, not the original navy/red)
- Front wall (Work): 8m x 4m plane, positioned facing the entrance so it's the first thing seen on turning in — holds the telemetry-style stat panel (450ms→300ms, +30% load speed)
- Left wall (Projects): 10m x 4m plane — holds the project-representation panel
- Right wall (Contact/Info): 10m x 4m plane — holds the contact panel
- Ceiling: 8m x 10m plane, with a suspended light fixture (a thin cylinder "arm" + a flat emissive disc, gold-white glow) centered above where the car parks
```

## 5. Camera behavior reminder

Per `design.md`: the camera does NOT travel between these three walls as separate stops. It rotates in place around one fixed point once the car is parked, turning to face front wall → left wall → right wall as the visitor scrolls, then pulls back out. The geometry above just needs to exist in the right positions — the rotation logic lives in the GSAP/ScrollTrigger camera code, already speced in `design.md`.

## What still needs actual 3D generation

Just the car — and that one already worked well in Meshy. Nothing else in this scene needs a generated model.
