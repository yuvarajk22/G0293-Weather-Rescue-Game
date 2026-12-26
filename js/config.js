const G = {
  W: 960, H: 600, TOP: 80, TILE: 40, COLS: 24, ROWS: 13,
  levels: [], state: null,
  input: { keys: {}, pressed: {}, mouse: null },
};
G.CFG = {
  playerSpeed: 205, playerR: 14, capacity: 2,
  supplyScore: 100, pickupScore: 150, deliverScore: 250,
  stormDps: 13, hazardDamage: 20, repairAmount: 30,
  windSpeed: 32, dockHold: 0.7,
};
G.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
G.tileCenter = (tx, ty) => ({ x: tx * G.TILE + G.TILE / 2, y: G.TOP + ty * G.TILE + G.TILE / 2 });
G.tileAt = (x, y) => ({ tx: Math.floor(x / G.TILE), ty: Math.floor((y - G.TOP) / G.TILE) });
G.buildMap = function (marks) {
  const grid = Array.from({ length: G.ROWS }, (_, ty) =>
    Array.from({ length: G.COLS }, (_, tx) =>
      (tx === 0 || ty === 0 || tx === G.COLS - 1 || ty === G.ROWS - 1) ? '#' : '.'));
  for (const [ch, tx, ty] of marks) grid[ty][tx] = ch;
  return grid.map(r => r.join(''));
};
G.vReef = function (tx, gapRows) {
  const marks = [];
  for (let ty = 1; ty < G.ROWS - 1; ty++) if (!gapRows.includes(ty)) marks.push(['#', tx, ty]);
  return marks;
};
G.zoneTiles = function (tx, tyFrom, tyTo) {
  const tiles = [];
  for (let ty = tyFrom; ty <= tyTo; ty++) tiles.push([tx, ty]);
  return tiles;
};
