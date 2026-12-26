G.drawHud = function (ctx) {
  const s = G.state;
  ctx.fillStyle = '#0b1622'; ctx.fillRect(0, 0, G.W, G.TOP);
  ctx.fillStyle = '#e8ecf8'; ctx.font = 'bold 19px system-ui'; ctx.textAlign = 'left';
  ctx.fillText('Weather Rescue', 16, 28);
  ctx.font = '15px system-ui'; ctx.fillStyle = '#a8c6dd';
  ctx.fillText(s.def.name, 16, 54);
  ctx.fillStyle = '#e8ecf8'; ctx.font = 'bold 17px system-ui';
  ctx.fillText('Score ' + s.score, 300, 30);
  ctx.fillText('Time ' + G.formatTime(Math.max(0, s.timeLeft)), 435, 30);
  ctx.fillText('Hull ' + Math.ceil(s.hull), 545, 30);
  ctx.fillStyle = s.hull < 30 ? '#ff6b6b' : '#2ec4b6';
  ctx.fillRect(545, 40, Math.max(0, s.hull) * 1.2, 9);
  ctx.strokeStyle = '#2b5a7a'; ctx.strokeRect(545, 40, 120, 9);
  ctx.fillStyle = '#ffd166'; ctx.font = 'bold 15px system-ui';
  ctx.fillText(G.forecastText(), 690, 30);
  ctx.fillStyle = '#a8c6dd'; ctx.font = '15px system-ui';
  ctx.fillText(G.objective(), 300, 54);
  ctx.fillText('WASD sail · P pause · R restart · 1/2 level', 620, 68);
  if (s.messageTime > 0 && s.mode === 'playing') {
    ctx.fillStyle = 'rgba(11,22,34,0.88)';
    ctx.fillRect(180, G.H - 44, 600, 32);
    ctx.fillStyle = '#ffe9a8'; ctx.font = '16px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(s.message, G.W / 2, G.H - 22);
    ctx.textAlign = 'left';
  }
};
