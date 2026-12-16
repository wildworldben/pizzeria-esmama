/* ---------- mini-jeu : l’affichage, les commandes et le déroulement d’une partie (les règles sont dans jeu-regles.js) ---------- */
function checkGame(t) {
 const gm = LF.game(t);
 if (!gm) return;
 const id = gm.g.i;
 if (G && G.id === id) {
  if (gm.g.stop <= t && (G.phase === 'prep' || G.phase === 'play')) stopGame();
  return;
 }
 if (G || store.get('joue', {})[id] != null) return;
 // on rejoint la partie jusqu’à 20 s après la fin officielle ; après, trop tard
 if (gm.g.stop <= t || t > gm.end + 20) return;
 startGame(gm, t);
}
function played(score) { const pl = store.get('joue', {}); pl[G.id] = score; const ks = Object.keys(pl); if (ks.length > 30) delete pl[ks[0]]; store.set('joue', pl); }
function startGame(gm, t) {
 const rnd = mulberry(hash('jeu:' + gm.g.i)), cibles = [];
 // les mêmes maisons, dans le même ordre, pour toute la classe
 let px = 4, py = 10;
 for (let k = 0; k < 99; k++) { let c; do c = PORTES[Math.floor(rnd() * PORTES.length)]; while (Math.abs(c[0] - px) + Math.abs(c[1] - py) < 5); cibles.push(c); [px, py] = c; }
 const prepEnd = Math.min(gm.g.t0 + JEU.prep, gm.end);
 G = {id: gm.g.i, cibles, k: 0, score: 0, x: 4, y: 10, d: null, w: null, prog: 0, face: 'u', stun: 0, safe: 0, tram: -3, tdir: 1, fx: [], phase: 'prep', sent: false, o: '',
  // départ au même moment pour tout le monde ; arrivé en retard : 3 s de compte à rebours rien que pour toi
  start: performance.now() + (t < prepEnd ? (prepEnd - t) * 1000 : 3000), back: document.activeElement, lock: document.body.classList.contains('lock')};
 $('#gmS').textContent = '0';
 $('#gmTm').textContent = mmss(JEU.d);
 $('#gm').hidden = false;
 document.body.classList.add('lock');
 sizeGame();
 $('#gm .gmb').focus();
 G.raf = requestAnimationFrame(loop);
}
function closeGame() {
 if (!G) return;
 cancelAnimationFrame(G.raf);
 $('#gm').hidden = true;
 if (!G.lock) document.body.classList.remove('lock');
 const b = G.back;
 G = null;
 if (b && b.isConnected) b.focus({preventScroll: true});
}
function stopGame() {
 played(-1);
 G.phase = 'stop';
 over('<h3>Mini-jeu arrêté</h3><p>Esma a arrêté la partie.</p><button type="button" class="btn" data-gm="close">Fermer</button>');
}
function over(h) { if (G.o !== h) { G.o = h; $('#gmO').innerHTML = h; } }
function sizeGame() {
 if (!G) return;
 const ts = Math.max(18, Math.floor(Math.min((Math.min(innerWidth, 620) - 40) / PW, (innerHeight - 270) / PH))), dpr = Math.min(2, devicePixelRatio || 1), cv = $('#gmC');
 G.ts = ts;
 G.dpr = dpr;
 cv.width = PW * ts * dpr;
 cv.height = PH * ts * dpr;
 cv.style.width = PW * ts + 'px';
 cv.style.height = PH * ts + 'px';
 G.bg = drawPlan(ts, dpr);
}
addEventListener('resize', sizeGame);
const rrect = (g, x, y, w, h, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); };
function drawPlan(ts, dpr) {
 const c = document.createElement('canvas'), g = c.getContext('2d'), COL = ['#F3B05A', '#E8896B', '#F6D57A', '#A9D18E', '#EDA9B5', '#9CC9E8'];
 c.width = PW * ts * dpr;
 c.height = PH * ts * dpr;
 g.scale(dpr, dpr);
 g.fillStyle = '#ECE4D3';
 g.fillRect(0, 0, PW * ts, PH * ts);
 g.lineWidth = 2;
 g.strokeStyle = K;
 for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) {
  const k = cell(x, y), X = x * ts, Y = y * ts;
  if (k === '#') {
   g.fillStyle = COL[hash(x + ':' + y) % COL.length];
   rrect(g, X + 3, Y + 3, ts - 6, ts - 6, ts * .16);
   g.fill();
   g.stroke();
   g.fillStyle = 'rgba(255,255,255,.8)';
   for (const [a, b] of [[.33, .34], [.67, .34], [.33, .66], [.67, .66]]) g.fillRect(X + a * ts - ts * .07, Y + b * ts - ts * .07, ts * .14, ts * .14);
  } else if (k === '~' || k === '=') {
   g.fillStyle = '#7CC3E6';
   g.fillRect(X, Y, ts, ts);
   g.strokeStyle = 'rgba(255,255,255,.75)';
   g.beginPath();
   for (const yy of [.3, .7]) { g.moveTo(X + ts * .1, Y + ts * yy); g.quadraticCurveTo(X + ts * .3, Y + ts * (yy - .1), X + ts * .5, Y + ts * yy); g.quadraticCurveTo(X + ts * .7, Y + ts * (yy + .1), X + ts * .9, Y + ts * yy); }
   g.stroke();
   g.strokeStyle = K;
   if (k === '=') {
    g.fillStyle = '#D8C7A6';
    g.fillRect(X + ts * .1, Y, ts * .8, ts);
    g.strokeStyle = '#8A5A2B';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(X + ts * .1, Y); g.lineTo(X + ts * .1, Y + ts);
    g.moveTo(X + ts * .9, Y); g.lineTo(X + ts * .9, Y + ts);
    g.stroke();
    g.lineWidth = 2;
    g.strokeStyle = K;
   }
  } else if (k === 'P') {
   for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#fff' : '#D7311F'; g.fillRect(X + i * ts / 5, Y + ts * .62, ts / 5, ts * .3); }
   g.strokeRect(X + 1, Y + ts * .62, ts - 2, ts * .3);
  }
 }
 // la cathédrale : un seul grand bâtiment en grès rose, avec sa flèche et sa rosace
 const X0 = 3 * ts, Y0 = 7 * ts;
 g.fillStyle = '#E5A190';
 rrect(g, X0 + 4, Y0 + ts * .95, 3 * ts - 8, 2 * ts - 6, 6);
 g.fill();
 g.stroke();
 g.beginPath();
 g.moveTo(X0 + ts * 1.95, Y0 + 4);
 g.lineTo(X0 + ts * 2.45, Y0 + ts * .95);
 g.lineTo(X0 + ts * 1.45, Y0 + ts * .95);
 g.closePath();
 g.fill();
 g.stroke();
 g.fillStyle = '#FFF4DA';
 g.beginPath();
 g.arc(X0 + ts * 1.5, Y0 + ts * 1.8, ts * .34, 0, 7);
 g.fill();
 g.stroke();
 for (const dx of [.55, 2.45]) { g.fillStyle = '#C97F70'; rrect(g, X0 + ts * dx - ts * .14, Y0 + ts * 1.5, ts * .28, ts * .9, ts * .14); g.fill(); g.stroke(); }
 return c;
}
function drawGame(ms) {
 const cv = $('#gmC'), g = cv.getContext('2d'), ts = G.ts;
 g.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
 g.drawImage(G.bg, 0, 0, PW * ts, PH * ts);
 g.lineWidth = 2;
 g.strokeStyle = K;
 // la maison à livrer : un anneau qui pulse et une épingle
 if (G.phase === 'play' || G.phase === 'prep') {
  const [cx, cy] = G.cibles[G.k], pu = (Math.sin(ms / 170) + 1) / 2, X = (cx + .5) * ts, Y = (cy + .5) * ts;
  g.beginPath();
  g.arc(X, Y, ts * (.28 + .12 * pu), 0, 7);
  g.fillStyle = 'rgba(215,49,31,.25)';
  g.fill();
  g.lineWidth = 3;
  g.strokeStyle = '#D7311F';
  g.stroke();
  g.lineWidth = 2;
  g.strokeStyle = K;
  const py = Y - ts * .5 - pu * 4;
  g.beginPath();
  g.moveTo(X, py + ts * .32);
  g.arc(X, py, ts * .22, Math.PI * .75, Math.PI * .25);
  g.closePath();
  g.fillStyle = '#D7311F';
  g.fill();
  g.stroke();
  g.beginPath();
  g.arc(X, py, ts * .1, 0, 7);
  g.fillStyle = '#FFD23F';
  g.fill();
 }
 // le tram
 const tx = G.tram * ts, ty = (TRAM + .18) * ts;
 rrect(g, tx, ty, 2 * ts, .64 * ts, ts * .2);
 g.fillStyle = '#2E9E5B';
 g.fill();
 g.stroke();
 g.fillStyle = '#fff';
 for (let i = 0; i < 4; i++) g.fillRect(tx + ts * (.2 + i * .42), ty + ts * .16, ts * .26, ts * .3);
 // le scooter de Benjamin, avec sa boîte à pizza
 const [sx, sy] = ouEst();
 g.save();
 g.translate(sx * ts, sy * ts);
 g.rotate(ANG[G.face]);
 if (G.stun > 0 && Math.floor(ms / 90) % 2) g.globalAlpha = .35;
 g.fillStyle = K;
 for (const wx of [-.3, .3]) { g.beginPath(); g.arc(wx * ts, 0, ts * .1, 0, 7); g.fill(); }
 rrect(g, -ts * .34, -ts * .17, ts * .64, ts * .34, ts * .15);
 g.fillStyle = '#D7311F';
 g.fill();
 g.stroke();
 g.fillStyle = '#FFD23F';
 rrect(g, -ts * .4, -ts * .2, ts * .3, ts * .4, 3);
 g.fill();
 g.stroke();
 g.fillStyle = '#FFF4DA';
 g.beginPath();
 g.arc(ts * .3, 0, ts * .07, 0, 7);
 g.fill();
 g.restore();
 // +1 et « Aïe, le tram ! »
 g.textAlign = 'center';
 for (const f of G.fx) {
  g.globalAlpha = Math.max(0, 1 - f.t);
  g.font = `700 ${Math.round(ts * (f.txt ? .38 : .55))}px Fredoka, sans-serif`;
  g.fillStyle = f.txt ? '#D7311F' : '#1C6630';
  g.fillText(f.txt || '+1', (f.x + .5) * ts, (f.y + .1 - f.t * .9) * ts);
 }
 g.globalAlpha = 1;
}
function loop() {
 if (!G) return;
 const ms = performance.now(), dt = Math.min(.05, (ms - (G.last || ms)) / 1000);
 G.last = ms;
 if (G.phase === 'prep') {
  const left = (G.start - ms) / 1000;
  if (left <= 0) { G.phase = 'play'; G.t0 = ms; over(''); }
  else over(`<p>Prêt ? Livre un max de pizzas en ${JEU.d} secondes !</p><p class="big">${Math.ceil(left)}</p><p>Suis l’épingle rouge. Attention au tram !</p>`);
 }
 if (G.phase === 'play') {
  avance(dt);
  const left = JEU.d - (ms - G.t0) / 1000;
  $('#gmTm').textContent = mmss(left);
  $('#gmS').textContent = G.score;
  if (left <= 0) fin();
 }
 for (const f of G.fx) f.t += dt / (f.txt ? 1.4 : .8);
 G.fx = G.fx.filter(f => f.t < 1);
 drawGame(ms);
 G.raf = requestAnimationFrame(loop);
}
function fin() {
 G.phase = 'fin';
 played(G.score);
 over(`<h3>Temps écoulé !</h3><p>Tu as livré <b>${G.score}</b> pizza${G.score > 1 ? 's' : ''}.</p><div class="fld"><label for="gmN">Ton prénom pour le classement</label><input id="gmN" maxlength="20" autocomplete="given-name" value="${esc(store.get('prenom', '') || '')}"></div><button type="button" class="btn" data-gm="send">Envoyer mon score</button>`);
 $('#gmO [data-gm="send"]').focus();
}
function drawFin() {
 const g = LF.games.find(x => x.i === G.id), top = g ? LF.top(g).slice(0, 5) : [];
 over(`<h3>Score envoyé !</h3><p>${G.score} pizza${G.score > 1 ? 's' : ''} livrée${G.score > 1 ? 's' : ''}. Le classement s’affiche aussi au tableau.</p>${top.length ? `<ol>${top.map((x, k) => `<li class="${x.u === moi ? 'me' : ''}"><b>${k + 1}</b><span class="nm">${esc(x.n)}</span><b>${x.s}</b></li>`).join('')}</ol>` : ''}<button type="button" class="btn" data-gm="close">Fermer</button>`);
}
const KEYS = {ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r', z: 'u', w: 'u', s: 'd', q: 'l', a: 'l', d: 'r'};
addEventListener('keydown', e => {
 if (!G) return;
 if (e.key === 'Escape') { e.stopImmediatePropagation(); return; }
 if (G.phase !== 'play' && G.phase !== 'prep') return;
 const k = KEYS[e.key] || KEYS[e.key.toLowerCase()];
 if (k) { G.w = k; e.preventDefault(); }
}, true);
let sw = null;
const gcv = $('#gmC');
gcv.addEventListener('pointerdown', e => { if (!G) return; try { gcv.setPointerCapture(e.pointerId); } catch (_) {} sw = {x: e.clientX, y: e.clientY, moved: false}; e.preventDefault(); });
gcv.addEventListener('pointermove', e => {
 if (!sw || !G) return;
 const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
 if (Math.hypot(dx, dy) > 16) { G.w = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u'); sw.x = e.clientX; sw.y = e.clientY; sw.moved = true; }
});
gcv.addEventListener('pointerup', e => {
 if (!sw || !G) return;
 // une touche ou un clic sur le plan : le scooter part vers ce côté-là
 if (!sw.moved) {
  const b = gcv.getBoundingClientRect(), [px, py] = ouEst(), dx = e.clientX - b.left - gcv.clientLeft - px * G.ts, dy = e.clientY - b.top - gcv.clientTop - py * G.ts;
  if (Math.hypot(dx, dy) > G.ts * .4) G.w = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u');
 }
 sw = null;
});
gcv.addEventListener('pointercancel', () => { sw = null; });
for (const b of $$('.pad button')) {
 b.addEventListener('pointerdown', e => { if (G) G.w = b.dataset.dir; e.preventDefault(); });
 b.addEventListener('click', () => { if (G) G.w = b.dataset.dir; });
}
$('#gm').addEventListener('click', e => {
 const t = e.target.closest('[data-gm],#gmQ');
 if (!t || !G) return;
 if (t.id === 'gmQ' || t.dataset.gm === 'close') { if (G.phase === 'prep' || G.phase === 'play') played(-1); closeGame(); }
 else if (t.dataset.gm === 'send' && !G.sent) {
  const n = ($('#gmN').value || '').trim().slice(0, 20);
  if (n) store.set('prenom', n);
  envoi.push({v: 1, e: 'r', i: G.id, u: moi, n: n || 'Anonyme', s: G.score});
  G.sent = true;
  drawFin();
  const c = $('#gmO [data-gm="close"]');
  if (c) c.focus();
 }
});
$('#gm').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'gmN') { e.preventDefault(); $('#gmO [data-gm="send"]').click(); } });

