// Moving storm fronts (Level 2). Each front patrols a straight line
// back and forth on a fixed period - dynamic, but predictable.
G.hazardPos = function (h, time) {
  const a = G.tileCenter(h.ax, h.ay), b = G.tileCenter(h.bx, h.by);
  const cycle = (((time + h.phase) % h.period) + h.period) % h.period / h.period;
  const t = cycle < 0.5 ? cycle * 2 : 2 - cycle * 2;
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
};
G.updateHazards = function (dt) {
  const s = G.state;
  if (s.invuln > 0) s.invuln -= dt;
  for (const h of s.hazards) {
    const pos = G.hazardPos(h, s.time);
    h.x = pos.x; h.y = pos.y;
    if (s.invuln <= 0 &&
        Math.hypot(s.player.x - pos.x, s.player.y - pos.y) < h.r + s.player.r - 6) {
      s.invuln = 1.5;
      G.damageHull(G.CFG.hazardDamage, 'A storm front sank the boat.');
      s.message = 'Storm front hit! Hull -' + G.CFG.hazardDamage;
      s.messageTime = 2;
      G.burst(s.player.x, s.player.y, '#cdb4f6');
      G.beep(180);
    }
  }
};
G.damageHull = function (amount, reason) {
  const s = G.state;
  if (s.mode !== 'playing') return;
  s.hull -= amount;
  if (s.hull <= 0) { s.hull = 0; G.lose(reason); }
};
G.drawHazards = function (ctx) {
  const s = G.state;
  for (const h of s.hazards) {
    const pos = G.hazardPos(h, s.time);
    ctx.fillStyle = 'rgba(72,52,110,0.85)';
    ctx.beginPath(); ctx.arc(pos.x, pos.y, h.r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#cdb4f6'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, h.r * 0.62, s.time * 3, s.time * 3 + Math.PI * 1.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, h.r * 0.34, -s.time * 4, -s.time * 4 + Math.PI * 1.4);
    ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = '15px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('🌩', pos.x, pos.y + 5);
  }
  ctx.textAlign = 'left';
};
