// Level 2: two rescue targets at once, each with its own patience
// timer, moving storm fronts, a shifting forecast wind, and a
// precision dock at base (hold still inside the ring to deliver).
G.levels[1] = {
  name: 'Level 2: Dual Rescue', time: 115,
  requireSupplies: false, precisionDock: true, wind: true,
  patience: [80, 100],
  intro: 'Two people, two timers! Watch the wind forecast and dock gently.',
  map: G.buildMap([
    ...G.vReef(7, [3, 9]),
    ...G.vReef(17, [6]),
    ['B', 1, 6], ['S', 2, 6],
    ['+', 5, 2], ['+', 14, 10],
    ['P', 21, 2], ['P', 21, 11],
    ['#', 4, 9], ['#', 11, 6], ['#', 12, 6], ['#', 20, 6],
    ['#', 10, 2], ['#', 13, 9], ['#', 4, 4],
  ]),
  zones: [
    { tiles: G.zoneTiles(9, 4, 8), period: 24, activeAt: 9, activeDur: 6, forecastDur: 5, offset: 0 },
    { tiles: G.zoneTiles(14, 2, 5), period: 24, activeAt: 9, activeDur: 6, forecastDur: 5, offset: 8 },
    { tiles: G.zoneTiles(19, 7, 10), period: 24, activeAt: 9, activeDur: 6, forecastDur: 5, offset: 16 },
  ],
  hazards: [
    { ax: 10, ay: 2, bx: 10, by: 10, period: 9, phase: 0, r: 24 },
    { ax: 15, ay: 10, bx: 15, by: 2, period: 11, phase: 4, r: 24 },
  ],
};
