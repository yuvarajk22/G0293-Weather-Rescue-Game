# Weather Rescue (G0293)

A 2D simulation game built with HTML5 Canvas and plain JavaScript. No build step: open `index.html`.

## Goal
Use forecast data to plan rescue operations. Storm cells are shown on the forecast first — faint yellow ⚠ tiles with a countdown — then turn into active storms that slow your boat and damage its hull. Read the forecast, plan a safe route, rescue stranded people, and bring them back to base ⚓.

## Controls
| Action | Input |
|---|---|
| Sail | WASD / arrow keys |
| Pause / restart | P / R |
| Pick level | 1 / 2 |
| Start / continue | Enter or click |

## Levels
- **Level 1: Read the Forecast** — a clear two-step layout against static rocks. Step 1: collect both supply crates. Step 2: rescue two people and return them to base. Two forecast storm cells teach timing and route planning.
- **Level 2: Dual Rescue** — two simultaneous rescue targets, each with its own patience timer, moving storm fronts, a shifting forecast wind that pushes the boat, repair kits, and a precision dock: hold still inside the base ring to deliver.

## Scoring
Supply crate +100 · rescue pickup +150 · delivery +250 per person · time bonus +5 per second left. Hull starts at 100; active storms and storm-front hits damage it.

## Test
`node tests/playthrough.js` plays both levels headlessly to a win.
`node tests/smoke.js` checks every referenced file exists and parses.
