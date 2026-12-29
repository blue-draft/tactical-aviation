# Tactical Aviation

An interactive atlas of tactical aircraft drawn at one scale, from the Spitfire and P-51 to the F-35 and Su-57.

**[Open the atlas](https://blue-draft.github.io/tactical-aviation/)**

The atlas has 50 aircraft: fighters, multirole fighters, attack aircraft and tactical bombers. Each one has three drawn views with dimensions, a 3D model, its history, characteristics, variants, photos and sources. Two to four aircraft can be compared side by side or overlaid.

## Tech stack

- **Vite, React, TypeScript**: static site, no backend
- **SVG**: 2D drawings in metres, checked against the data by tests
- **Three.js**: 3D models, loaded only when opened
- **Zod, Vitest**: validation of the aircraft data and tests

## Getting started

Requires Node.js and npm (developed on Node.js 22).

```sh
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm test` | Run the tests |
| `npm run build` | Type-check and build the site |

## Data and drawings

Every record lists its sources, and values no source confirms are marked as approximate. The drawings and models are simplified interpretations of publicly available facts, not manufacturer drawings. The F-16A and Su-27 drawings are adapted from freely licensed ones. Photos come from Wikimedia Commons; the author and license are shown with each photo.

## Scope

The project covers history, external shape and widely published characteristics only. It contains no vulnerabilities, tactics or operating instructions.

## Sister project

[Caliber Atlas](https://blue-draft.github.io/caliber-atlas/): bullets and cartridges at one scale.
