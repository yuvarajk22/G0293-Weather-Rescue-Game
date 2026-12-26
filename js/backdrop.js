G.drawBackdrop = function (ctx) {
  ctx.fillStyle = '#123a52';
  ctx.fillRect(0, 0, G.W, G.H);
};
G.drawTiles = function (ctx) {
  const s = G.state;
  for (let ty = 0; ty < G.ROWS; ty++) for (let tx = 0; tx < G.COLS; tx++) {
    const x = tx * G.TILE, y = G.TOP + ty * G.TILE;
    ctx.fillStyle = (tx + ty) % 2 ? '#16405c' : '#143c56';
    ctx.fillRect(x, y, G.TILE, G.TILE);
    const zone = G.tileZoneState(tx, ty);
    if (zone === 'forecast') {
      ctx.fillStyle = 'rgba(255,183,3,0.28)';
      ctx.fillRect(x + 1, y + 1, G.TILE - 2, G.TILE - 2);
      ctx.strokeStyle = 'rgba(255,209,102,0.8)'; ctx.lineWidth = 1;
      ctx.strokeRect(x + 3, y + 3, G.TILE - 6, G.TILE - 6);
    } else if (zone === 'active') {
      ctx.fillStyle = 'rgba(72,52,110,0.78)';
      ctx.fillRect(x + 1, y + 1, G.TILE - 2, G.TILE - 2);
      ctx.strokeStyle = 'rgba(205,180,246,0.7)';
      ctx.beginPath();
      ctx.arc(x + 20, y + 20, 11, s.time * 4 + tx, s.time * 4 + tx + Math.PI * 1.3);
      ctx.stroke();
    }
    if (s.rocks.has(tx + ',' + ty)) {
      ctx.fillStyle = '#5a627a';
      ctx.beginPath();
      ctx.moveTo(x + 6, y + 34); ctx.lineTo(x + 12, y + 12);
      ctx.lineTo(x + 24, y + 6); ctx.lineTo(x + 34, y + 18);
      ctx.lineTo(x + 35, y + 34); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#78839e';
      ctx.beginPath();
      ctx.moveTo(x + 12, y + 12); ctx.lineTo(x + 24, y + 6); ctx.lineTo(x + 27, y + 18);
      ctx.lineTo(x + 16, y + 20); ctx.closePath(); ctx.fill();
    }
  }
  ctx.textAlign = 'center';
  for (const zone of s.zones) {
    const phase = G.zonePhase(zone, s.time);
    if (phase.state !== 'forecast') continue;
    const mid = zone.tiles[Math.floor(zone.tiles.length / 2)];
    const c = G.tileCenter(mid[0], mid[1]);
    ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 15px system-ui';
    ctx.fillText('⚠ ' + Math.ceil(phase.startsIn), c.x, c.y + 5);
  }
  ctx.textAlign = 'left';
};
G.drawPickups = function (ctx) {
  const s = G.state;
  for (const supply of s.supplies) {
    if (supply.taken) continue;
    ctx.fillStyle = '#b07d2b';
    ctx.fillRect(supply.x - 12, supply.y - 12, 24, 24);
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 2;
    ctx.strokeRect(supply.x - 12, supply.y - 12, 24, 24);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(s.def.requireSupplies ? '✚' : '🔧', supply.x, supply.y + 5);
  }
  for (const person of s.people) {
    if (person.status !== 'waiting') continue;
    const bob = Math.sin(s.time * 3 + person.tx) * 3;
    ctx.fillStyle = '#e76f51';
    ctx.beginPath(); ctx.arc(person.x, person.y + bob, 15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(person.x, person.y + bob, 15, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'center';
    ctx.fillText('🆘', person.x, person.y + bob + 5);
    if (person.patience !== null) {
      const total = s.def.patience[s.people.indexOf(person)];
      const frac = Math.max(0, person.patience / total);
      ctx.fillStyle = '#10131c'; ctx.fillRect(person.x - 18, person.y - 28, 36, 6);
      ctx.fillStyle = frac < 0.3 ? '#ff6b6b' : '#2ec4b6';
      ctx.fillRect(person.x - 18, person.y - 28, 36 * frac, 6);
      ctx.fillStyle = '#e8ecf8'; ctx.font = 'bold 11px system-ui';
      ctx.fillText(Math.ceil(person.patience) + 's', person.x, person.y - 32);
    }
  }
  ctx.textAlign = 'left';
};
