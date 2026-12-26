G.updatePlayer = function (dt) {
  const s = G.state, p = s.player, a = G.axis();
  const len = Math.hypot(a.x, a.y) || 1;
  const slow = G.inActiveStorm(p.x, p.y) ? 0.45 : 1;
  const wind = G.windVector();
  const sheltered = s.base && Math.hypot(p.x - s.base.x, p.y - s.base.y) < 34;
  const vx = a.x / len * G.CFG.playerSpeed * slow + (sheltered ? 0 : wind.x);
  const vy = a.y / len * G.CFG.playerSpeed * slow + (sheltered ? 0 : wind.y);
  if (a.x) p.face = Math.sign(a.x);
  p.moving = !!(a.x || a.y);
  G.moveAxis(vx * dt, 0);
  G.moveAxis(0, vy * dt);
};
G.drawPlayer = function (ctx) {
  const s = G.state, p = s.player;
  if (s.invuln > 0 && Math.floor(s.time * 10) % 2 === 0) ctx.globalAlpha = 0.45;
  ctx.fillStyle = '#f4f6f8';
  ctx.beginPath();
  ctx.moveTo(p.x + p.face * 19, p.y);
  ctx.lineTo(p.x - p.face * 14, p.y - 11);
  ctx.lineTo(p.x - p.face * 14, p.y + 11);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e63946';
  ctx.fillRect(p.x - p.face * 14, p.y - 11, 5, 22);
  ctx.fillStyle = '#ffd166';
  ctx.fillRect(p.x - 6, p.y - 7, 12, 14);
  ctx.fillStyle = '#c1121f';
  ctx.fillRect(p.x - 1.5, p.y - 5, 3, 10);
  ctx.fillRect(p.x - 5, p.y - 1.5, 10, 3);
  ctx.globalAlpha = 1;
  const aboard = G.aboardCount();
  for (let i = 0; i < aboard; i++) {
    ctx.fillStyle = '#2ec4b6';
    ctx.beginPath(); ctx.arc(p.x - p.face * (8 + i * 9), p.y + 14, 4, 0, Math.PI * 2); ctx.fill();
  }
};
