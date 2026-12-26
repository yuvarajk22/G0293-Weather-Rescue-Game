G.drawScreens = function (ctx) {
  const s = G.state;
  if (s.mode === 'playing') return;
  ctx.fillStyle = 'rgba(8,18,28,0.82)';
  ctx.fillRect(0, G.TOP, G.W, G.H - G.TOP);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#e8ecf8'; ctx.font = 'bold 42px system-ui';
  const title = { menu: 'Weather Rescue', paused: 'Paused', won: 'Everyone Safe!', lost: 'Rescue Failed' }[s.mode];
  ctx.fillText(title, G.W / 2, 230);
  ctx.font = '18px system-ui'; ctx.fillStyle = '#c6dcee';
  const lines = s.mode === 'menu' ? G.tutorialLines()
    : s.mode === 'paused' ? ['Press P to resume, R to restart.']
    : s.mode === 'won' ? [
        s.levelIdx === 0 ? 'Level 1 cleared. Level 2: dual targets, moving storms, wind.'
          : 'Both levels cleared. You read every forecast.',
        'Score: ' + s.score + ' · Hull: ' + Math.ceil(s.hull),
        s.levelIdx === 0 ? 'Press Enter or click for Level 2.' : 'Press Enter or click to play again.']
    : [s.loseReason || 'Try again.', 'Score: ' + s.score, 'Press Enter or click to retry.'];
  lines.forEach((line, i) => ctx.fillText(line, G.W / 2, 280 + i * 30));
  ctx.textAlign = 'left';
};
