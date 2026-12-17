/* ---------- mini-jeu : affichage et commandes (les règles : jeu-regles.js) ---------- */
function checkGame(t) {
 const gm = LF.game(t);
 if (!gm) return;
 const id = gm.g.i;
 if (G && G.id === id) {
  if (gm.g.stop <= t && gjEnJeu()) stopGame();
  return;
 }
 // on rejoint jusqu’à 20 s après la fin officielle ; ta carte de fin cède la place, sauf à une partie vue en jouant (vu).
 // L’activité terminée (LF.fin) : on ne rejoint plus de partie (celle qu’on joue déjà sur ce téléphone va au bout, voir plus haut)
 if ((G && (gjEnJeu() ? G.vu = id : G.vu === id)) || LF.fin || store.get('joue', {})[id] != null || gm.g.stop <= t || t > gm.end + 20) return;
 closeGame();
 startGame(gm, t);
}
const gjEnJeu = () => G.phase === 'prep' || G.phase === 'play', gjT = () => performance.now();
function played(score) { const pl = store.get('joue', {}); pl[G.id] = score; const ks = Object.keys(pl); if (ks.length > 30) delete pl[ks[0]]; store.set('joue', pl); }
function startGame(gm, t) {
 const rnd = mulberry(hash('jeu:' + gm.g.i)), cibles = [];
 // les mêmes maisons, dans le même ordre, pour toute la classe
 let px = 4, py = 10;
 for (let k = 0; k < 99; k++) { let c; do c = PORTES[Math.floor(rnd() * PORTES.length)]; while (Math.abs(c[0] - px) + Math.abs(c[1] - py) < 5); cibles.push(c); [px, py] = c; }
 const prepEnd = Math.min(gm.g.t0 + JEU.prep, gm.end);
 G = {id: gm.g.i, cibles, k: 0, score: 0, x: 4, y: 10, d: null, w: null, prog: 0, face: 'u', stun: 0, safe: 0, tram: -3, tdir: 1, fx: [], phase: 'prep', sent: false, tn: new Set,
  // v : ne sert qu’à l’image (phare, penché…), jamais aux règles
  v: {a: ANG.u, f: 'u', tilt: 0, tv: 0, k: 0, kt: 0, pf: 0, go: 0, fl: 0},
  // ch : chronomètre des images (« Prêt ? » : n, s ; partie : m, j) ; bas : 96 pixels par case d’emblée (une partie d’avant a peiné)
  ch: {t: gjT() + 500, n: 0, s: 0, m: 0, j: 0}, bas: gjLent,
  // départ commun ; arrivé en retard : 3 s de compte à rebours pour toi
  start: gjT() + (t < prepEnd ? (prepEnd - t) * 1000 : 3000), back: document.activeElement, lock: document.body.classList.contains('lock')};
 for (const p of gjP) p.t = 1;
 gjHud(JEU.d);
 // la carte d’avant s’efface : le plan se mesure fenêtre propre
 over('');
 $('#gm').hidden = false;
 document.body.classList.add('lock');
 sizeGame();
 // l’enseigne est en police manuscrite : on redessine à son arrivée
 const f = document.fonts;
 if (f && !f.check('20px Hand')) f.load('20px Hand').then(sizeGame, () => {});
 $('#gm .gmb').focus();
 G.raf = requestAnimationFrame(loop);
}
function closeGame() {
 if (!G) return;
 gjNote();
 gjEnvoi();
 cancelAnimationFrame(G.raf);
 $('#gm').hidden = true;
 if (!G.lock) document.body.classList.remove('lock');
 const b = G.back;
 G = null;
 if (b && b.isConnected) b.focus({preventScroll: true});
}
function stopGame() {
 gjNote();
 played(-1);
 G.phase = 'stop';
 gjEl.hud.classList.remove('vite');
 over('<div class="gk box"><h3>Mini-jeu arrêté</h3><p>Esma a arrêté la partie.</p><button type="button" class="btn" data-gm="close">Fermer</button></div>', 1);
}
// une carte qui arrive dort (.zz) jusqu’à 0,7 s de calme : le doigt qui dirigeait n’envoie rien
let gjZ = 0, gjZm;
const gjDodo = () => { clearTimeout(gjZ); gjZ = setTimeout(() => { gjZ = 0; $('#gmO').classList.remove('zz'); }, 700); };
// on tapote encore : elle se rendort (2 s au plus)
const gjChut = () => { if (gjZ && gjT() < gjZm) gjDodo(); };
function over(h, dort) {
 if (G.o === h) return;
 const o = $('#gmO');
 o.innerHTML = G.o = h;
 $('#gm .gmb').classList.toggle('fini', !gjEnJeu());
 // partie finie : la vignette paraît (téléphone) ou grandit (écran large)
 gjVig();
 if (dort) { o.classList.add('zz'); gjZm = gjT() + 2000; gjDodo(); }
}
// neuf : tout redessiner à taille égale (la police arrive)
function sizeGame(neuf) {
 if (!G) return;
 // la place du plan : mesurée fenêtre agrandie, plan retiré (.mes)
 const box = $('#gm .gmb'), cl = box.classList;
 cl.add('mes');
 const r = gjEl.c.getBoundingClientRect();
 cl.remove('mes');
 const ts = Math.max(16, Math.min(96, Math.floor(Math.min((r.width - 10) / PW, (r.height - 10) / PH)))),
  // 2 pixels par point au plus ; 96 par case au doigt (tablette) ou si la machine peine (G.bas : mesuré pendant « Prêt ? » ou à la partie d’avant) :
  // l’image est recopiée à chaque image (sans carte graphique, à 2 pixels par point on tombe vers 25 images/s)
  px = Math.round(ts * Math.min(2, devicePixelRatio || 1, gjDoigt.matches || G.bas ? 96 / ts : 2)), dpr = px / ts;
 // mêmes cases (la barre d’adresse va et vient) : rien à refaire
 if (!neuf && G.ts === ts && G.dpr === dpr) return gjVig();
 G.ts = ts;
 G.dpr = dpr;
 G.lw = Math.max(1.3, Math.min(3, ts * .05)) / ts;
 cl.toggle('mini', ts < 34);
 cl.toggle('nano', ts < 28);
 // le classement suit la taille du plan
 if (G.sent) drawFin();
 box.style.setProperty('--c', ts + 'px');
 gcv.width = PW * px;
 gcv.height = PH * px;
 gcv.style.width = PW * ts + 'px';
 gcv.style.height = PH * ts + 'px';
 G.g = gcv.getContext('2d');
 G.bg = gjSpr(PW, PH, gjDecor);
 gjSprites();
 gjVig(1);
 // boucle arrêtée (partie finie) : une image, le plan ne reste pas vide
 if (!G.raf) drawGame(gjT(), 0);
}
addEventListener('resize', () => {
 // le clavier du téléphone (prénom) change la hauteur : on ne redessine pas
 if (!G || (G.phase === 'fin' && G.iw === innerWidth && gjDoigt.matches)) return;
 G.iw = innerWidth;
 sizeGame();
});
const rrect = (g, x, y, w, h, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); };

/* ---------- le décor : « le rush du samedi soir », Strasbourg la nuit ---------- */
// l’unité de dessin est la case ; rues claires, îlots sombres, Ill bleu vif : on voit où rouler
const GJ = {rue: '#38437F', ilot: '#181D45', eau: '#1D78AD', pierre: '#BDB5A6', or: '#FFD76A', clair: '#FFF3BF', creme: '#FFF4DA', rouge: '#D7311F', jaune: '#FFD23F', vert: '#2A7A50', carton: '#F3D9A8', nuit: '#3B1D45',
 murs: ['#C99A62', '#B5694F', '#D9C7A3', '#8FA27C', '#C4827A', '#7F93B8'], toits: ['#6E2F25', '#8A3D2A', '#4E3A44']};
// les réverbères [x, y]
const GJL = [[.5, .1], [4.5, .1], [6.5, .1], [8.5, .1], [.5, 4.8], [4.5, 4.8], [8.5, 4.8], [.1, 8.4], [8.9, 8.4]];
// les reflets des lanternes dans l’Ill (x) ; les cases à passage piéton (x + 9 y)
const GJR = [.5, 4.5, 8.5, 2.07, 2.93, 6.07, 6.93], GJZ = [5, 27, 37, 61, 89];
// case à livrer → côté de la porte (au-dessus si possible : on voit la façade)
const gjCote = {};
for (const [x, y] of PORTES) gjCote[x + 9 * y] = [...'ulrd'].find(k => { const c = cell(x + DIRS[k][0], y + DIRS[k][1]); return c === '#' || c === 'C'; });
// « moins d’animations » : relu à chaque effet, le réglage peut changer
const gjMQ = matchMedia('(prefers-reduced-motion:reduce)'), gjDoigt = matchMedia('(pointer:coarse)');
// les outils dessinent sur l’image en cours (gjG) ; f : fond (1 = couleur en cours, 0 = aucun) ; s = 0 : sans contour
let gjG;
const gjFin = (f, s, g = gjG) => { if (f) { if (f !== 1) g.fillStyle = f; g.fill(); } if (s !== 0) g.stroke(); };
const gjLigne = (p, g = gjG) => { g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); };
const gjPoly = (p, f, s) => { gjLigne(p); gjG.closePath(); gjFin(f, s); };
const gjArc = (f, ...a) => { gjG.beginPath(); gjG.arc(...a); gjG.closePath(); gjFin(f); };
const gjRond = (x, y, r, f, s) => { gjG.beginPath(); gjG.arc(x, y, r, 0, 7); gjFin(f, s); };
const gjBoite = (x, y, w, h, r, f, s) => { rrect(gjG, x, y, w, h, r); gjFin(f, s); };
const gjAlpha = a => { gjG.globalAlpha = a; };
const gjEncre = (g = gjG) => { g.lineWidth = G.lw; g.strokeStyle = K; g.lineJoin = g.lineCap = 'round'; };
// un trait épais cerné d’encre (bras, jambe, guidon)
const gjTrait = (p, w, c, g = gjG) => { gjLigne(p); g.lineWidth = w + 2 * G.lw; g.stroke(); g.lineWidth = w; g.strokeStyle = c; g.stroke(); gjEncre(); };
// des traits séparés [x1, y1, x2, y2, …]
const gjSegs = (p, w, c, g = gjG) => { g.beginPath(); for (let i = 0; i < p.length; i += 4) { g.moveTo(p[i], p[i + 1]); g.lineTo(p[i + 2], p[i + 3]); } g.lineWidth = w; g.strokeStyle = c; g.stroke(); gjEncre(); };
const gjEtoile = (x, y, r, a, n = 5, q = .45, ry = r, g = gjG) => { g.beginPath(); for (let i = 0; i < n * 2; i++) { const d = i & 1 ? q : 1, t = a + i * Math.PI / n; g.lineTo(x + Math.cos(t) * r * d, y + Math.sin(t) * ry * d); } g.closePath(); g.fill(); g.stroke(); };
// un texte haut de h cases, écrit en vrais pixels (les polices n’aiment pas le minuscule)
function gjTxt(s, x, y, h, f, st, hand) {
 const g = gjG, k = G.ts * G.dpr;
 g.save();
 g.translate(x, y);
 g.scale(1 / k, 1 / k);
 g.font = `${hand ? '' : '700 '}${Math.round(h * k)}px ${hand ? 'Hand, cursive' : 'Fredoka, sans-serif'}`;
 g.textAlign = 'center';
 g.textBaseline = 'middle';
 if (st) { g.lineWidth = h * k * .27; g.strokeStyle = st; g.strokeText(s, 0, 0); }
 g.fillStyle = f;
 g.fillText(s, 0, 0);
 g.restore();
}
// une image dessinée une fois, puis recollée (w × h cases, origine au centre) ; o : liseré crème
function gjSpr(w, h, draw, o, k = G.ts * G.dpr) {
 // (- 1e-6 : 9 × 89,00000000000001 fait 801, pas 802 ; un pixel de trop rendrait l’image floue)
 const mk = () => { const c = document.createElement('canvas'); c.width = Math.ceil(w * k - 1e-6); c.height = Math.ceil(h * k - 1e-6); return c; };
 let c = mk();
 const g = gjG = c.getContext('2d');
 g.scale(k, k);
 g.translate(w / 2, h / 2);
 gjEncre();
 draw(g);
 if (o) {
  const t = mk(), q = t.getContext('2d');
  for (let i = 0; i < 12; i++) q.drawImage(c, Math.cos(i * Math.PI / 6) * o * k, Math.sin(i * Math.PI / 6) * o * k);
  q.globalCompositeOperation = 'source-in';
  q.fillStyle = GJ.creme;
  q.fillRect(0, 0, t.width, t.height);
  q.globalCompositeOperation = 'source-over';
  q.drawImage(c, 0, 0);
  c = t;
 }
 return {c, w, h};
}
const gjPose = (s, x, y) => gjG.drawImage(s.c, x - s.w / 2, y - s.h / 2, s.w, s.h);
const gjPanneau = (x, y) => { gjPoly([x, y - .3, x + .3, y + .2, x - .3, y + .2], GJ.jaune); gjTxt('!', x, y + .03, .36, GJ.rouge); };
// une fenêtre, allumée (lueur sur le mur) ou éteinte
function gjFen(g, x, y, w, on) {
 if (on) { g.fillStyle = 'rgba(255,225,130,.3)'; g.fillRect(x - w * .85, y - w, w * 1.7, w * 2); }
 gjBoite(x - w / 2, y - w * .62, w, w * 1.24, w * .2, on ? (on > 1 ? GJ.clair : GJ.or) : '#1F2755');
 gjSegs([x, y - w * .62, x, y + w * .62], G.lw * .6, K);
}
// une maison alsacienne (à chaque case sa couleur et sa forme)
function gjMaison(g, x, y) {
 const h = hash('nuit' + x + '/' + y), mur = GJ.murs[h % 6], toit = GJ.toits[(h >>> 4) % 3], t = y + .05 + ((h >>> 8) % 3) * .03, lum = n => (h >>> (10 + n * 2)) % 4;
 if ((h >>> 7) & 1) {
  // pignon sur rue : la façade monte en pointe
  gjPoly([x + .08, y + .95, x + .08, y + .5, x + .5, t + .07, x + .92, y + .5, x + .92, y + .95], mur);
  gjTrait([x + .05, y + .54, x + .5, t + .06, x + .95, y + .54], .09, toit);
  gjFen(g, x + .5, y + .37, .12, lum(4));
 } else {
  gjBoite(x + .08, y + .42, .84, .53, 0, mur);
  gjBoite(x + .68, t - .02, .12, .2, 0, '#8A5A50');
  gjPoly([x + .03, y + .48, x + .14, t, x + .86, t, x + .97, y + .48], toit);
  // une lucarne
  gjPoly([x + .2, y + .42, x + .2, y + .27, x + .32, y + .17, x + .44, y + .27, x + .44, y + .42], mur);
  gjFen(g, x + .32, y + .325, .1, lum(4));
 }
 // colombages (poutre, croix de saint André), géraniums aux fenêtres
 gjSegs([x + .08, y + .73, x + .92, y + .73, x + .44, y + .54, x + .56, y + .7, x + .56, y + .54, x + .44, y + .7], G.lw * .8, toit);
 for (const [dx, n] of [[.27, 0], [.73, 1]]) { gjFen(g, x + dx, y + .61, .15, lum(n)); g.fillStyle = GJ.rouge; g.fillRect(x + dx - .1, y + .7, .2, .045); }
 for (const [dx, n] of [[.22, 2], [.78, 3]]) gjFen(g, x + dx, y + .86, .12, lum(n));
 gjBoite(x + .4, y + .74, .2, .21, [.09, .09, 0, 0], '#5A3626');
}
// la cathédrale : grès rose en trois aplats (plus clairs en bas : éclairés du sol), flèche, nef en cuivre, rosace
function gjCath(g) {
 const b = 2.94, N = GJ.nuit, ogive = (cx, w, h, f) => { g.beginPath(); g.moveTo(cx - w / 2, b); g.lineTo(cx - w / 2, b - h * .5); g.quadraticCurveTo(cx - w / 2, b - h * .85, cx, b - h); g.quadraticCurveTo(cx + w / 2, b - h * .85, cx + w / 2, b - h * .5); g.lineTo(cx + w / 2, b); gjFin(f); };
 g.save();
 g.translate(3, 7);
 gjPoly([1, 1.3, 1.1, .76, 2.74, .76, 2.86, 1.3], GJ.vert);
 gjSegs([1.5, .76, 1.47, 1.3, 1.95, .76, 1.95, 1.3, 2.38, .76, 2.42, 1.3], G.lw * .6, '#5DB389');
 gjPoly([.38, .7, .65, -.3, .92, .7], '#8A5078');
 gjBoite(.3, .66, .7, .62, 0, '#A05E7B');
 for (const x of [.41, .73]) gjBoite(x, .78, .16, .36, .08, N);
 gjPoly([1.18, 1.26, 1.5, .98, 1.82, 1.26], '#B56E7C');
 for (const [y, h, c] of [[1.24, .5, '#B56E7C'], [1.74, .56, '#CB837D'], [2.3, .64, '#E09A80']]) gjBoite(.12, y, 2.76, h, 0, c);
 // les contreforts
 gjAlpha(.5);
 gjSegs([1, 1.24, 1, b, 2, 1.24, 2, b], G.lw * .7, K);
 gjAlpha(1);
 for (let i = 0; i < 6; i++) gjBoite(1.13 + i * .13, 1.36, .08, .26, .04, N);
 for (const x of [.34, .6, 2.27, 2.53]) gjBoite(x, 1.35, .13, .28, .06, GJ.or);
 for (const x of [.44, 2.44]) gjBoite(x, 1.84, .12, .36, .06, N);
 // la rosace : le seul halo flou du décor, dessiné une fois
 g.shadowColor = GJ.or;
 g.shadowBlur = .22 * G.ts * G.dpr;
 gjRond(1.5, 2.02, .24, GJ.clair);
 g.shadowBlur = 0;
 g.lineWidth = G.lw * .7;
 g.beginPath();
 for (let i = 0; i < 8; i++) { g.moveTo(1.5, 2.02); g.lineTo(1.5 + Math.cos(i * Math.PI / 4) * .24, 2.02 + Math.sin(i * Math.PI / 4) * .24); }
 g.stroke();
 gjRond(1.5, 2.02, .08, '#FFB65C');
 g.lineWidth = G.lw;
 for (const [cx, w] of [[1.5, .52], [.5, .38], [2.5, .38]]) { ogive(cx, w, w * 1.25, N); g.strokeStyle = '#E09A80'; ogive(cx, w * .56, w * .9, '#6B3550'); gjEncre(); }
 g.restore();
}
function gjDecor(g) {
 const L = G.lw;
 g.translate(-PW / 2, -PH / 2);
 g.fillStyle = GJ.rue;
 g.fillRect(0, 0, PW, PH);
 // pavés en écailles sur le seul parvis : les rues restent calmes
 g.strokeStyle = 'rgba(190,203,255,.3)';
 g.lineWidth = L * .6;
 g.beginPath();
 for (let j = 0; j < 20; j++) for (let i = 0; i < 20; i++) { const X = 2 + (i + (j & 1) / 2) / 4, Y = 6.2 + j / 4; g.moveTo(X + .11, Y); g.arc(X, Y, .11, 0, Math.PI, true); }
 g.stroke();
 for (const [x, y] of GJL) gjRond(x, y + .25, .52, 'rgba(255,214,130,.13)', 0);
 // le tram : un lit sombre bordé de jaune (danger), des traverses, deux rails
 g.fillStyle = '#2A3369';
 g.fillRect(0, TRAM + .4, PW, .52);
 g.lineCap = 'butt';
 g.setLineDash([.05, .15]);
 gjSegs([0, TRAM + .66, PW, TRAM + .66], .38, '#1C2352');
 g.setLineDash([.16, .1]);
 gjSegs([0, TRAM + .4, PW, TRAM + .4, 0, TRAM + .92, PW, TRAM + .92], L, GJ.jaune);
 g.setLineDash([]);
 gjSegs([0, TRAM + .52, PW, TRAM + .52, 0, TRAM + .8, PW, TRAM + .8], L * .8, '#A9B4E0');
 // l’Ill, entre deux quais
 g.fillStyle = GJ.eau;
 g.fillRect(0, 5, PW, 1);
 g.strokeStyle = '#6DBDE0';
 g.beginPath();
 for (let i = 0; i < PW * 2; i++) { const X = i / 2 + .05, Y = 5.3 + (i * 7 % 3) * .2; g.moveTo(X, Y); g.quadraticCurveTo(X + .1, Y - .06, X + .2, Y); g.quadraticCurveTo(X + .3, Y + .06, X + .4, Y); }
 g.stroke();
 gjEncre();
 for (const y of [4.95, 5.92]) gjBoite(-.1, y, PW + .2, .13, 0, GJ.pierre);
 gjTxt('l’Ill', 7.55, 5.52, .36, 'rgba(255,255,255,.6)', 0, 1);
 for (const X of [2, 6]) {
  // un pont, entre deux parapets à lanternes
  g.fillStyle = GJ.rue;
  g.fillRect(X + .1, 4.9, .8, 1.2);
  for (const dx of [.01, .87]) { gjBoite(X + dx, 4.88, .12, 1.24, .05, GJ.pierre); for (const y of [4.96, 6.04]) gjRond(X + dx + .06, y, .07, GJ.clair); }
 }
 // tirets d’axe, passages piétons : une rue se lit comme une rue
 g.fillStyle = 'rgba(205,215,255,.42)';
 for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) {
  const h = rue(x - 1, y) || rue(x + 1, y), v = rue(x, y - 1) || rue(x, y + 1);
  if (!rue(x, y) || h === v || y === TRAM || (x > 1 && x < 7 && y > 5)) continue;
  g.save();
  g.translate(x + .5, y + .5);
  if (v) g.rotate(Math.PI / 2);
  if (GJZ.includes(x + y * 9)) for (let i = -2; i < 3; i++) g.fillRect(-.14, i * .15 - .04, .28, .08);
  else { g.fillRect(-.36, -.02, .22, .04); g.fillRect(.14, -.02, .22, .04); }
  g.restore();
 }
 // les îlots : un trottoir sombre à l’ombre dure (comme les cartes du site)
 const ilot = (x, y, w, h) => { gjBoite(x + .09, y + .09, w - .04, h - .04, .14, '#262E66', 0); gjBoite(x + .02, y + .02, w - .04, h - .04, .14, GJ.ilot); };
 for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) if (cell(x, y) === '#') { if (cell(x - 1, y) !== '#') { let n = 1; while (cell(x + n, y) === '#') n++; ilot(x, y, n, 1); } gjMaison(g, x, y); }
 ilot(3, 7, 3, 3);
 // des arbres (quais, derrière la cathédrale)
 for (let i = 0; i < 11; i++) { const [x, y, r] = i < 8 ? [[1.4, 3.6, 5.4, 7.6][i >> 1], i & 1 ? 6.09 : 4.93, .17] : [i * .6 - .38, i & 1 ? 7.4 : 7.5, .23]; gjRond(x, y, r, GJ.vert); gjRond(x - r * .3, y - r * .3, r * .4, '#44A070', 0); }
 gjCath(g);
 // des guirlandes d’ampoules entre les maisons
 for (const [x, y] of [[4, 1], [6, 1], [2, 3], [4, 3]]) {
  g.lineWidth = L * .5;
  g.beginPath();
  g.moveTo(x - .06, y + .3);
  g.quadraticCurveTo(x + .5, y + .62, x + 1.06, y + .3);
  g.stroke();
  for (let i = 1; i < 6; i++) gjRond(x - .06 + 1.12 * i / 6, y + .3 + .64 * i / 6 * (1 - i / 6), .045, [GJ.or, '#FF6B4F', GJ.creme][i % 3], 0);
 }
 for (const [x, y] of GJL) { gjSegs([x, y + .06, x, y + .24], L * 1.5, K); gjRond(x, y, .075, GJ.clair); }
 // le store rayé de la pizzeria (l’enseigne clignote : posée à chaque image)
 for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? GJ.creme : GJ.rouge; g.fillRect(3.6 + i * .2, 10.8, .2, .2); }
 g.strokeRect(3.6, 10.8, 1.8, .3);
}

/* ---------- les personnages : dessinés une fois, recollés à chaque image ---------- */
// Benjamin sur son scooter : de profil (0), de dos (1), de face (2)
function gjBenjamin(g, vue) {
 const R = GJ.rouge, V = GJ.jaune, C = GJ.creme, N = '#1B1626', M = '#B8C0E0', B = '#2A3468', P = GJ.carton;
 const casque = (x, y) => { gjRond(x, y, .155, C); g.save(); g.clip(); g.fillStyle = R; if (vue) g.fillRect(x - .04, y - .2, .08, vue > 1 ? .12 : .4); else g.fillRect(x - .2, y - .13, .4, .06); g.restore(); gjRond(x, y, .155, 0); };
 const pizza = (x, y, r) => { gjRond(x, y, r, R); gjRond(x, y, r * .6, V, 0); };
 if (!vue) {
  gjTrait([-.38, .31, -.54, .31], .045, M);
  for (const x of [-.27, .3]) { gjRond(x, .3, .125, N); gjRond(x, .3, .045, M, 0); }
  // la carrosserie, le tablier, le garde-boue
  g.beginPath();
  g.moveTo(-.47, .24);
  g.quadraticCurveTo(-.5, -.05, -.3, -.05);
  g.lineTo(-.04, -.05);
  g.lineTo(0, .16);
  g.lineTo(.2, .16);
  g.lineTo(.2, .25);
  g.closePath();
  gjFin(R);
  gjPoly([.15, .25, .22, -.22, .31, -.24, .35, .12, .27, .25], R);
  gjArc(R, .3, .3, .17, Math.PI * 1.08, Math.PI * 1.98);
  gjRond(.345, -.16, .055, GJ.clair);
  gjTrait([.27, -.25, .2, -.33], .04, N);
  gjBoite(-.52, .05, .05, .09, .02, '#FF6A4D');
  gjBoite(-.58, -.43, .35, .33, .04, P);
  pizza(-.405, -.25, .085);
  gjBoite(-.36, -.11, .32, .07, .03, N);
  gjTrait([-.15, -.09, .06, -.04, .1, .13], .09, '#4C5FB0');
  gjTrait([-.15, -.13, -.09, -.34], .19, V);
  gjTrait([-.08, -.33, .09, -.2, .22, -.28], .065, V);
  casque(-.04, -.52);
  gjArc(B, -.04, -.52, .105, -.75, .85);
 } else if (vue === 1) {
  gjBoite(-.07, .16, .14, .3, .06, N);
  gjTrait([-.37, -.29, .37, -.29], .04, M);
  for (const x of [-.39, .39]) gjRond(x, -.38, .05, M);
  gjTrait([-.31, -.27, -.2, -.42, .2, -.42, .31, -.27], .1, V);
  casque(0, -.57);
  // de dos : surtout le carton à pizza
  gjBoite(-.26, -.4, .52, .44, .05, P);
  gjSegs([-.26, -.31, .26, -.31], G.lw, K);
  pizza(0, -.13, .12);
  gjPoly([-.2, .04, .2, .04, .25, .2, .17, .33, -.17, .33, -.25, .2], R);
  gjBoite(-.08, .1, .16, .07, .02, '#FF6A4D');
  gjBoite(-.09, .21, .18, .08, .015, C);
 } else {
  gjBoite(-.28, -.54, .56, .3, .04, P);
  gjBoite(-.2, -.47, .4, .38, .1, V);
  casque(0, -.6);
  gjBoite(-.115, -.63, .23, .1, .05, B);
  gjTrait([-.37, -.25, .37, -.25], .04, M);
  for (const x of [-1, 1]) { gjRond(x * .39, -.35, .05, M); gjTrait([x * .2, -.4, x * .31, -.26], .075, V); }
  gjBoite(-.065, .18, .13, .28, .06, N);
  gjPoly([-.2, .24, -.25, -.1, -.15, -.21, .15, -.21, .25, -.1, .2, .24, .08, .3, -.08, .3], R);
  gjRond(0, -.07, .085, GJ.clair);
  gjBoite(-.03, .07, .06, .13, .02, C, 0);
 }
}
// le tram de profil : phares devant, feux rouges derrière
function gjTramway(g) {
 gjTrait([-.34, -.63, -.06, -.63], .025, '#B8C0E0');
 gjTrait([-.2, -.42, .02, -.52, -.2, -.63], .025, '#B8C0E0');
 for (const x of [-.72, -.5, .5, .72]) gjRond(x, .3, .07, '#1B1626');
 gjBoite(-.55, -.46, .8, .12, .04, '#B8C0E0');
 gjBoite(-1, -.38, 2, .68, [.12, .36, .14, .08], '#2FA865');
 gjBoite(-.985, .14, 1.97, .145, [0, 0, .12, .06], '#1F7A4C', 0);
 g.fillStyle = GJ.creme;
 g.fillRect(-.985, .075, 1.97, .045);
 gjBoite(-1, -.38, 2, .68, [.12, .36, .14, .08], 0);
 gjBoite(-.9, -.29, 1.52, .28, .05, GJ.or);
 // les passagers, en ombres
 g.fillStyle = '#B5762E';
 for (const x of [-.77, -.53, -.03, .23, .47]) { gjRond(x, -.1, .05, 1, 0); g.fillRect(x - .065, -.06, .13, .04); }
 g.beginPath();
 for (let x = -.65; x < .6; x += .25) { g.moveTo(x, -.29); g.lineTo(x, -.01); }
 g.stroke();
 gjPoly([.68, -.3, .82, -.3, .97, -.04, .68, -.04], GJ.clair);
 gjRond(.93, .14, .05, '#FFFBE0');
 gjRond(-.95, .14, .04, '#FF5A4A');
 gjBoite(.44, -.37, .2, .06, .02, '#FFB03A', 0);
}
function gjEpingle(g) {
 g.beginPath();
 g.moveTo(0, .46);
 g.arc(0, -.1, .3, Math.PI * .78, Math.PI * .22);
 g.closePath();
 gjFin(GJ.rouge);
 gjRond(0, -.1, .17, GJ.jaune);
 for (const [x, y] of [[-.06, -.16], [.07, -.1], [-.03, -.01]]) gjRond(x, y, .04, GJ.rouge, 0);
}
// le client sur le pas de sa porte (b : le bras levé)
function gjClient(g, c, b) {
 for (const x of [-.05, .05]) gjRond(x, .26, .04, K, 0);
 gjTrait(b ? [.08, .02, .19, -.17] : [.08, .02, .22, -.05], .05, c);
 gjTrait([-.08, .02, -.15, .12], .05, c);
 gjBoite(-.1, -.04, .2, .28, .08, c);
 gjRond(0, -.14, .12, '#F6CBA0');
 gjArc('#5A3A2A', 0, -.165, .12, Math.PI * 1.02, Math.PI * 1.98);
 for (const x of [-.045, .045]) gjRond(x, -.11, .016, K, 0);
}
function gjSprites() {
 const o = Math.max(1.5 / G.ts, .03), ben = v => gjSpr(1.5, 1.8, g => gjBenjamin(g, v), o);
 G.sp = {
  c: ben(0), h: ben(1), b: ben(2),
  tram: gjSpr(2.3, 1.5, gjTramway, o), pin: gjSpr(.9, 1.2, gjEpingle, o),
  cli: ['#8FD0F0', '#FF9A7A', '#B5E08A'].map(c => [0, 1].map(b => gjSpr(.7, .8, g => gjClient(g, c, b), o * .7))),
  // le faisceau d’un phare (scooter, tram)
  ph: gjSpr(1.2, .8, g => { const d = g.createLinearGradient(-.6, 0, .6, 0); d.addColorStop(0, 'rgba(255,224,130,.8)'); d.addColorStop(1, 'rgba(255,224,130,0)'); gjPoly([-.6, -.05, .5, -.36, .6, 0, .5, .36, -.6, .05], d, 0); }),
  neon: gjSpr(1.7, .7, g => { gjBoite(-.64, -.17, 1.28, .34, .1, K); g.shadowColor = '#FF5A3C'; g.shadowBlur = .16 * G.ts * G.dpr; gjTxt('PIZZA', 0, .02, .3, GJ.creme, '#E8402A', 1); })
 };
}
// Benjamin en grand, pour la vignette, à la taille où on la voit (cachée en jouant au téléphone : dessinée à la fin) ; f : tout redessiner
function gjVig(f) {
 const e = $('#gmP'), w = e.clientWidth * Math.min(2, devicePixelRatio || 1);
 if (w && (f || w !== G.vw)) { G.vw = w; e.replaceChildren(gjSpr(1.9, 1.9, g => { g.translate(.05, .2); gjBenjamin(g, 0); }, .035, w / 1.9).c); }
}

/* ---------- ce qui bouge ---------- */
// ce qui vole (0 fumée, 1 confetti, 2 étoile) : des objets réutilisés, aucun créé en jouant
const gjP = Array.from({length: 60}, () => ({t: 1}));
let gjPi = 0;
const gjJet = (k, x, y, vx, vy, d, c, r) => { const p = gjP[gjPi = (gjPi + 1) % gjP.length]; p.k = k; p.x = x; p.y = y; p.vx = vx; p.vy = vy; p.t = 0; p.d = d; p.c = c; p.r = r; };
// haut = 0 : tout avance, on dessine la fumée (sous le scooter) ; 1 : confettis et étoiles (par-dessus)
function gjVol(g, dt, haut) {
 for (const p of gjP) {
  if (p.t >= 1) continue;
  if (!haut) { p.t += dt / p.d; p.x += p.vx * dt; p.y += p.vy * dt; if (p.k) p.vy += 7 * dt; }
  if (!p.k !== !haut) continue;
  g.fillStyle = p.c;
  gjAlpha(Math.max(0, p.k ? Math.min(1, (1 - p.t) * 3) : (1 - p.t) * .45));
  if (!p.k) gjRond(p.x, p.y, p.r * (1 + p.t * 2.4), 1, 0);
  else if (p.k === 1) { g.save(); g.translate(p.x, p.y); g.rotate(p.t * 9 + p.r * 60); g.fillRect(-p.r, -p.r * .55, p.r * 2, p.r * 1.1); g.restore(); }
  else { g.lineWidth = G.lw * .7; gjEtoile(p.x, p.y, p.r, p.t * 5); }
 }
 gjAlpha(1);
}
const gjEl = {s: $('#gmS'), sb: $('#gmSb'), l: $('#gmSb small'), tm: $('#gmTm'), j: $('#gmJ'), hud: $('#gm .hud'), c: $('#gm .gmc'), pad: $$('.pad button')};
// score et temps : on ne touche à la page que si quelque chose change
function gjHud(left) {
 const v = G.v, sec = Math.max(0, Math.ceil(left)), j = Math.max(0, Math.round(left / JEU.d * 150));
 G.left = left;
 if (j !== v.j) { v.j = j; gjEl.j.style.transform = `scaleX(${j / 150})`; }
 if (sec !== v.sec) {
  v.sec = sec;
  gjEl.tm.textContent = mmss(left);
  gjEl.hud.classList.toggle('vite', sec <= 5 && sec > 0);
  // les 5 dernières secondes, l’étiquette bat à chaque seconde, avec le chiffre dans l’Ill (une animation sans fin coûte cher sans carte graphique)
  if (sec <= 5 && sec > 0 && !gjMQ.matches && gjEl.j.animate) gjEl.j.parentNode.animate([{}, {transform: 'scale(1.07)'}, {}], {duration: 320, easing: 'ease-out'});
 }
 if (G.score !== v.sc) {
  // une pizza de plus : le chiffre rebondit (sa pastille à peine : elle sortirait de la fenêtre)
  if (v.sc != null && !gjMQ.matches && gjEl.sb.animate) { gjEl.sb.animate([{}, {transform: 'scale(1.04)', background: GJ.jaune}, {}], 340); gjEl.s.animate([{}, {transform: 'scale(1.2) rotate(-6deg)'}, {}], 340); }
  v.sc = G.score;
  gjEl.s.textContent = G.score;
  gjEl.l.textContent = G.score > 1 ? 'livrées' : 'livrée';
 }
}
// la porte s’ouvre, le client attend (a : force de la lumière ; j : 0 à 1 une fois livré)
function gjCible(g, cx, cy, T, a, j) {
 const cd = gjCote[cx + 9 * cy], u = cd === 'u', X = cx + .5 + DIRS[cd][0] * .22, Y = cy + .47 + DIRS[cd][1] * .22, hop = j == null ? Math.max(0, Math.sin(T * 9)) * .035 : Math.abs(Math.sin(j * 10)) * .16 * (1 - j);
 g.save();
 g.translate(cx + .5, cy + .5);
 g.rotate(ANG[cd] + Math.PI / 2);
 gjAlpha(a);
 gjPoly([-.16, -.5, .16, -.5, .46, .38, -.46, .38], 'rgba(255,205,70,.55)', 0);
 // porte du haut : on voit le battant ; ailleurs, le seuil éclairé
 if (u) gjBoite(-.23, -.88, .09, .36, .02, '#7A4A2E');
 gjBoite(-.13, u ? -.9 : -.66, .26, u ? .39 : .15, u ? [.12, .12, 0, 0] : .05, GJ.clair);
 g.restore();
 gjAlpha(j == null ? 1 : Math.min(1, (1 - j) * 3));
 gjPose(G.sp.cli[(cx + cy * 3) % 3][j == null ? (T * 3 | 0) % 2 : 1], X, Y - hop);
 if (j > .22) gjBoite(X - .13, Y - .42 - hop, .26, .09, .02, GJ.carton);
 gjAlpha(1);
}
function drawGame(ms, dt) {
 const {max, min, abs, sin, cos, random} = Math;
 const g = gjG = G.g, k = G.ts * G.dpr, v = G.v, S = G.sp, T = ms / 1000, jeu = gjEnJeu(), calme = gjMQ.matches, o = ouEst(), face = G.face, [fx, fy] = DIRS[face], cote = face === 'l' || face === 'r', joue = G.phase === 'play', son = G.stun > 0, mv = joue && G.d && !son,
  // Benjamin dépasse de sa case : au bord du plan, on le dessine en retrait
  sx = max(.62, min(PW - .62, o[0])), sy = max(.82, o[1]);
 g.setTransform(k, 0, 0, k, 0, 0);
 g.drawImage(G.bg.c, 0, 0, PW, PH);
 gjEncre();
 g.fillStyle = GJ.clair;
 for (let i = 0; i < 21; i++) { const n = i % 3, w = .3 - n * .08; gjAlpha(.65 + .3 * sin(T * 2.6 + i * 2)); g.fillRect(GJR[i / 3 | 0] - w / 2 + sin(T * 1.7 + i) * .03, 5.2 + n * .12, w, .045); }
 // l’enseigne grésille de temps en temps
 gjAlpha(!calme && sin(T * 7) + sin(T * 17.3) > 1.8 ? .45 : 1);
 gjPose(S.neon, 4.5, 10.52);
 gjAlpha(1);
 // du nouveau dans les règles : livraison (confettis) ou tram (étoiles, secousse)
 for (const f of G.fx) if (!f.vu) {
  f.vu = 1;
  if (!f.txt) {
   v.liv = {x: f.x, y: f.y, t: 0};
   if (!calme) for (let i = 0; i < 16; i++) gjJet(1, f.x + .5, f.y + .3, (random() - .5) * 4.4, -1.4 - random() * 2.6, .6 + random() * .4, [GJ.jaune, GJ.creme, '#FF5A46'][i % 3], .04 + random() * .03);
  } else {
   v.tv += 9;
   if (!calme) {
    v.fl = 1;
    if (gjEl.c.animate) gjEl.c.animate(['0,0', '-7px,3px', '6px,-4px', '-4px,2px', '0,0'].map(t => ({transform: `translate(${t})`})), 330);
    for (let i = 0; i < 8; i++) gjJet(2, sx, sy - .2, cos(i * .8) * (1.4 + random()), sin(i * .8) * (1.4 + random()) - 1.2, .8, GJ.jaune, .12 + random() * .06);
   }
  }
 }
 if (v.k !== G.k) { v.k = G.k; v.kt = 0; }
 v.kt += dt;
 if (v.liv) { v.liv.t += dt / .9; if (v.liv.t >= 1) v.liv = null; else gjCible(g, v.liv.x, v.liv.y, T, 1 - v.liv.t, v.liv.t); }
 const [cx, cy] = G.cibles[G.k], cd = gjCote[cx + 9 * cy], [dx, dy] = DIRS[cd];
 if (jeu) {
  // la maison à livrer : un cadre jaune qui bat ; sa porte s’ouvre
  if (cell(cx + dx, cy + dy) === '#') {
   rrect(g, cx + dx + .03, cy + dy + .03, .94, .94, .13);
   g.lineWidth = .16;
   g.stroke();
   g.strokeStyle = GJ.jaune;
   g.lineWidth = .085 + .025 * sin(T * 6);
   g.stroke();
   gjEncre();
  }
  gjCible(g, cx, cy, T, 1);
 }
 const td = G.tdir < 0 ? -1 : 1, gap = (sx - (td > 0 ? G.tram + 2 : G.tram)) * td;
 g.save();
 g.translate(G.tram + 1, TRAM + .47);
 g.scale(td, 1);
 gjPose(S.ph, 1.5, .12);
 gjPose(S.tram, 0, 0);
 g.restore();
 // il arrive sur toi : des chevrons rouges devant lui, un « ! » près du scooter
 const alerte = joue && !G.safe && !son && abs(sy - TRAM - .5) < 1.3 && gap > -2.3 && gap < 4;
 if (alerte && (T * 5 | 0) % 2) {
  g.strokeStyle = '#FF5A46';
  g.lineWidth = .07;
  g.beginPath();
  for (let i = 0; i < 3; i++) { const x = G.tram + 1 + td * (1.3 + i * .45 + T * 2 % .45); g.moveTo(x - td * .12, TRAM + .5); g.lineTo(x, TRAM + .66); g.lineTo(x - td * .12, TRAM + .82); }
  g.stroke();
  gjEncre();
 }
 // il est sorti du plan : un « ! » clignote du côté où il va revenir
 if (jeu && (G.tram > PW - .1 || G.tram < -1.9) && (T * 6 | 0) % 2) gjPanneau(G.tram > 0 ? PW - .4 : .4, TRAM + .5);
 if (jeu && (v.pf -= dt) <= 0) { v.pf = mv ? .09 : .3; gjJet(0, sx - fx * .5, sy + .24 - fy * .3, -fx * .6 + (random() - .5) * .3, -.25 - random() * .2, .6, '#DDE3FF', .055); }
 gjVol(g, dt, 0);
 // le phare suit le virage en douceur, Benjamin penche puis se redresse (un ressort)
 let da = ANG[face] - v.a;
 da = Math.atan2(sin(da), cos(da));
 v.a += da * min(1, dt * 18);
 if (v.f !== face || (mv && !v.mv)) { v.tv = face === 'r' ? -4.5 : face === 'l' ? 4.5 : v.f === 'l' ? -4 : 4; v.f = face; }
 v.mv = mv;
 v.tv += (-v.tilt * 150 - v.tv * 11) * dt;
 v.tilt += v.tv * dt;
 // son ombre sur les pavés
 g.fillStyle = 'rgba(16,18,50,.4)';
 g.beginPath();
 g.ellipse(sx, sy + .3, .42, .1, 0, 0, 7);
 g.fill();
 if (G.phase === 'prep') { g.strokeStyle = GJ.creme; g.lineWidth = .05; gjAlpha(.5 + .4 * sin(T * 6)); gjRond(sx, sy - .1, .82 + .05 * sin(T * 6), 0); gjAlpha(1); gjEncre(); }
 const phare = () => {
  if (son && (T * 14 | 0) % 2) return;
  g.save();
  g.translate(sx + cos(v.a) * .34, sy - .2 + sin(v.a) * .2);
  g.rotate(v.a);
  gjPose(S.ph, .56, 0);
  g.restore();
 };
 if (face !== 'd') phare();
 g.save();
 g.translate(sx, sy - .1 + sin(T * (mv ? 40 : 55)) * (mv ? .008 : .004));
 g.rotate(son ? sin(T * 24) * .25 * min(1, G.stun * 2) : v.tilt);
 if (face === 'l') g.scale(-1, 1);
 if (son ? (ms / 90 | 0) % 2 : G.safe > 0 && (ms / 120 | 0) % 2) gjAlpha(son ? .6 : .8);
 gjPose(cote ? S.c : face === 'u' ? S.h : S.b, 0, 0);
 g.restore();
 if (face === 'd') phare();
 if (son) { g.fillStyle = GJ.jaune; g.lineWidth = G.lw * .7; for (let i = 0; i < 3; i++) gjEtoile(sx + cos(T * 8 + i * 2.1) * .34, sy - .74 + sin(T * 8 + i * 2.1) * .11, .14, T * 3); g.lineWidth = G.lw; }
 // le « ! » : au-dessus du casque, ou à côté si le scooter est tout en haut
 if (alerte) gjPanneau(sx + (sy < 1.4 ? sx > 4.5 ? -.75 : .75 : 0), max(.42, sy - 1.05 - abs(sin(T * 9)) * .08));
 if (jeu) {
  // l’épingle rebondit sur le client, une onde part de la porte ; une grande se referme sur une nouvelle maison
  const X = cx + .5 + dx * .22, bo = abs(sin(T * 5.5)), ch = max(0, 1 - v.kt / .3), pr = T * 1.1 % 1;
  g.strokeStyle = GJ.jaune;
  g.lineWidth = .055;
  gjAlpha((1 - pr) * .9);
  gjRond(cx + .5, cy + .5, .36 + .44 * pr, 0);
  if (v.kt < .45) { g.strokeStyle = GJ.creme; gjAlpha(v.kt / .45); g.lineWidth = .09; gjRond(cx + .5, cy + .5, .6 + (1 - v.kt / .45) * 2.4, 0); }
  gjAlpha(1);
  g.save();
  // tout en haut, pas de place au-dessus du client : l’épingle se penche à côté
  if (cy) g.translate(X, cy + .47 + dy * .22 - (cd === 'u' ? 1.02 : .7) - bo * .13 - ch * ch * 2.5);
  else { g.translate(X + .52, .44 - ch * ch * 2.5); g.rotate(.7); g.translate(0, -bo * .13); }
  g.scale(.84 + (1 - bo) * .08, .84 - (1 - bo) * .08);
  gjPose(S.pin, 0, 0);
  g.restore();
  gjEncre();
 }
 // la pizza part vers la porte
 if (v.liv && v.liv.t < .22) { const q = v.liv.t / .22, c = gjCote[v.liv.x + 9 * v.liv.y]; g.save(); g.translate(sx + (v.liv.x + .5 + DIRS[c][0] * .22 - sx) * q, sy - .3 + (v.liv.y + .1 + DIRS[c][1] * .22 - sy + .3) * q - sin(q * Math.PI) * .4); g.rotate(q * 7); gjBoite(-.12, -.12, .24, .24, .03, GJ.carton); g.restore(); }
 gjVol(g, dt, 1);
 gjEncre();
 // « +1 » (sur la maison livrée) et « Aïe, le tram ! » surgissent avec un rebond
 for (const f of G.fx) {
  const s = f.t < .12 ? f.t / .12 * 1.35 : 1 + .35 * max(0, 1 - (f.t - .12) / .12);
  gjAlpha(min(1, (1 - f.t) * 4));
  if (f.txt) {
   // la bulle : au-dessus de Benjamin et de ses étoiles ; pas la place, ou la cible est là : en dessous
   if (!f.by) { f.bx = max(2.1, min(PW - 2.1, sx)); f.by = sy > 2.3 && (cy > 2 || abs(cx + .5 - f.bx) > 2.4) ? sy - 1.55 : sy + 1.25; }
   const x = f.bx, y = f.by - f.t * .2;
   g.fillStyle = GJ.rouge;
   gjEtoile(x, y, 2.05 * s, .2, 13, .82, .6 * s);
   gjTxt(f.txt, x, y + .02, .4 * s, GJ.creme, K);
  } else { const c = DIRS[gjCote[f.x + 9 * f.y]]; gjTxt('+1', max(.6, min(PW - .6, f.x + .5 + c[0])), max(.5, f.y + c[1] + .15 - f.t * .5), .7 * s, GJ.jaune, K); }
 }
 gjAlpha(1);
 if (v.go > 0) { const q = 1 - v.go; gjAlpha(min(1, v.go * 4)); gjTxt('C’est parti !', 4.5, 4.4, (q < .2 ? q / .2 * 1.25 : 1 + .25 * max(0, 1 - (q - .2) / .2)) * 1.15, GJ.jaune, K, 1); gjAlpha(1); v.go -= dt / .7; }
 // les 5 dernières secondes : un gros chiffre dans l’Ill, un cadre rouge qui bat
 if (joue && G.left <= 5 && G.left > 0) {
  const q = calme ? .5 : G.left % 1;
  gjAlpha(.65 + .35 * q);
  gjTxt(Math.ceil(G.left), 4.5, 5.52, .95 + .35 * q, GJ.rouge, GJ.creme);
  gjAlpha(.3 + .5 * q);
  g.strokeStyle = '#FF3B2F';
  g.lineWidth = .14;
  g.strokeRect(.07, .07, PW - .14, PH - .14);
  gjAlpha(1);
 }
 if (v.fl > 0) { gjAlpha(v.fl * .3); g.fillStyle = '#FF5A46'; g.fillRect(0, 0, PW, PH); gjAlpha(1); v.fl -= dt * 5; }
 // la croix montre la direction demandée, même au clavier ou au doigt
 if (v.w !== G.w) { v.w = G.w; for (const b of gjEl.pad) b.classList.toggle('on', b.dataset.dir === G.w); }
}
// une partie a tourné sous 50 images/s à pleine densité (au moins 60 images mesurées, qu’elle aille au bout, soit arrêtée ou quittée) :
// les suivantes partent à 96 pixels par case
let gjLent = 0;
const gjNote = () => { if (G.ch.m > 60 && G.ch.j / G.ch.m > .02) gjLent = 1; };
function loop() {
 if (!G) return;
 const ms = gjT(), dt = Math.min(.05, (ms - (G.last || ms)) / 1000), c = G.ch;
 G.last = ms;
 if (G.phase === 'prep') {
  const left = (G.start - ms) / 1000, n = Math.ceil(left);
  // la machine suit-elle ? on chronomètre « Prêt ? » (passé la 1re demi-seconde : décor, police) ; sous 50 images/s (plus de 20 ms par image
  // en moyenne ; mesuré : 16,7 au PC normal, 22 à 46 au processeur ralenti ×4) : 96 pixels par case, juste avant le départ, jamais en jouant
  if (ms > c.t && !c.ok) { c.s += dt; if (++c.n > 8 && left < .7) { c.ok = 1; if (c.s / c.n > .02 && gcv.width > PW * 96) { G.bas = 1; sizeGame(1); } } }
  if (left <= 0) { G.phase = 'play'; G.t0 = ms; G.v.go = 1; over(''); }
  else over(`<div class="gp"><p class="gp1">Prêt ?</p><p class="big n${n}">${n}</p><p class="gp2 box">Livre un max de pizzas en ${JEU.d} secondes !<br>Suis l’épingle rouge. Attention au tram !</p></div>`);
 }
 if (G.phase === 'play') {
  avance(dt);
  // la partie aussi, à pleine densité : sous 50 images/s, la suivante partira à 96 pixels par case (« Prêt ? » est plus léger qu’elle)
  if (gcv.width > PW * 96) { c.j += dt; c.m++; }
  const left = JEU.d - (ms - G.t0) / 1000;
  gjHud(left);
  if (left <= 0) fin();
 }
 for (let i = G.fx.length; i--;) { const f = G.fx[i]; f.t += dt / (f.txt ? 1.4 : .8); if (f.t >= 1) G.fx.splice(i, 1); }
 drawGame(ms, dt);
 // partie finie, effets passés : on ne dessine plus (30 téléphones restent au classement)
 if (gjEnJeu()) G.tf = ms + 1600;
 G.raf = ms < G.tf ? requestAnimationFrame(loop) : 0;
}
const gjMot = n => n < 1 ? 'Le scooter a calé ? Ça arrive…' : n < 6 ? 'Pas mal pour une première tournée !' : n < 11 ? 'Belle tournée, les clients sont ravis !' : n < 15 ? 'Quel livreur ! Esma est fière de toi.' : 'Incroyable : plus rapide que le tram !';
function fin() {
 G.phase = 'fin';
 gjNote();
 G.iw = innerWidth;
 played(G.score);
 const s = G.score > 1 ? 's' : '';
 over(`<div class="gk box"><h3>Temps écoulé !</h3><p class="gsc">Tu as livré <b>${G.score}</b> pizza${s}.</p>${G.score ? `<p class="gpz" aria-hidden="true">${Array.from({length: Math.min(G.score, 30)}, (_, i) => `<i style="--i:${i}"></i>`).join('')}</p>` : ''}<p class="gmot">${gjMot(G.score)}</p><div class="fld"><label for="gmN">Ton prénom pour le classement</label><input id="gmN" maxlength="20" autocomplete="given-name" value="${esc(store.get('prenom', '') || '')}"></div><button type="button" class="btn" data-gm="send">Envoyer mon score</button></div>`, 1);
 // au clavier, on tape son prénom tout de suite (le prénom gardé est sélectionné : PC partagé, une frappe le remplace) ; au doigt, pas de clavier qui surgit
 if (gjDoigt.matches) $('#gmO .btn').focus();
 else { const n = $('#gmN'); n.focus(); n.select(); }
}
function drawFin() {
 // un podium (.pd), puis les 4e et 5e ; plus loin, ta ligne s’ajoute avec ton vrai rang (petit plan : à leur place)
 const g = LF.games.find(x => x.i === G.id), all = g ? LF.top(g) : [], me = all.findIndex(x => x.u === moi), top = all.slice(0, me > 4 && G.ts < 40 ? 3 : 5).map((x, k) => [x, k]), s = G.score > 1 ? 's' : '', o = $('#gmO'), f = o.contains(document.activeElement);
 if (me > 4) top.push([all[me], me]);
 const h = `<h3>Score envoyé !</h3><p class="gin">${G.score} pizza${s} livrée${s}. Le classement s’affiche aussi au tableau.</p>${top.length ? `<ol>${top.map(([x, k]) => `<li class="${k < 3 ? 'pd' : ''}${x.u === moi ? ' me' : ''}"><b>${k + 1}</b><span class="nm">${esc(x.n)}</span><b>${x.s}</b></li>`).join('')}</ol>` : ''}<button type="button" class="btn" data-gm="close">Fermer</button></div>`;
 if (h === G.oh) return;
 // un score arrive pendant qu’on lit : pas de nouvelle entrée (.st), le focus reste
 over(`<div class="gk box${G.oh ? ' st' : ''}">` + h, !G.oh);
 if (f || !G.oh) o.querySelector('button').focus();
 G.oh = h;
}
const KEYS = {ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r', z: 'u', w: 'u', s: 'd', q: 'l', a: 'l', d: 'r'};
addEventListener('keydown', e => {
 if (!G) return;
 // (le remplissage automatique envoie des touches sans nom)
 const c = e.key || '', k = KEYS[c] || KEYS[c.toLowerCase()];
 if (c === 'Escape') { e.stopImmediatePropagation(); return; }
 if (c === 'Enter' && e.target.id === 'gmN' && !gjZ) gjEnvoi(1);
 else if (c === 'Tab') {
  // Tab tourne dans la fenêtre du jeu : la page derrière ne prend pas le focus
  const f = $$('#gm .btn,#gmN'), i = f.indexOf(document.activeElement);
  f[e.shiftKey ? (i < 1 ? f.length : i) - 1 : (i + 1) % f.length].focus();
 } else if (gjEnJeu()) { if (!k) return; G.w = k; G.tn.add(e.code); }
 // partie finie : tant que la carte dort, ni lettre ni flèche n’arrive au prénom (le prénom gardé reste sélectionné) ; les touches du jeu (l’élan)
 // la rendorment et rejoignent tn (tenues) : même réveillée, leur répétition ne s’écrit pas
 else if (!(gjZ && (k || c.length === 1)) && !(e.repeat && G.tn.has(e.code))) return;
 else if (k) { G.tn.add(e.code); gjChut(); }
 e.preventDefault();
}, true);
addEventListener('keyup', e => { if (G) G.tn.delete(e.code); }, true);
let sw;
const gcv = $('#gmC'), gjVers = (dx, dy) => Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u');
gcv.addEventListener('pointerdown', e => { if (!G) return; try { gcv.setPointerCapture(e.pointerId); } catch (_) {} sw = {x: e.clientX, y: e.clientY, moved: false}; e.preventDefault(); });
gcv.addEventListener('pointermove', e => {
 if (!sw || !G) return;
 const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
 if (Math.hypot(dx, dy) > 16) { G.w = gjVers(dx, dy); sw.x = e.clientX; sw.y = e.clientY; sw.moved = true; }
});
gcv.addEventListener('pointerup', e => {
 if (!sw || !G) return;
 // touche ou clic sur le plan : le scooter part vers ce côté-là
 if (!sw.moved) {
  const b = gcv.getBoundingClientRect(), [px, py] = ouEst(), dx = e.clientX - b.left - px * G.ts, dy = e.clientY - b.top - py * G.ts;
  if (Math.hypot(dx, dy) > G.ts * .4) G.w = gjVers(dx, dy);
 }
 sw = null;
});
gcv.addEventListener('pointercancel', () => { sw = null; });
for (const b of gjEl.pad) {
 b.addEventListener('pointerdown', e => { if (G) G.w = b.dataset.dir; b.classList.add('dn'); e.preventDefault(); });
 for (const k of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(k, () => b.classList.remove('dn'));
 b.addEventListener('click', () => { if (G) G.w = b.dataset.dir; });
}
$('#gm').addEventListener('pointerdown', gjChut);
$('#gm').addEventListener('click', e => {
 const t = e.target.closest('[data-gm],#gmQ');
 if (!t || !G || (gjZ && t.dataset.gm)) return;
 if (t.dataset.gm === 'send') gjEnvoi(1);
 else { if (gjEnJeu()) played(-1); closeGame(); }
});
// le score part une seule fois (voulu : Envoyer, Entrée) ; d’office si l’on quitte « Temps écoulé » sans l’envoyer
// (nouvelle partie, Quitter, page fermée). Toujours sous le prénom du champ (vide : Anonyme) ;
// seul l’envoi voulu le garde pour la prochaine fois (un prénom à moitié tapé ne devient pas le prénom gardé)
function gjEnvoi(voulu) {
 if (!G || G.phase !== 'fin' || G.sent) return;
 const n = $('#gmN').value.trim().slice(0, 20);
 if (voulu && n) store.set('prenom', n);
 envoi.push({v: 1, e: 'r', i: G.id, u: moi, n: n || 'Anonyme', s: G.score});
 G.sent = true;
 drawFin();
}
addEventListener('pagehide', () => gjEnvoi());
