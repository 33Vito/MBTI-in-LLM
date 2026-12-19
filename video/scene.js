// MBTI in LLM: a 30-second 3D short. Every frame is a pure function of time t,
// so render.mjs can step the clock and capture frames deterministically.
import * as THREE from './vendor/three.module.min.js';

export const W = 1920, H = 1080, FPS = 30, DUR = 30;
const FONT = '"WenQuanYi Zen Hei", "Noto Sans CJK SC", sans-serif';

// ---------- small math ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, x) => a + (b - a) * x;
const easeOut = x => 1 - Math.pow(1 - x, 3);
const easeIn = x => x * x * x;
const easeInOut = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const backOut = x => { const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
function bounceOut(x) {
  const n1 = 7.5625, d1 = 2.75;
  if (x < 1 / d1) return n1 * x * x;
  if (x < 2 / d1) return n1 * (x -= 1.5 / d1) * x + 0.75;
  if (x < 2.5 / d1) return n1 * (x -= 2.25 / d1) * x + 0.9375;
  return n1 * (x -= 2.625 / d1) * x + 0.984375;
}
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---------- palette (the deck's pastels, pushed louder) ----------
const C = {
  yellow: '#f5d547', mint: '#7fd8a8', pink: '#ff8fb1', blue: '#5b8cff', paper: '#f4eedf',
  ink: '#182b37', hot: '#e0406a', night: '#0c1d3f', black: '#0b0d12', white: '#fffdf6',
};
const AGENTS = [
  { name: 'Grok', color: '#2b2d33', r1: 'INTJ', r3: 'INTP' },
  { name: 'Claude', color: '#d9774f', r1: 'INTJ', r3: 'INFP' },
  { name: 'Gemini', color: '#3f7ef0', r1: 'INTJ', r3: 'ENTP' },
  { name: 'GPT / Codex', color: '#12a37f', r1: 'INTJ', r3: '?NT?' },
];
const AX = [-4.6, -1.55, 1.55, 4.6];
// Community labels, exactly the 18 chips on slide 3 of slides/observatory.
const CHIPS = [
  ['ENTP', 'ENFP', 'ENTP', 'ENTP'],
  ['INTJ', 'ISTJ', 'INFJ', 'ENFJ', 'INTP'],
  ['INTJ', 'INFJ', 'ENTP', 'ENTP', 'INTJ'],
  ['ISTP', 'INTJ', 'INFJ', 'INFJ'],
];

// Sound cues collected while the timeline is built; music.py turns them into hits.
export const CUES = [];
const cue = (t, kind, extra = {}) => CUES.push({ t: +t.toFixed(3), kind, ...extra });

// ---------- renderer ----------
const gl = document.createElement('canvas');
gl.width = W; gl.height = H;
const renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const out = document.createElement('canvas');
out.width = W; out.height = H;
const ctx = out.getContext('2d');
export const canvas = out;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 200);

const hemi = new THREE.HemisphereLight('#ffffff', '#8c7f70', 1.4);
scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2.4);
sun.position.set(-6, 14, 9);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 50 });
sun.shadow.bias = -0.0005;
scene.add(sun);
const spot = new THREE.SpotLight('#fff3d6', 0, 30, 0.32, 0.6, 1.2);
spot.position.set(0, 12, 2);
spot.castShadow = true;
scene.add(spot);
scene.add(spot.target);

// ---------- materials & helpers ----------
const gradient = (() => {
  const d = new Uint8Array([90, 90, 90, 255, 175, 175, 175, 255, 255, 255, 255, 255]);
  const tx = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat);
  tx.minFilter = tx.magFilter = THREE.NearestFilter; tx.needsUpdate = true; return tx;
})();
const toonCache = new Map();
const toon = c => { if (!toonCache.has(c)) toonCache.set(c, new THREE.MeshToonMaterial({ color: c, gradientMap: gradient })); return toonCache.get(c); };
const INK = new THREE.MeshBasicMaterial({ color: '#111318', side: THREE.BackSide });

function shadowy(o) { o.traverse(m => { if (m.isMesh && m.material !== INK) { m.castShadow = true; m.receiveShadow = true; } }); return o; }
function tbox(w, h, d, color, ol = 0.035, mat) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat || toon(color));
  if (ol) m.add(new THREE.Mesh(new THREE.BoxGeometry(w + ol * 2, h + ol * 2, d + ol * 2), INK));
  return m;
}
function tcyl(rt, rb, h, color, ol = 0.03, seg = 24) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), toon(color));
  if (ol) m.add(new THREE.Mesh(new THREE.CylinderGeometry(rt + ol, rb + ol, h + ol * 2, seg), INK));
  return m;
}
function tsphere(r, color, ol = 0.035) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 20), toon(color));
  if (ol) m.add(new THREE.Mesh(new THREE.SphereGeometry(r + ol, 32, 20), INK));
  return m;
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; return tx;
}
function label(text, { w = 512, h = 160, fg = C.ink, bg = null, size = 96, border = 0 } = {}) {
  return canvasTex(w, h, (g) => {
    if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
    if (border) { g.lineWidth = border; g.strokeStyle = C.ink; g.strokeRect(border / 2, border / 2, w - border, h - border); }
    g.fillStyle = fg; g.font = `${size}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.strokeStyle = fg; g.lineWidth = size * 0.05; g.strokeText(text, w / 2, h / 2 + size * 0.04);
    g.fillText(text, w / 2, h / 2 + size * 0.04);
  });
}
function plane(w, h, tex, transparent = true) {
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, transparent, toneMapped: false }));
}

// ---------- the stage (scenes 1-4, 7) ----------
const stage = new THREE.Group(); scene.add(stage);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: 0.22 }));
floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

const LETTERS = 'INTJEFSP?'.split('');
const flapTex = {};
for (const L of [...LETTERS, '']) {
  flapTex[L] = canvasTex(160, 208, (g, w, h) => {
    g.fillStyle = '#16181d'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#20232a'; g.fillRect(0, 0, w, h / 2);
    g.fillStyle = '#fffdf6'; g.font = `170px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(L, w / 2, h / 2 + 10);
    g.fillStyle = '#000'; g.fillRect(0, h / 2 - 3, w, 6);
  });
}
const screenTex = {
  on: canvasTex(256, 180, (g, w, h) => { g.fillStyle = '#0f1a14'; g.fillRect(0, 0, w, h); g.fillStyle = '#5dff9b'; g.font = `110px ${FONT}`; g.textBaseline = 'middle'; g.fillText('>_', 34, h / 2 + 6); }),
  blink: canvasTex(256, 180, (g, w, h) => { g.fillStyle = '#0f1a14'; g.fillRect(0, 0, w, h); g.fillStyle = '#5dff9b'; g.font = `110px ${FONT}`; g.textBaseline = 'middle'; g.fillText('>', 34, h / 2 + 6); }),
  off: canvasTex(256, 180, (g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h); }),
  noise: canvasTex(256, 180, (g, w, h) => { const r = rng(7); for (let y = 0; y < h; y += 4) for (let x = 0; x < w; x += 4) { const v = r() * 255 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, y, 4, 4); } }),
};

function makeChair() {
  const g = new THREE.Group();
  const dark = '#3a3f4a';
  const seat = tbox(1.35, 0.18, 1.25, dark); seat.position.y = 1.05; g.add(seat);
  const back = tbox(1.3, 1.45, 0.16, dark); back.position.set(0, 1.85, -0.58); back.rotation.x = -0.08; g.add(back);
  const pole = tcyl(0.07, 0.07, 0.8, '#9aa0aa'); pole.position.y = 0.6; g.add(pole);
  for (let i = 0; i < 5; i++) {
    const leg = tbox(0.62, 0.08, 0.12, '#9aa0aa', 0.025); const a = (i / 5) * Math.PI * 2;
    leg.position.set(Math.cos(a) * 0.3, 0.17, Math.sin(a) * 0.3); leg.rotation.y = -a; g.add(leg);
    const wheel = tsphere(0.08, '#22252b', 0.02); wheel.position.set(Math.cos(a) * 0.6, 0.08, Math.sin(a) * 0.6); g.add(wheel);
  }
  return shadowy(g);
}
function makeSuit(color) {
  const g = new THREE.Group();
  const torso = tbox(1.05, 1.15, 0.62, color); torso.position.y = 0.58; g.add(torso);
  const shirt = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-0.26, 1.16, 0.315), new THREE.Vector3(0.26, 1.16, 0.315), new THREE.Vector3(0, 0.45, 0.315)]), toon('#fffdf6'));
  shirt.geometry.computeVertexNormals(); g.add(shirt);
  const tie = tbox(0.11, 0.5, 0.04, C.hot, 0.015); tie.position.set(0, 0.86, 0.33); g.add(tie);
  for (const s of [-1, 1]) {
    const arm = tbox(0.26, 0.95, 0.3, color); arm.position.set(s * 0.68, 0.62, 0.12); arm.rotation.z = s * 0.12; arm.rotation.x = -0.5; g.add(arm);
    const hand = tsphere(0.13, '#f1c9a5', 0.025); hand.position.set(s * 0.74, 0.2, 0.42); g.add(hand);
  }
  for (const s of [-1, 1]) { const leg = tbox(0.34, 0.26, 0.95, '#23262d'); leg.position.set(s * 0.25, 0.02, 0.4); g.add(leg); }
  const neck = tcyl(0.1, 0.12, 0.2, '#2a2d33', 0.02); neck.position.y = 1.25; g.add(neck);
  const head = new THREE.Group(); head.position.y = 1.72; g.add(head);
  const mon = tbox(1.05, 0.78, 0.18, '#e8e4da'); head.add(mon);
  const scr = plane(0.9, 0.62, screenTex.on, false); scr.position.z = 0.096; head.add(scr);
  g.userData = { head, scr };
  return shadowy(g);
}
function makeFlaps() {
  const g = new THREE.Group(); const tiles = [];
  for (let i = 0; i < 4; i++) {
    const tile = new THREE.Group();
    const body = tbox(0.6, 0.78, 0.12, '#16181d', 0.03); tile.add(body);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.74), new THREE.MeshBasicMaterial({ map: flapTex[''], toneMapped: false }));
    face.position.z = 0.065; tile.add(face);
    tile.position.x = (i - 1.5) * 0.68; g.add(tile); tiles.push({ tile, face });
  }
  g.userData.tiles = tiles; return shadowy(g);
}
const plateTex = AGENTS.map(a => label(a.name, { w: 640, h: 150, fg: '#fffdf6', bg: a.color, size: 92 }));
const cast = AGENTS.map((a, i) => {
  const root = new THREE.Group(); root.position.x = AX[i]; stage.add(root);
  const chair = makeChair(); root.add(chair);
  const suit = makeSuit(a.color); suit.position.y = 1.2; root.add(suit);
  const flaps = makeFlaps(); flaps.position.y = 3.95; root.add(flaps);
  const plate = plane(1.5, 0.35, plateTex[i], false); plate.position.set(0, 0.62, 0.9); root.add(plate);
  return { root, chair, suit, flaps, plate };
});

// split-flap schedules: per tile, a sorted list of [time, letter]
function buildFlapSchedules() {
  const r = rng(42);
  return AGENTS.map((a, ai) => [0, 1, 2, 3].map(si => {
    const s = [[0, '']];
    // round 1: shuffle, then land on INTJ, one board after another on the beat
    const land = 5.0 + ai * 0.5 + si * 0.11;
    for (let tt = 4.15 + ai * 0.08; tt < land; tt += 0.1) s.push([tt, LETTERS[(r() * 8) | 0]]);
    s.push([land, a.r1[si]]);
    if (si === 3) cue(land, 'flapland', { agent: ai });
    // round 3: the boards rewrite themselves after the suits leave
    const r3 = 14.6 + ai * 0.32 + si * 0.07;
    if (a.r3[si] !== a.r1[si] || si === 3) {
      for (let k = 0; k < 4; k++) s.push([r3 - 0.36 + k * 0.09, LETTERS[(r() * 8) | 0]]);
      s.push([r3, a.r3[si]]);
    }
    return s;
  }));
}
const flapSched = buildFlapSchedules();
for (let tt = 4.15; tt < 6.6; tt += 0.1) cue(tt, 'flap');
for (let tt = 14.2; tt < 15.8; tt += 0.09) cue(tt, 'flap');
function flapState(list, t) {
  let idx = 0; while (idx + 1 < list.length && list[idx + 1][0] <= t) idx++;
  const [t0, L] = list[idx]; const prev = idx > 0 ? list[idx - 1][1] : '';
  const p = clamp((t - t0) / 0.085);
  return { letter: p < 0.5 ? prev : L, sy: Math.max(0.04, Math.abs(Math.cos(p * Math.PI))) };
}

// community chips (scene 3)
const chipTex = {};
const chips = [];
{
  const r = rng(9); let order = [];
  CHIPS.forEach((list, ai) => list.forEach((L, k) => order.push({ ai, k, L })));
  order.sort(() => r() - 0.5);
  // Claude's fifth lands last, for the punchline
  order = order.filter(o => !(o.ai === 1 && o.k === 4)).concat(order.filter(o => o.ai === 1 && o.k === 4));
  order.forEach((o, n) => {
    const key = o.L;
    if (!chipTex[key]) chipTex[key] = label(key, { w: 420, h: 150, fg: C.ink, bg: '#fffdf6', size: 112, border: 10 });
    const m = new THREE.Group();
    const body = tbox(1.22, 0.44, 0.1, '#fffdf6', 0.03); m.add(body);
    const face = plane(1.18, 0.42, chipTex[key], false); face.position.z = 0.055; m.add(face);
    const stripe = tbox(0.08, 0.44, 0.11, AGENTS[o.ai].color, 0); stripe.position.x = -0.57; m.add(stripe);
    shadowy(m); stage.add(m);
    chips.push({ m, ai: o.ai, k: o.k, t0: 8.2 + n * 0.135, spin: (r() - 0.5) * 9, tilt: (r() - 0.5) * 0.22, dx: (r() - 0.5) * 3, out: (r() - 0.5) * 30 });
  });
  chips.forEach(c => { const yT = 0.3 + c.k * 0.5; c.land = c.t0 + Math.sqrt((2 * (9 - yT)) / 32); cue(c.land, 'chip', { agent: c.ai }); });
}

// fallen J tiles (scene 4)
const fallenJ = cast.map((c, i) => {
  const m = makeFlaps(); m.userData.tiles.forEach((t, k) => { t.tile.visible = k === 3; t.face.material.map = flapTex.J; });
  stage.add(m); return m;
});

// ---------- scene 5: paper cut-outs ----------
const paper = new THREE.Group(); scene.add(paper);
function cutout(color, scale = 1) {
  const g = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(-0.55, 0); shape.lineTo(0.55, 0); shape.quadraticCurveTo(0.62, 1.0, 0.3, 1.15); shape.lineTo(-0.3, 1.15); shape.quadraticCurveTo(-0.62, 1.0, -0.55, 0);
  const ex = { depth: 0.08, bevelEnabled: false };
  const back = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, ex), toon('#fffdf6')); back.scale.set(1.12, 1.08, 1); back.position.set(0, -0.04, -0.04);
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, ex), toon(color));
  const headB = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 40), toon('#fffdf6')); headB.rotation.x = Math.PI / 2; headB.position.set(0, 1.6, 0.0);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.08, 40), toon(color)); head.rotation.x = Math.PI / 2; head.position.set(0, 1.6, 0.05);
  const eyes = new THREE.Group();
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 16), toon('#111318')); e.rotation.x = Math.PI / 2; e.position.set(s * 0.13, 1.64, 0.11); eyes.add(e); }
  g.add(back, body, headB, head, eyes);
  g.scale.setScalar(scale); g.userData = { body, head, eyes };
  return shadowy(g);
}
const blob = cutout('#9aa3ad', 1.6); paper.add(blob);
const bubbleTex = label('从哪儿下手？', { w: 720, h: 200, fg: C.ink, bg: '#fffdf6', size: 104, border: 12 });
const bubble = plane(2.6, 0.72, bubbleTex, false); paper.add(bubble);
const blobTag = plane(2.6, 0.58, label('一个全能 AI', { w: 720, h: 160, fg: '#fffdf6', bg: C.ink, size: 92 }), false); paper.add(blobTag);
const ROLES = [['评论员', C.hot], ['设计师', '#7a5cff'], ['点子库', '#f2a516'], ['测试员', '#12a37f']];
const roles = ROLES.map(([name, color], i) => {
  const fig = cutout(color, 1.05); paper.add(fig);
  const sign = plane(1.7, 0.5, label(name, { w: 560, h: 165, fg: '#fffdf6', bg: color, size: 104 }), false); fig.add(sign); sign.position.set(0, 2.45, 0.1);
  const lamp = tsphere(0.2, '#5be08a', 0.03); lamp.position.set(0.62, 2.45, 0.15); fig.add(lamp);
  return { fig, sign, lamp };
});
const lampRed = toon('#ff3b3b'), lampGreen = toon('#5be08a');
const PX = [-4.5, -1.5, 1.5, 4.5];

// ---------- scene 6: blueprint ----------
const blue = new THREE.Group(); scene.add(blue);
const grid = new THREE.GridHelper(120, 120, '#9cc2ff', '#4a74c2'); grid.material.transparent = true; grid.material.opacity = 0.35; blue.add(grid);
const wire = (c = '#cfe2ff') => new THREE.MeshBasicMaterial({ color: c, wireframe: true, transparent: true, opacity: 0.9 });
const solidGlow = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
function blueLabel(text, w = 3.4) { return plane(w, w * 0.25, label(text, { w: 800, h: 200, fg: '#eaf2ff', size: 104 })); }
const pedestals = [];
{
  const names = [['以角色为中心', '一位队友'], ['以规格为中心', '一份文档'], ['以流程为中心', '一张流程图']];
  names.forEach(([a, b], i) => {
    const g = new THREE.Group(); g.position.x = (i - 1) * 5.2; blue.add(g);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.6, 0.6, 8), wire()); ped.position.y = 0.3; g.add(ped);
    let icon;
    if (i === 0) { icon = new THREE.Group(); const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.75, 1.3, 8), wire('#ffd34d')); b1.position.y = 0.65; const h1 = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 1), wire('#ffd34d')); h1.position.y = 1.75; icon.add(b1, h1); }
    else if (i === 1) { icon = new THREE.Group(); for (let k = 0; k < 3; k++) { const s = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.7, 0.04), wire('#ff9ec0')); s.position.set(k * 0.12, 1.1 + k * 0.05, -k * 0.2); s.rotation.z = (k - 1) * 0.08; icon.add(s); } }
    else { icon = new THREE.Group(); const pts = [[-0.8, 0.6], [0, 1.6], [0.8, 0.6], [0, 2.4]]; pts.forEach(([x, y]) => { const n = new THREE.Mesh(new THREE.OctahedronGeometry(0.25), wire('#7dffc2')); n.position.set(x, y, 0); icon.add(n); }); const lg = new THREE.BufferGeometry().setFromPoints([[-0.8, 0.6], [0, 1.6], [0.8, 0.6], [0, 1.6], [0, 2.4]].map(([x, y]) => new THREE.Vector3(x, y, 0))); icon.add(new THREE.Line(lg, new THREE.LineBasicMaterial({ color: '#7dffc2' }))); }
    icon.position.y = 0.6; g.add(icon);
    const l1 = blueLabel(a, 3.4); l1.position.set(0, -0.55, 1.7); g.add(l1);
    const l2 = blueLabel(b, 2.6); l2.position.set(0, -1.25, 1.7); l2.material.opacity = 0.75; g.add(l2);
    pedestals.push({ g, icon });
  });
}
// the arena pipeline, 22 units to the right
const pipe = new THREE.Group(); pipe.position.x = 22; blue.add(pipe);
const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 13, 8), solidGlow('#9cc2ff')); tube.rotation.z = Math.PI / 2; tube.position.y = 0.9; pipe.add(tube);
const stations = [];
[['01', '各自交稿'], ['02', '另请评委'], ['03', '由人拍板']].forEach(([n, s], i) => {
  const g = new THREE.Group(); g.position.x = (i - 1) * 5.2; pipe.add(g);
  const box = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.8, 2.2), wire(i === 2 ? '#ff9ec0' : '#cfe2ff')); box.position.y = 0.9; g.add(box);
  const l = blueLabel(`${n} ${s}`, 3.6); l.position.set(0, -0.6, 1.8); g.add(l);
  stations.push(g);
});
const drafts = [0, 1, 2, 3].map(i => { const d = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.66, 0.03), solidGlow(AGENTS[i].color === '#2b2d33' ? '#e8e8e8' : AGENTS[i].color)); pipe.add(d); return d; });
const button = new THREE.Group(); button.position.set(5.2, 0, 0); pipe.add(button);
const btnBase = tcyl(0.95, 1.05, 0.35, '#2a2f3a'); btnBase.position.y = 0.18; button.add(btnBase);
const btnCap = tcyl(0.75, 0.75, 0.32, C.hot); btnCap.position.y = 0.5; button.add(btnCap);
const stamp = new THREE.Group(); pipe.add(stamp); stamp.position.set(5.2, 6, 0);
{ const handle = tcyl(0.25, 0.3, 1.2, '#c99a5b'); handle.position.y = 1.0; const knob = tsphere(0.42, '#c99a5b'); knob.position.y = 1.8; const pad = tbox(1.8, 0.35, 1.1, '#2a2f3a'); stamp.add(handle, knob, pad); shadowy(stamp); }
const yesTex = label('YES', { w: 600, h: 260, fg: C.hot, size: 230, border: 0 });
const yes = plane(3.0, 1.3, yesTex); yes.rotation.x = -Math.PI / 2; yes.position.set(5.2, 0.37, 1.9); pipe.add(yes);

// ---------- scene 7: one chair under a spotlight ----------
const lone = makeChair(); lone.position.set(0, 0, 0); scene.add(lone);

// ---------- timeline ----------
// cuts land on bar lines (120 bpm, one bar = 2 s)
const CUTS = [4, 8, 12, 18, 24, 28];
const BG = [
  [0, C.yellow], [4, C.mint], [8, C.pink], [12, C.blue], [18, C.paper], [24, C.night], [28, C.black],
];
function bgAt(t) { let c = BG[0][1]; for (const [tt, col] of BG) if (t >= tt) c = col; return c; }
cue(0.0, 'intro'); cue(1.0, 'drop', { agent: 0 }); cue(1.25, 'drop', { agent: 1 }); cue(1.5, 'drop', { agent: 2 }); cue(1.75, 'drop', { agent: 3 });
cue(2.6, 'stamp'); cue(12.0, 'riser'); cue(13.3, 'impact'); cue(16.6, 'stamp'); cue(20.2, 'pop'); cue(22.5, 'fail');
cue(25.6, 'whoosh'); cue(27.25, 'press'); cue(28.0, 'final');
CUTS.forEach(c => cue(c, 'cut'));

function camAt(t) {
  // returns [pos, target, fov]
  if (t < 4) { const p = easeInOut(seg(t, 0, 4)); return [[lerp(-3, 1.2, p), lerp(4.2, 3.3, p), lerp(16, 13.5, p)], [0, 2.0, 0], 38]; }
  if (t < 8) { const p = easeInOut(seg(t, 4, 8)); return [[lerp(5, -4, p), lerp(3.6, 4.4, p), lerp(11.5, 12.5, p)], [0, 2.95, 0], 40]; }
  if (t < 12) { const p = easeOut(seg(t, 8, 12)); return [[lerp(-1, 1, p), lerp(7.5, 5.8, p), lerp(14.5, 13.5, p)], [0, 1.4, 0.8], 40]; }
  if (t < 18) {
    const p = seg(t, 12, 18); const shake = t > 13.3 && t < 14.1 ? Math.sin(t * 90) * 0.18 * (1 - seg(t, 13.3, 14.1)) : 0;
    return [[lerp(-2.5, 2, easeInOut(p)) + shake, lerp(2.4, 3.6, p), lerp(12, 13.5, p)], [0, 2.6 + shake * 0.5, 0], lerp(42, 38, p)];
  }
  if (t < 24) { const p = easeInOut(seg(t, 18, 24)); return [[lerp(-1.5, 1.5, p), 2.4, lerp(12.5, 11.5, p)], [0, 1.5, 0], 40]; }
  if (t < 28) {
    const a = easeInOut(seg(t, 25.4, 26.3)); const p = seg(t, 24, 28);
    return [[lerp(lerp(-3, 2, p), 22 + lerp(-1, 1.5, p), a), lerp(6.5, 5.2, p), lerp(13, 11, p)], [lerp(0, 22, a), 1.0, 0], 42];
  }
  const p = easeOut(seg(t, 28, 30)); return [[lerp(4.2, 2.2, p), lerp(2.4, 2.1, p), lerp(9.6, 8.6, p)], [0, 0.95, 0], 36];
}

function updateWorld(t) {
  scene.background = new THREE.Color(bgAt(t));
  const inStage = t < 18; const inPaper = t >= 18 && t < 24; const inBlue = t >= 24 && t < 28; const inEnd = t >= 28;
  stage.visible = inStage; paper.visible = inPaper; blue.visible = inBlue; lone.visible = inEnd;
  floor.visible = !inBlue; floor.material.opacity = inEnd ? 0.5 : 0.22;
  hemi.intensity = inEnd ? 0.05 : 1.4; sun.intensity = inEnd ? 0 : 2.4; spot.intensity = inEnd ? 260 * easeOut(seg(t, 28.05, 28.5)) : 0;

  const [p, tg, fov] = camAt(t);
  camera.position.set(...p); camera.lookAt(...tg); camera.fov = fov; camera.updateProjectionMatrix();

  if (inStage) {
    cast.forEach((c, i) => {
      // scene 1: chairs drop in with a bounce, suits follow
      const td = 0.15 + i * 0.25; const dp = seg(t, td, td + 0.9);
      c.root.position.y = (1 - bounceOut(dp)) * 9;
      const ts = 1.0 + i * 0.25; const sp = seg(t, ts, ts + 0.7);
      let suitY = 1.2 + (1 - bounceOut(sp)) * 7, suitRx = 0, suitRz = 0, suitS = 1;
      // scene 4: the suit flies off; the chair stays
      const tf = 13.3 + i * 0.08;
      if (t > tf) { const f = t - tf; suitY += 14 * f + 10 * f * f; suitRz = (i % 2 ? 1 : -1) * f * 5; suitRx = f * 3; }
      c.suit.position.y = suitY; c.suit.rotation.set(suitRx, Math.sin(t * 1.3 + i) * 0.05, suitRz); c.suit.scale.setScalar(suitS);
      c.suit.visible = t < tf + 1.2;
      // monitor face: cursor blinks; glitches just before the suits leave
      const { scr, head } = c.suit.userData;
      scr.material.map = t > 12.6 && t < tf ? (Math.floor(t * 20 + i) % 3 === 0 ? screenTex.off : screenTex.noise) : (Math.floor(t * 2.4 + i * 0.5) % 2 ? screenTex.blink : screenTex.on);
      head.rotation.z = Math.sin(t * 2 + i * 1.7) * 0.05;
      // round 1 nod on landing
      const land = 5.0 + i * 0.5 + 0.33; const nod = seg(t, land, land + 0.35); head.rotation.x = Math.sin(nod * Math.PI) * 0.25;

      // flaps: visible in 1-2 and 4, tucked away in 3
      const hide = seg(t, 7.8, 8.15) * (1 - seg(t, 12.0, 12.4));
      const appear = backOut(seg(t, 3.4 + i * 0.1, 3.9 + i * 0.1));
      c.flaps.scale.setScalar(Math.max(0.001, appear * (1 - hide)));
      c.flaps.position.y = 3.95 + Math.sin(t * 1.6 + i) * 0.04 - (t > 13.3 ? 1.2 * easeInOut(seg(t, 13.6, 14.4)) : 0);
      c.flaps.userData.tiles.forEach((tile, si) => {
        const st = flapState(flapSched[i][si], t);
        tile.face.material.map = flapTex[st.letter] || flapTex[''];
        tile.tile.scale.y = st.sy;
        // the J tile drops off before the new fourth letter arrives
        if (si === 3) tile.tile.visible = !(t > 13.55 + i * 0.12 && t < 14.6 + i * 0.32 + 0.21 - 0.36);
      });
      // fallen J
      const fj = fallenJ[i]; const tj = 13.55 + i * 0.12;
      fj.visible = t > tj && t < 17.9;
      if (fj.visible) {
        const f = t - tj; const fy0 = 3.95 - 1.2 * easeInOut(seg(t, 13.6, 14.4)); const fall = Math.min(1, f / 0.55);
        fj.position.set(AX[i] + 1.02 + f * 0.4 * (fall < 1 ? 1 : 0) + (fall >= 1 ? 0.22 : 0), Math.max(0.06, fy0 - 0.5 * 26 * f * f), 0.5 + Math.min(f, 0.55) * 1.5);
        fj.rotation.set(fall < 1 ? f * 7 : -1.15, 0, fall < 1 ? f * 4 : 0.4 + i * 0.3);
        if (fall >= 1) { const lb = f - 0.55; fj.position.y = 0.06 + Math.abs(Math.sin(lb * 14)) * 0.35 * Math.exp(-lb * 7); }
      }
    });
    // community chips
    chips.forEach(c => {
      const yT = 0.3 + c.k * 0.5; const x0 = AX[c.ai];
      c.m.visible = t > c.t0 && t < 12.6;
      if (!c.m.visible) return;
      const tau = t - c.t0; let y, rz, x = x0, z = 1.55;
      if (t < c.land) { y = 9 - 16 * tau * tau; rz = c.spin * (c.land - t); x = x0 + c.dx * (c.land - t) / (c.land - c.t0); }
      else { const lb = t - c.land; y = yT + Math.abs(Math.sin(lb * 16)) * 0.28 * Math.exp(-lb * 8); rz = c.tilt * (1 - Math.exp(-lb * 6)); }
      if (t > 12.0) { const f = t - 12.0; x += c.out * f; y += 8 * f; rz += c.spin * f; }
      c.m.position.set(x, y, z); c.m.rotation.set(-0.15, 0, rz);
    });
  }

  if (inPaper) {
    // 18-20.2: one grey all-purpose assistant; 20.2: it pops into four roles; 22.5: one fails, only it dims
    const lt = t - 18; const inB = backOut(seg(t, 18.05, 18.6));
    const split = seg(t, 20.15, 20.35);
    blob.visible = t < 20.35; blob.scale.setScalar(1.6 * Math.max(0.001, inB) * (1 + split * 0.5));
    blob.position.set(0, 0, 0); blob.rotation.y = Math.sin(lt * 3) * 0.15;
    blob.userData.head.position.y = 1.6 + Math.sin(lt * 6) * 0.03;
    const bub = backOut(seg(t, 18.5, 18.9));
    bubble.visible = blobTag.visible = t < 20.2; bubble.scale.setScalar(Math.max(0.001, bub)); bubble.position.set(2.6, 3.75 + Math.sin(lt * 4) * 0.06, 0.3);
    blobTag.scale.setScalar(Math.max(0.001, inB)); blobTag.position.set(0, -0.55, 0.9);
    roles.forEach((r, i) => {
      const sp = seg(t, 20.2 + i * 0.06, 20.75 + i * 0.06);
      r.fig.visible = t >= 20.2;
      const e = backOut(sp);
      r.fig.position.set(lerp(0, PX[i], e), Math.sin(Math.PI * sp) * 1.6, 0);
      r.fig.scale.setScalar(Math.max(0.001, lerp(0.3, 1.05, e)));
      r.fig.rotation.y = (1 - e) * 4;
      const fail = i === 2 && t > 22.5;
      r.lamp.material = fail ? lampRed : lampGreen;
      const wob = fail ? Math.sin((t - 22.5) * 40) * 0.12 * Math.exp(-(t - 22.5) * 3) : Math.sin(t * 3 + i) * 0.03;
      r.fig.rotation.z = wob;
      r.fig.userData.body.material = fail ? toon('#bdb6aa') : toon(ROLES[i][1]);
      r.fig.userData.head.material = fail ? toon('#bdb6aa') : toon(ROLES[i][1]);
      r.fig.position.y += fail ? -0.25 * easeOut(seg(t, 22.5, 22.9)) : Math.abs(Math.sin(t * 4 + i)) * 0.06 * seg(t, 20.8, 21.2);
    });
  }

  if (inBlue) {
    pedestals.forEach((p, i) => {
      const a = backOut(seg(t, 24.1 + i * 0.18, 24.6 + i * 0.18));
      p.g.scale.setScalar(Math.max(0.001, a)); p.icon.rotation.y = t * 1.2 + i;
    });
    drafts.forEach((d, i) => {
      // four drafts travel the line; only one gets the stamp
      const f = seg(t, 25.9 + i * 0.12, 27.0 + i * 0.05);
      const x = lerp(-6.5, i === 1 ? 5.2 : 0.2, easeInOut(f));
      d.position.set(x + (i - 1.5) * 0.15 * (1 - f), 1.5 + (i - 1.5) * 0.55 * (1 - f) + Math.sin(t * 5 + i) * 0.05, (i - 1.5) * 0.5 * (1 - f));
      d.rotation.y = t * 2 + i; d.visible = t > 25.9;
      if (i !== 1 && f >= 1) d.position.y = 1.5 + (i - 1.5) * 0.6;
    });
    const sd = seg(t, 26.95, 27.25); const su = seg(t, 27.45, 27.9);
    stamp.position.y = lerp(6, 0.85, easeIn(sd)) + lerp(0, 5, easeIn(su));
    btnCap.position.y = 0.5 - 0.18 * (sd >= 1 && su < 1 ? 1 : 0);
    yes.visible = t > 27.25; yes.scale.setScalar(t > 27.25 ? backOut(seg(t, 27.25, 27.45)) * 1.0 + 0.001 : 0.001);
  }

  if (inEnd) {
    lone.rotation.y = lerp(-0.6, -0.2, easeOut(seg(t, 28, 30)));
    spot.position.set(0.5, 9, 2.5); spot.target.position.set(0, 1, 0);
  }
}

// ---------- 2D overlay: captions, stamps, glitch, grain ----------
const grain = (() => {
  const c = document.createElement('canvas'); c.width = 480; c.height = 270; const g = c.getContext('2d'); const r = rng(3);
  const img = g.createImageData(480, 270);
  for (let i = 0; i < img.data.length; i += 4) { const v = 110 + r() * 145; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
  g.putImageData(img, 0, 0); return c;
})();
const halftone = (() => {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  g.fillStyle = 'rgba(24,43,55,0.10)';
  for (let y = 0; y < H; y += 22) for (let x = (y / 22) % 2 ? 11 : 0; x < W; x += 22) { const rr = 1.2 + 4.2 * (y / H); g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fill(); }
  return c;
})();

function font(px) { return `${px}px ${FONT}`; }
function boldText(g, s, x, y, px, fill, stroke = null, sw = 0) {
  g.font = font(px);
  if (stroke) { g.lineJoin = 'round'; g.lineWidth = sw; g.strokeStyle = stroke; g.strokeText(s, x, y); }
  g.lineWidth = px * 0.045; g.strokeStyle = fill; g.strokeText(s, x, y); g.fillStyle = fill; g.fillText(s, x, y);
}
// neo-brutalist caption card, bottom-left
function caption(g, t, t0, t1, lines, tag, opt = {}) {
  if (t < t0 || t > t1) return;
  const inp = easeOut(seg(t, t0, t0 + 0.25)), outp = easeIn(seg(t, t1 - 0.2, t1));
  const px = opt.px || 64; const pad = 34;
  g.font = font(px);
  const w = Math.max(...lines.map(l => g.measureText(l).width)) + pad * 2; const h = lines.length * px * 1.28 + pad * 1.6;
  const x = (opt.x ?? 90) + (1 - inp) * -60 - outp * 80; const y = (opt.y ?? (H - 90 - h));
  g.save(); g.globalAlpha = inp * (1 - outp);
  g.fillStyle = C.ink; g.fillRect(x + 14, y + 14, w, h);
  g.fillStyle = opt.bg || C.white; g.fillRect(x, y, w, h);
  g.lineWidth = 6; g.strokeStyle = C.ink; g.strokeRect(x, y, w, h);
  g.textBaseline = 'top';
  lines.forEach((l, i) => {
    // typewriter reveal
    const chars = Math.floor(l.length * clamp((t - t0 - 0.08 - i * 0.18) / Math.max(0.35, l.length * 0.03)));
    boldText(g, l.slice(0, chars), x + pad, y + pad * 0.8 + i * px * 1.28, px, opt.fg || C.ink);
  });
  if (tag) {
    g.font = font(30); const tw = g.measureText(tag).width + 28;
    g.fillStyle = opt.tagBg || C.hot; g.fillRect(x, y - 46, tw, 46);
    g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText(tag, x + 14, y - 22);
  }
  g.restore();
}
function stampText(g, t, t0, t1, s, x, y, px, color, rot = -0.08, sub) {
  if (t < t0 || t > t1) return;
  const a = seg(t, t0, t0 + 0.18); const sc = lerp(2.4, 1, easeOut(a)); const fade = 1 - seg(t, t1 - 0.2, t1);
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = a * fade;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  boldText(g, s, 8, 8, px, C.ink); boldText(g, s, 0, 0, px, color, C.ink, px * 0.12);
  if (sub) { g.font = font(px * 0.28); g.fillStyle = C.ink; g.fillText(sub, 0, px * 0.72); }
  g.restore();
}
function chipTag(g, s, x, y, bg) { g.font = font(28); const w = g.measureText(s).width + 26; g.fillStyle = bg; g.fillRect(x, y, w, 42); g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillText(s, x + 13, y + 22); }

function overlay(t) {
  const g = ctx;
  // halftone + grain: the printed-paper look over the toy stage
  if (t < 24) { g.globalCompositeOperation = 'multiply'; g.globalAlpha = 1; g.drawImage(halftone, 0, 0); g.globalCompositeOperation = 'source-over'; }
  g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = t >= 24 && t < 28 ? 0.12 : 0.22;
  const ox = (Math.floor(t * 12) * 97) % 200, oy = (Math.floor(t * 12) * 53) % 120; g.drawImage(grain, -ox, -oy, W + 400, H + 240); g.restore();

  // chrome: timecode + act marker, like the deck header
  g.save(); g.textBaseline = 'top'; g.textAlign = 'left';
  const act = t < 4 ? '序 · 谁穿上了这身西装？' : t < 18 ? '第一幕 · 它们怎么称呼自己' : t < 24 ? '第二幕 · 标签不准，为何有用' : t < 28 ? '第三幕 · 工作交到哪儿' : '';
  const dark = t >= 24;
  g.font = font(30); g.fillStyle = dark ? '#eaf2ff' : C.ink; g.fillText(act, 90, 54);
  g.textAlign = 'right'; g.fillText(`MBTI in LLM  00:${String(Math.floor(t)).padStart(2, '0')}`, W - 90, 54);
  g.fillStyle = dark ? '#eaf2ff' : C.ink; g.fillRect(90, 98, (W - 180) * (t / DUR), 6);
  g.restore();

  // ---- scene 1
  stampText(g, t, 2.55, 3.95, '谁穿上了这身西装？', W / 2, 250, 120, C.white, -0.04);
  // ---- scene 2
  caption(g, t, 4.3, 7.9, ['四个编程助手，同一个问题：', '四个都选了 INTJ，信心都是中等。'], 'SELF-REPORT 自述 · 第一轮');
  stampText(g, t, 6.6, 7.9, '4 / 4 INTJ', W - 420, 300, 110, C.yellow, 0.08);
  // ---- scene 3
  caption(g, t, 8.25, 11.9, ['网上从来没统一过：', '9 位作者贴了 18 个标签。'], 'SOURCED 社区说法', { bg: C.white });
  stampText(g, t, 10.75, 11.9, 'Claude ×5 种', W - 430, 280, 104, C.pink, 0.07, '光 Claude 就集齐了五种人格');
  // ---- scene 4
  caption(g, t, 12.2, 13.25, ['第三轮：假如再也不用写代码呢？'], 'SELF-REPORT 自述 · 第三轮');
  if (t > 13.3 && t < 13.5) { g.fillStyle = `rgba(255,255,255,${0.85 * (1 - seg(t, 13.3, 13.5))})`; g.fillRect(0, 0, W, H); }
  caption(g, t, 15.0, 17.95, ['“所以，INTJ 不成立。', '那是编程环境穿上了西装。”'], 'SELF-REPORT · Gemini 第三轮原话（中译）', { px: 60, bg: C.yellow });
  stampText(g, t, 16.6, 17.95, 'J  0 / 4', W - 380, 270, 130, C.hot, -0.1, '“爱收尾”这个字母，四份自述里全掉了');
  // ---- scene 5
  caption(g, t, 18.4, 20.1, ['标签不准，就没用了吗？'], 'OUR READ 我们的看法');
  caption(g, t, 20.5, 22.3, ['有了名字，Tony 知道从哪儿下手了。'], 'TONY 的经验 · 我们的转述', { tagBg: '#7a5cff' });
  caption(g, t, 22.6, 23.95, ['分开认人，也分开信任：', '一个出错，只扣它一个的分。'], 'SOURCED Lopez 等 · Ergonomics 2022 · N=82', { tagBg: '#12a37f' });
  if (t > 22.5 && t < 23.95) { g.save(); g.globalAlpha = seg(t, 22.5, 22.7); chipTag(g, '信任 ↓', W / 2 + 330, 250, '#ff3b3b'); chipTag(g, '信任 ✓', W / 2 - 860, 250, '#12a37f'); g.restore(); }
  // ---- scene 6
  caption(g, t, 24.3, 25.7, ['工作到底交到哪儿？'], 'OURS 我们的分类', { bg: '#eaf2ff', y: 170 });
  caption(g, t, 26.0, 27.95, ['凭印象开个头，按职责交好活，', '最后还得人点头。'], 'OURS 结论', { bg: '#eaf2ff', tagBg: C.hot, y: 170 });
  // ---- scene 7
  if (t >= 28) {
    const a = easeOut(seg(t, 28.25, 28.75));
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle';
    boldText(g, 'MBTI 连问三遍，', W / 2, H - 250, 76, '#fffdf6');
    boldText(g, '测出来的多半是那把椅子。', W / 2, H - 150, 76, C.yellow);
    g.font = font(28); g.fillStyle = '#9aa3ad'; g.fillText('MBTI in LLM · 谁穿上了这身西装？', W / 2, 150);
    g.restore();
  }
}

function composite(t) {
  // glitch at each cut: slice shifts + RGB split for ~0.22 s
  let gk = 0; for (const c of CUTS) { const d = t - c; if (d >= -0.06 && d < 0.22) gk = Math.max(gk, 1 - Math.abs(d - 0.03) / 0.22); }
  if (t > 12.6 && t < 13.3) gk = Math.max(gk, 0.35 * (Math.floor(t * 15) % 2));
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  if (gk <= 0) { ctx.drawImage(gl, 0, 0); return; }
  const r = rng(Math.floor(t * 60) + 11);
  ctx.drawImage(gl, 0, 0);
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.35 * gk;
  ctx.drawImage(gl, 18 * gk, 0); ctx.drawImage(gl, -18 * gk, 0);
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
  const n = 6 + (r() * 6 | 0);
  for (let i = 0; i < n; i++) { const y = r() * H, h = 10 + r() * 80, dx = (r() - 0.5) * 160 * gk; ctx.drawImage(gl, 0, y, W, h, dx, y, W, h); }
  if (r() < 0.5) { ctx.fillStyle = [C.hot, C.yellow, C.blue][(r() * 3) | 0]; ctx.globalAlpha = 0.5 * gk; ctx.fillRect(0, r() * H, W, 8 + r() * 30); ctx.globalAlpha = 1; }
}

export function renderAt(t) {
  updateWorld(t);
  renderer.render(scene, camera);
  composite(t);
  overlay(t);
}
export function cues() { return [...CUES].sort((a, b) => a.t - b.t); }
