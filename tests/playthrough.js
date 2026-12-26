// Headless playthrough: loads the real game scripts, then drives the
// boat with simulated keys along BFS paths that avoid rocks, forecast
// and active storm tiles, and moving storm fronts. It collects the
// supplies, rescues both people on each level, precision-docks on
// Level 2, and must win both. Run: node tests/playthrough.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m => m[1]);
const ctx = vm.createContext({});
vm.runInContext(files.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n') + '\nthis.G = G;', ctx);
const G = ctx.G, DT = 1 / 60;

function blocked(s, tx, ty, target) {
  if (G.isSolidTile(tx, ty)) return true;
  if (target && tx === target.tx && ty === target.ty) return false;
  if (G.tileZoneState(tx, ty) !== 'clear') return true;
  const c = G.tileCenter(tx, ty);
  for (const h of s.hazards) {
    const pos = G.hazardPos(h, s.time);
    if (Math.hypot(c.x - pos.x, c.y - pos.y) < 62) return true;
  }
  return false;
}

function bfsPath(s, target) {
  const start = G.tileAt(s.player.x, s.player.y);
  const key = (x, y) => x + ',' + y;
  const prev = new Map([[key(start.tx, start.ty), null]]);
  const queue = [start];
  while (queue.length) {
    const cur = queue.shift();
    if (cur.tx === target.tx && cur.ty === target.ty) {
      const tiles = [];
      let k = key(cur.tx, cur.ty);
      while (k) { const [x, y] = k.split(',').map(Number); tiles.unshift({ tx: x, ty: y }); k = prev.get(k); }
      return tiles;
    }
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = cur.tx + dx, ny = cur.ty + dy, k = key(nx, ny);
      if (prev.has(k) || blocked(s, nx, ny, target)) continue;
      prev.set(k, key(cur.tx, cur.ty));
      queue.push({ tx: nx, ty: ny });
    }
  }
  return null;
}

function stepToward(s, point) {
  const dx = point.x - s.player.x, dy = point.y - s.player.y;
  G.input.keys = {};
  if (Math.abs(dx) > 3) G.input.keys[dx > 0 ? 'KeyD' : 'KeyA'] = true;
  if (Math.abs(dy) > 3) G.input.keys[dy > 0 ? 'KeyS' : 'KeyW'] = true;
  G.update(DT);
}

function goTo(s, target, label) {
  for (let guard = 0; guard < 6000 && s.mode === 'playing'; guard++) {
    if (Math.hypot(s.player.x - target.x, s.player.y - target.y) < 6) break;
    const tiles = bfsPath(s, target);
    if (!tiles) {
      G.input.keys = {};
      for (let i = 0; i < 20 && s.mode === 'playing'; i++) G.update(DT);
      continue;
    }
    for (const tile of tiles.slice(1, 4)) {
      const c = G.tileCenter(tile.tx, tile.ty);
      for (let step = 0; step < 90 && s.mode === 'playing'; step++) {
        if (Math.hypot(c.x - s.player.x, c.y - s.player.y) < 5) break;
        stepToward(s, c);
      }
    }
    if (tiles.length <= 2) {
      for (let step = 0; step < 90 && s.mode === 'playing'; step++) {
        if (Math.hypot(target.x - s.player.x, target.y - s.player.y) < 5) break;
        stepToward(s, target);
      }
    }
  }
  G.input.keys = {};
  G.update(DT);
  if (s.mode === 'playing' &&
      Math.hypot(s.player.x - target.x, s.player.y - target.y) >= 34) {
    throw new Error('Could not reach ' + label);
  }
}

function play(levelIdx) {
  G.state = null;
  const s = G.startLevel(levelIdx);
  for (const supply of s.supplies) {
    goTo(s, supply, 'supply');
    if (!supply.taken) throw new Error('Supply not collected on level ' + (levelIdx + 1));
  }
  for (let guard = 0; guard < 4 && s.mode === 'playing'; guard++) {
    const waiting = s.people.filter(p => p.status === 'waiting');
    if (!waiting.length) break;
    waiting.sort((a, b) =>
      Math.hypot(a.x - s.player.x, a.y - s.player.y) -
      Math.hypot(b.x - s.player.x, b.y - s.player.y));
    goTo(s, waiting[0], 'person');
  }
  if (G.aboardCount() !== s.people.length) {
    throw new Error('Not everyone aboard on level ' + (levelIdx + 1));
  }
  goTo(s, s.base, 'base');
  G.input.keys = {};
  for (let i = 0; i < 180 && s.mode === 'playing'; i++) G.update(DT);
  console.log('Level ' + (levelIdx + 1) + ': ' + s.def.name + ' -> ' + s.mode +
    ' score=' + s.score +
    ' delivered=' + G.deliveredCount() + '/' + s.people.length +
    ' hull=' + s.hull.toFixed(1) +
    ' timeLeft=' + s.timeLeft.toFixed(1));
  if (s.mode !== 'won') {
    throw new Error('Level ' + (levelIdx + 1) + ' not won: ' + s.mode +
      (s.loseReason ? ' (' + s.loseReason + ')' : ''));
  }
}

play(0);
play(1);
console.log('All checks passed');
