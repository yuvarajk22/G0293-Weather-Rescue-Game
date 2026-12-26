# Testing

- `node tests/playthrough.js` — loads the real game scripts in a VM, simulates keyboard input, pathfinds around rocks, forecast/active storm tiles and moving storm fronts, collects supplies, rescues both people on each level, precision-docks on Level 2, and must win both levels.
- `node tests/smoke.js` — verifies every file referenced by `index.html` exists and every script parses.
- Manual check: open `index.html`, press Enter, watch a faint yellow ⚠ forecast tile count down and turn into an active storm; sail into it and confirm the boat slows and the hull drops. On Level 2, stop inside the base ring with people aboard and confirm the docking ring fills before delivery.
