G.lose = function (reason) {
  const s = G.state;
  if (s.mode !== 'playing') return;
  s.mode = 'lost';
  s.loseReason = reason;
  G.beep(220);
};
G.objective = function () {
  const s = G.state;
  if (s.def.requireSupplies && G.suppliesLeft() > 0) {
    return 'Step 1: supplies ' + (s.supplies.length - G.suppliesLeft()) + '/' + s.supplies.length;
  }
  return 'Rescued ' + G.deliveredCount() + '/' + s.people.length +
    ' delivered · ' + G.aboardCount() + ' aboard';
};
G.forecastText = function () {
  const next = G.nextStormIn();
  let text = next === 0 ? '🌩 STORM ACTIVE'
    : 'Forecast: storm in ' + Math.ceil(next) + 's';
  const w = G.windNow();
  if (w) text += ' · Wind ' + w.current.arrow + ' ' + w.current.name +
    ' (next ' + w.next.arrow + ' in ' + Math.ceil(w.changesIn) + 's)';
  return text;
};
