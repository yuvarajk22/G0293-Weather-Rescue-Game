G.suppliesLeft = () => G.state.supplies.filter(x => !x.taken).length;
G.aboardCount = () => G.state.people.filter(p => p.status === 'aboard').length;
G.deliveredCount = () => G.state.people.filter(p => p.status === 'delivered').length;
G.updateRescue = function () {
  const s = G.state, p = s.player;
  for (const supply of s.supplies) {
    if (supply.taken) continue;
    if (Math.hypot(p.x - supply.x, p.y - supply.y) < 28) {
      supply.taken = true;
      s.score += G.CFG.supplyScore;
      if (!s.def.requireSupplies) {
        s.hull = Math.min(100, s.hull + G.CFG.repairAmount);
        s.message = 'Repair kit! Hull +' + G.CFG.repairAmount;
      } else {
        s.message = G.suppliesLeft() === 0
          ? 'Supplies ready! Step 2: rescue both people.'
          : 'Supply crate loaded. One more to go.';
      }
      s.messageTime = 2.5;
      G.burst(supply.x, supply.y, '#ffd166');
      G.beep(660);
    }
  }
  for (const person of s.people) {
    if (person.status !== 'waiting') continue;
    if (Math.hypot(p.x - person.x, p.y - person.y) >= 30) continue;
    if (s.def.requireSupplies && G.suppliesLeft() > 0) {
      s.message = 'Collect both supply crates first!';
      s.messageTime = 1.5;
      continue;
    }
    if (G.aboardCount() >= G.CFG.capacity) {
      s.message = 'Boat full - deliver to base first!';
      s.messageTime = 1.5;
      continue;
    }
    person.status = 'aboard';
    s.score += G.CFG.pickupScore;
    s.message = 'Rescued! ' + G.aboardCount() + ' aboard - back to base ⚓';
    s.messageTime = 2.5;
    G.burst(person.x, person.y, '#2ec4b6');
    G.beep(880);
  }
};
