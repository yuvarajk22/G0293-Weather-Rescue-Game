// Level 1 teaches the forecast in two clear steps:
// step 1 collect both supply crates, step 2 rescue two people and
// bring them back to base. Rocks are static; storm cells are shown
// on the forecast (faint, with a countdown) before they turn active.
G.levels[0] = {
  name: 'Level 1: Read the Forecast', time: 120,
  requireSupplies: true, precisionDock: false, wind: false,
  patience: [null, null],
  intro: 'Step 1: collect 2 supply crates. Yellow forecast tiles turn into storms!',
  map: G.buildMap([
    ...G.vReef(8, [6]),
    ...G.vReef(16, [4, 9]),
    ['B', 1, 11], ['S', 2, 11],
    ['+', 3, 2], ['+', 11, 10],
    ['P', 20, 2], ['P', 21, 10],
    ['#', 4, 6], ['#', 5, 6], ['#', 12, 3], ['#', 13, 3],
    ['#', 19, 6], ['#', 20, 6], ['#', 5, 9],
  ]),
  zones: [
    { tiles: G.zoneTiles(12, 5, 8), period: 26, activeAt: 10, activeDur: 6, forecastDur: 5, offset: 0 },
    { tiles: G.zoneTiles(18, 5, 8), period: 26, activeAt: 10, activeDur: 6, forecastDur: 5, offset: 13 },
  ],
  hazards: [],
};
