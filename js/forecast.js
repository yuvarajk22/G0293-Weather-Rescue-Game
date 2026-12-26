// Forecast model: every storm zone repeats on a fixed cycle.
// clear -> forecast (faint warning + countdown) -> active storm.
G.zonePhase = function (zone, time) {
  const cycle = ((time + zone.offset) % zone.period + zone.period) % zone.period;
  const forecastAt = zone.activeAt - zone.forecastDur;
  if (cycle >= zone.activeAt && cycle < zone.activeAt + zone.activeDur) {
    return { state: 'active', endsIn: zone.activeAt + zone.activeDur - cycle };
  }
  if (cycle >= forecastAt && cycle < zone.activeAt) {
    return { state: 'forecast', startsIn: zone.activeAt - cycle };
  }
  const untilForecast = cycle < forecastAt ? forecastAt - cycle
    : zone.period - cycle + forecastAt;
  return { state: 'clear', forecastIn: untilForecast, startsIn: untilForecast + zone.forecastDur };
};
G.tileZoneState = function (tx, ty) {
  const s = G.state;
  let result = 'clear';
  for (const zone of s.zones) {
    if (!zone.tiles.some(([zx, zy]) => zx === tx && zy === ty)) continue;
    const phase = G.zonePhase(zone, s.time).state;
    if (phase === 'active') return 'active';
    if (phase === 'forecast') result = 'forecast';
  }
  return result;
};
G.inActiveStorm = function (x, y) {
  const t = G.tileAt(x, y);
  return G.tileZoneState(t.tx, t.ty) === 'active';
};
G.nextStormIn = function () {
  const s = G.state;
  let best = null;
  for (const zone of s.zones) {
    const phase = G.zonePhase(zone, s.time);
    if (phase.state === 'active') return 0;
    if (best === null || phase.startsIn < best) best = phase.startsIn;
  }
  return best;
};
G.WINDS = [
  { name: 'East', arrow: '→', x: 1, y: 0 },
  { name: 'North', arrow: '↑', x: 0, y: -1 },
  { name: 'West', arrow: '←', x: -1, y: 0 },
  { name: 'South', arrow: '↓', x: 0, y: 1 },
];
G.windNow = function () {
  const s = G.state;
  if (!s.def.wind) return null;
  const idx = Math.floor(s.time / 4) % 4;
  return { current: G.WINDS[idx], next: G.WINDS[(idx + 1) % 4], changesIn: 4 - (s.time % 4) };
};
G.windVector = function () {
  const w = G.windNow();
  if (!w) return { x: 0, y: 0 };
  return { x: w.current.x * G.CFG.windSpeed, y: w.current.y * G.CFG.windSpeed };
};
G.updateForecast = function (dt) {
  const s = G.state;
  if (G.inActiveStorm(s.player.x, s.player.y)) {
    G.damageHull(G.CFG.stormDps * dt, 'The storm tore the boat apart.');
    s.message = 'Active storm! Hull taking damage - get out!';
    s.messageTime = 0.6;
  }
};
