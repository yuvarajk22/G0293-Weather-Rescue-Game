G.updateBase = function (dt) {
  const s = G.state, p = s.player;
  if (!s.base || G.aboardCount() === 0) { s.dockTime = 0; return; }
  const dist = Math.hypot(p.x - s.base.x, p.y - s.base.y);
  if (s.def.precisionDock) {
    if (dist < 30 && !p.moving) {
      s.dockTime += dt;
      s.message = 'Docking… hold still ' + Math.ceil((G.CFG.dockHold - s.dockTime) * 10) / 10 + 's';
      s.messageTime = 0.4;
      if (s.dockTime < G.CFG.dockHold) return;
    } else {
      if (dist < 46) { s.message = 'Precision dock: stop inside the ring!'; s.messageTime = 0.4; }
      s.dockTime = 0;
      return;
    }
  } else if (dist >= 34) {
    return;
  }
  const delivered = G.aboardCount();
  for (const person of s.people) {
    if (person.status === 'aboard') person.status = 'delivered';
  }
  s.dockTime = 0;
  s.score += delivered * G.CFG.deliverScore;
  s.message = delivered + ' delivered safely! +' + delivered * G.CFG.deliverScore;
  s.messageTime = 2.5;
  G.burst(s.base.x, s.base.y, '#7bf1a8');
  G.beep(990);
  if (G.deliveredCount() === s.people.length) {
    s.score += Math.round(s.timeLeft) * 5;
    s.mode = 'won';
    G.beep(1180);
  }
};
G.drawBase = function (ctx) {
  const s = G.state, b = s.base;
  if (!b) return;
  ctx.fillStyle = '#8a6d3b';
  ctx.fillRect(b.x - 20, b.y - 20, 40, 40);
  ctx.fillStyle = '#c9a86a';
  ctx.fillRect(b.x - 20, b.y - 20, 40, 6);
  ctx.strokeStyle = '#7bf1a8'; ctx.lineWidth = 2;
  ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.arc(b.x, b.y, 30, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  if (s.dockTime > 0) {
    ctx.strokeStyle = '#2ec4b6'; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(b.x, b.y, 30, -Math.PI / 2,
      -Math.PI / 2 + Math.PI * 2 * Math.min(1, s.dockTime / G.CFG.dockHold));
    ctx.stroke();
  }
  ctx.fillStyle = '#10131c'; ctx.font = 'bold 17px system-ui'; ctx.textAlign = 'center';
  ctx.fillText('⚓', b.x, b.y + 6);
  ctx.fillStyle = '#e8ecf8'; ctx.font = 'bold 11px system-ui';
  ctx.fillText('BASE', b.x, b.y - 26);
  ctx.textAlign = 'left';
};
