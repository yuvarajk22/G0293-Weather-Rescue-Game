G.updateTimer = function (dt) {
  const s = G.state;
  s.timeLeft -= dt;
  if (s.timeLeft <= 0) { s.timeLeft = 0; G.lose('Time ran out.'); return; }
  for (const person of s.people) {
    if (person.status !== 'waiting' || person.patience === null) continue;
    person.patience -= dt;
    if (person.patience <= 0) {
      person.patience = 0;
      G.lose('A stranded person ran out of time.');
      return;
    }
  }
};
G.formatTime = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
