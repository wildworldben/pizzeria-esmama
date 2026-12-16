/* ---------- mini-jeu : la tournée de Benjamin (téléphone et ordi) ---------- */
/* les règles : le plan, les maisons à livrer, les déplacements du scooter, le tram (l’affichage est dans jeu.js) */
// le plan : . rue, # immeuble, ~ l’Ill, = pont, C la cathédrale, P la pizzeria (départ) ; le tram passe sur la ligne 2
const PLAN = [
 '.........',
 '.###.#.#.',
 '.........',
 '.#.#.###.',
 '.........',
 '~~=~~~=~~',
 '.........',
 '.#.CCC.#.',
 '...CCC...',
 '.#.CCC.#.',
 '....P....'
];
const PW = 9, PH = 11, TRAM = 2, VIT = 5;
const DIRS = {u: [0, -1], r: [1, 0], d: [0, 1], l: [-1, 0]}, OPP = {u: 'd', d: 'u', l: 'r', r: 'l'}, ANG = {r: 0, d: Math.PI / 2, l: Math.PI, u: -Math.PI / 2};
const cell = (x, y) => x >= 0 && y >= 0 && x < PW && y < PH ? PLAN[y][x] : '';
const rue = (x, y) => '.=P'.includes(cell(x, y)) && cell(x, y) !== '';
// les maisons à livrer : une rue qui touche un immeuble ou la cathédrale (pas un pont, pas la pizzeria)
const PORTES = [];
for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) if (cell(x, y) === '.' && Object.values(DIRS).some(([dx, dy]) => '#C'.includes(cell(x + dx, y + dy)) && cell(x + dx, y + dy) !== '')) PORTES.push([x, y]);
const mulberry = a => () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
let G = null;
const ouEst = () => { const [dx, dy] = G.d ? DIRS[G.d] : [0, 0]; return [G.x + .5 + dx * G.prog, G.y + .5 + dy * G.prog]; };
function avance(dt) {
 // le tram fait des allers-retours sur la ligne 2 : 3 cases par seconde, 2 cases de long
 G.tram += G.tdir * 3 * dt;
 if (G.tram > PW + 1) G.tdir = -1;
 else if (G.tram < -3) G.tdir = 1;
 G.safe = Math.max(0, G.safe - dt);
 if (G.stun > 0) { G.stun -= dt; return; }
 let mv = VIT * dt;
 for (let guard = 0; mv > 0 && guard < 8; guard++) {
  if (!G.d) { if (G.w && rue(G.x + DIRS[G.w][0], G.y + DIRS[G.w][1])) G.d = G.face = G.w; else break; }
  // demi-tour au milieu d’une rue
  if (G.w === OPP[G.d] && G.prog > 0) { G.x += DIRS[G.d][0]; G.y += DIRS[G.d][1]; G.prog = 1 - G.prog; G.d = G.face = G.w; }
  const s = Math.min(mv, 1 - G.prog);
  G.prog += s;
  mv -= s;
  if (G.prog >= 1) {
   G.x += DIRS[G.d][0];
   G.y += DIRS[G.d][1];
   G.prog = 0;
   const c = G.cibles[G.k];
   if (G.x === c[0] && G.y === c[1]) { G.score = Math.min(99, G.score + 1); G.fx.push({x: G.x, y: G.y, t: 0}); G.k++; }
   // au carrefour : on tourne si la direction demandée est libre, sinon tout droit, sinon on s’arrête
   if (G.w && G.w !== G.d && rue(G.x + DIRS[G.w][0], G.y + DIRS[G.w][1])) G.d = G.face = G.w;
   else if (!rue(G.x + DIRS[G.d][0], G.y + DIRS[G.d][1])) { G.d = null; break; }
  }
 }
 // le tram touche le scooter : Benjamin est sonné 1,2 s
 const [sx, sy] = ouEst();
 if (!G.safe && Math.abs(sy - (TRAM + .5)) < .6 && sx > G.tram - .3 && sx < G.tram + 2.3) {
  G.stun = 1.2;
  G.safe = 2.4;
  G.fx.push({x: Math.floor(sx), y: Math.floor(sy), t: 0, txt: 'Aïe, le tram !'});
  if (navigator.vibrate) { try { navigator.vibrate(90); } catch (_) {} }
 }
}
