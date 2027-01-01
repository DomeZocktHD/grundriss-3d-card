// Deko: Halloween, Weihnachten, Ostern, Party und Alltag
import * as THREE from "three";

const LAMP = ["light", "switch"];
// Aufbau wie in gadgets.js: [Name, Breite, Tiefe, Höhe, passende Domänen, { top, z, icon }]
export const DECO = {
  pumpkin: ["Kürbislaterne", 0.4, 0.4, 0.38, LAMP, { top: 1, icon: "pumpkin" }],
  pumpkins: ["Kürbisstapel", 0.75, 0.6, 0.62, LAMP, { icon: "pumpkin" }],
  ghost: ["Gespenst", 0.6, 0.6, 1.35, LAMP, { icon: "ghost" }],
  tombstone: ["Grabstein", 0.6, 0.25, 0.85, LAMP, { icon: "grave-stone" }],
  skeleton: ["Skelett", 0.5, 0.3, 1.55, LAMP, { icon: "skull" }],
  spider: ["Riesenspinne", 1.1, 1.0, 0.4, LAMP, { icon: "spider" }],
  web: ["Spinnennetz", 1.1, 0.04, 1.1, LAMP, { z: 0.3, icon: "spider-web" }],
  bats: ["Fledermäuse", 1.3, 0.1, 0.8, LAMP, { z: 0.6, icon: "bat" }],
  cauldron: ["Hexenkessel", 0.6, 0.6, 0.6, LAMP, { icon: "pot-steam" }],
  scarecrow: ["Vogelscheuche", 1.1, 0.35, 1.7, null, { icon: "account" }],

  candlearch: ["Schwibbogen", 0.55, 0.12, 0.34, LAMP, { top: 1, icon: "candelabra" }],
  pyramid: ["Weihnachtspyramide", 0.34, 0.34, 0.5, LAMP, { top: 1, icon: "candelabra-fire" }],
  adventwreath: ["Adventskranz", 0.42, 0.42, 0.2, LAMP, { top: 1, icon: "candle" }],
  doorwreath: ["Türkranz", 0.45, 0.1, 0.45, LAMP, { z: 0.85, icon: "circle-double" }],
  gifts: ["Geschenke", 0.8, 0.6, 0.45, null, { icon: "gift" }],
  reindeer: ["Leucht-Rentier", 0.45, 1.0, 1.25, LAMP, { icon: "horse-variant" }],
  nutcracker: ["Nussknacker", 0.32, 0.3, 1.1, null, { icon: "account-tie-hat" }],
  candycane: ["Zuckerstange", 0.35, 0.1, 1.0, LAMP, { icon: "candycane" }],
  stockings: ["Weihnachtssocken", 1.1, 0.08, 0.42, null, { z: 0.75, icon: "gift-outline" }],
  icicles: ["Eiszapfen-Lichter", 2.0, 0.05, 0.5, LAMP, { z: 0.95, icon: "string-lights" }],

  bunny: ["Osterhase", 0.35, 0.3, 0.62, null, { icon: "rabbit" }],
  eggnest: ["Osternest", 0.4, 0.4, 0.2, null, { top: 1, icon: "egg-easter" }],
  balloons: ["Luftballons", 0.7, 0.7, 1.7, null, { icon: "balloon" }],
  garland: ["Wimpelkette", 2.2, 0.04, 0.4, null, { z: 1.0, icon: "flag-triangle" }],
  cake: ["Geburtstagstorte", 0.34, 0.34, 0.32, LAMP, { top: 1, icon: "cake-variant" }],
  discoball: ["Discokugel", 0.4, 0.4, 1.5, LAMP, { icon: "party-popper" }],
  heart: ["Leuchtherz", 0.5, 0.06, 0.46, LAMP, { z: 0.85, icon: "heart" }],

  vase: ["Blumenvase", 0.24, 0.24, 0.5, null, { top: 1, icon: "flower-tulip" }],
  picture: ["Wandbild", 0.9, 0.04, 0.62, null, { z: 0.78, icon: "image-frame" }],
  clock: ["Wanduhr", 0.36, 0.05, 0.36, null, { z: 0.95, icon: "clock-outline" }],
  lantern: ["Laterne", 0.26, 0.26, 0.5, LAMP, { icon: "lightbulb-outline" }],
  globe: ["Globus", 0.28, 0.28, 0.4, LAMP, { top: 1, icon: "earth" }],
  gnome: ["Gartenzwerg", 0.28, 0.26, 0.6, null, { icon: "account-tie-hat" }],
  fountain: ["Zimmer-/Gartenbrunnen", 0.8, 0.8, 0.85, ["switch"], { icon: "fountain" }],
  firebowl: ["Feuerschale", 0.8, 0.8, 0.45, LAMP, { icon: "fire" }],
};
export const DECO_MOUNTED = ["web", "bats", "doorwreath", "stockings", "icicles", "garland", "heart", "picture", "clock"];

export function buildDeco(f, h, ctx, { g, mat, add, box, cyl, glow, lit, rod, WOOD, DARK, WHITE }) {
  const w = f.w, d = f.d, on = ctx.on, BLACK = 0x1d1f24, GREEN = 0x2f6b3c, RED = 0xc0332c, GOLD = 0xe0b040, CANDLE = 0xf3e9d2;
  const ball = (r, color, x, y, z, sy = 1) => { const m = add(new THREE.SphereGeometry(r, 20, 14), typeof color === "object" ? color : mat(color), x, y, z); m.scale.y = sy; return m; };
  const cone = (r, ch, color, x, y, z) => add(new THREE.ConeGeometry(r, ch, 18), mat(color), x, y, z);
  const ring = (r, tube, color, x, y, z) => add(new THREE.TorusGeometry(r, tube, 10, 36), typeof color === "object" ? color : mat(color), x, y, z);
  const flat = (pts, depth, color, x, y, z) => { const s = new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b))); return add(new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }), typeof color === "object" ? color : mat(color), x, y, z); };
  const shine = (color, off) => new THREE.MeshBasicMaterial({ color: on ? color : off });
  const flame = (x, y, z, size = 1) => { if (!on) return; const m = ball(0.014 * size, new THREE.MeshBasicMaterial({ color: 0xffc23d }), x, y + 0.02 * size, z); ctx.anim.push((t) => m.scale.set(1, 1.7 + 0.4 * Math.sin(t * 11 + x * 70 + z * 50), 1)); };
  // Kürbis mit Rippen; face = geschnitztes Gesicht
  const pumpkin = (r, x, y, z, face) => {
    for (let i = 0; i < 9; i++) { const a = (i * Math.PI * 2) / 9; ball(r * 0.62, i % 2 ? 0xe87a1c : 0xf08a26, x + Math.cos(a) * r * 0.42, y + r * 0.78, z + Math.sin(a) * r * 0.42, 1.24); }
    cyl(r * 0.09, r * 0.14, r * 0.45, 0x5d7a35, x, y + r * 1.7, z);
    if (!face) return;
    const m = () => shine(0xffd94a, 0x3a1d08), front = z + r * 0.99, tri = (s) => [[-s, 0], [s, 0], [0, s * 1.5]];
    for (const k of [-1, 1]) flat(tri(r * 0.17), 0.02, m(), x + k * r * 0.34, y + r * 0.92, front - r * 0.06);
    flat([[-0.5, 0.12], [-0.3, 0], [-0.18, 0.1], [0, -0.06], [0.18, 0.1], [0.3, 0], [0.5, 0.12], [0.3, -0.2], [0, -0.28], [-0.3, -0.2]].map(([a, b]) => [a * r, b * r]), 0.02, m(), x, y + r * 0.66, front - r * 0.04);
  };
  const wreath = (r, tube, y, tilt) => { const m = new THREE.Group(); m.position.set(0, y, 0); if (tilt) m.rotation.x = Math.PI / 2; g.add(m); for (let i = 0; i < 18; i++) { const a = (i * Math.PI) / 9; m.add(add(new THREE.IcosahedronGeometry(tube, 0), mat(i % 2 ? GREEN : 0x3b7d48), Math.cos(a) * r, Math.sin(a) * r, 0)); } for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3 + 0.3; m.add(ball(tube * 0.35, i % 2 ? RED : GOLD, Math.cos(a) * r, Math.sin(a) * r, tilt ? -tube * 0.8 : tube * 0.9)); } };

  switch (f.type) {
    // --- Halloween ---
    case "pumpkin": pumpkin(w / 2.1, 0, 0, 0, true); if (on) ctx.glowAt(0xff9a2e, 0, h * 0.45, d * 0.45, 0.9); break;
    case "pumpkins": pumpkin(w * 0.27, -w * 0.2, 0, 0, true); pumpkin(w * 0.2, w * 0.27, 0, d * 0.12, false); pumpkin(w * 0.17, -w * 0.12, w * 0.46, 0, false); if (on) ctx.glowAt(0xff9a2e, -w * 0.2, h * 0.3, d * 0.42, 1); break;
    case "ghost": {
      const ghost = new THREE.Group(); g.add(ghost);
      const pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16; pts.push(new THREE.Vector2(w * (0.5 - 0.27 * Math.pow(t, 1.5)) * (t > 0.82 ? Math.sqrt(Math.max(0, 1 - ((t - 0.82) / 0.18) ** 2)) : 1), t * (h - 0.1))); }
      const body = add(new THREE.LatheGeometry(pts, 30), on ? new THREE.MeshBasicMaterial({ color: 0xeaf6ff, side: THREE.DoubleSide, transparent: true, opacity: 0.92 }) : mat(0xf4f6f8), 0, 0.1, 0);
      const p = body.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 - p.getY(i) / (h - 0.1); if (k > 0.4) { const a = Math.atan2(p.getZ(i), p.getX(i)), s = 1 + 0.13 * (k - 0.4) * Math.sin(a * 7) * 2; p.setX(i, p.getX(i) * s); p.setZ(i, p.getZ(i) * s); } } body.geometry.computeVertexNormals();
      ghost.add(body); for (const k of [-1, 1]) { const e = ball(0.035, BLACK, k * 0.075, h * 0.8, w * 0.28, 1.5); ghost.add(e); } ghost.add(ball(0.04, BLACK, 0, h * 0.68, w * 0.335, 1.5));
      if (on) { ctx.anim.push((t) => { ghost.position.y = 0.07 + 0.07 * Math.sin(t * 1.6); ghost.rotation.y = 0.2 * Math.sin(t * 0.8); }); ctx.glowAt(0xbfe3ff, 0, h * 0.55, 0, 1.9); }
      break;
    }
    case "tombstone": {
      const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, 0, Math.PI, false);
      add(new THREE.ExtrudeGeometry(s, { depth: d * 0.45, bevelEnabled: false }), mat(0x8b9096), 0, 0, -d * 0.22); box(w * 1.1, 0.07, d, 0x6f757c, 0, 0.035, 0);
      const ink = 0x4b5057, z = d * 0.235; box(0.04, 0.24, 0.01, ink, 0, h * 0.7, z); box(0.15, 0.04, 0.01, ink, 0, h * 0.75, z); for (const y of [0.45, 0.36]) box(w * 0.55, 0.022, 0.01, ink, 0, h * y, z); ball(0.06, 0x5f8a3e, -w * 0.4, 0.08, d * 0.3, 0.6);
      if (on) ctx.glowAt(0x6ee07a, 0, h * 0.35, d * 0.5, 1.1);
      break;
    }
    case "skeleton": {
      const B = 0xf1ede0, k = h / 1.55, r = (a, b, t = 0.018) => rod(a.map((v) => v * k), b.map((v) => v * k), t * k, B);
      ball(0.1 * k, B, 0, 1.42 * k, 0, 1.15); box(0.1 * k, 0.05 * k, 0.1 * k, B, 0, 1.31 * k, 0.02 * k); for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.026 * k, 10, 8), shine(0x7dff8a, BLACK), s * 0.038 * k, 1.43 * k, 0.085 * k);
      r([0, 0.82, 0], [0, 1.3, 0]); for (let i = 0; i < 4; i++) { const m = ring((0.135 - i * 0.008) * k, 0.012 * k, B, 0, (1.18 - i * 0.075) * k, 0.01); m.rotation.x = Math.PI / 2; m.scale.y = 0.7; } r([-0.1, 0.8, 0], [0.1, 0.8, 0], 0.035);
      for (const s of [-1, 1]) { r([0, 1.24, 0], [s * 0.19, 1.22, 0]); r([s * 0.19, 1.22, 0], [s * 0.24, 0.97, 0.03]); r([s * 0.24, 0.97, 0.03], [s * 0.21, 0.74, 0.1]); r([s * 0.08, 0.8, 0], [s * 0.1, 0.42, 0.02], 0.022); r([s * 0.1, 0.42, 0.02], [s * 0.1, 0.03, 0]); r([s * 0.1, 0.03, 0], [s * 0.11, 0.02, 0.12]); }
      if (on) ctx.glowAt(0x7dff8a, 0, 1.4 * k, 0.1, 0.6);
      break;
    }
    case "spider": {
      const k = w / 1.1; ball(0.2 * k, BLACK, 0, 0.24 * k, -0.14 * k, 0.85); ball(0.12 * k, 0x2b2e35, 0, 0.22 * k, 0.14 * k); for (const s of [-1, 1]) { add(new THREE.SphereGeometry(0.022 * k, 10, 8), shine(0xff3b30, 0x8a2a24), s * 0.04 * k, 0.27 * k, 0.24 * k); for (let i = 0; i < 4; i++) { const a = -0.75 + i * 0.5, x = Math.cos(a) * 0.5 * k * s, z = Math.sin(a) * 0.48 * k; rod([s * 0.08 * k, 0.24 * k, 0.05 * k], [x * 0.55, 0.4 * k, z * 0.6], 0.014 * k, BLACK); rod([x * 0.55, 0.4 * k, z * 0.6], [x, 0.01, z], 0.01 * k, BLACK); } }
      break;
    }
    case "web": {
      const c = on ? 0xb79bff : 0xdfe3e8, R = w / 2, pt = (a, r) => [Math.cos(a) * r, h / 2 + Math.sin(a) * r * (h / w), 0]; for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5; rod([0, h / 2, 0], pt(a, R), 0.005, c); for (const k of [0.25, 0.45, 0.68, 0.9]) rod(pt(a, R * k), pt(a + Math.PI / 5, R * k), 0.004, c); } ball(0.045, BLACK, R * 0.22, h * 0.62, 0.03); ball(0.026, BLACK, R * 0.22, h * 0.56, 0.035);
      if (on) ctx.glowAt(0x9b6bff, 0, h / 2, 0.08, w * 1.1);
      break;
    }
    case "bats": {
      const half = [[0, 0.05], [0.03, 0.09], [0.05, 0.05], [0.14, 0.1], [0.26, 0.07], [0.21, 0], [0.17, 0.02], [0.13, -0.05], [0.09, -0.01], [0.05, -0.07], [0, -0.1]], pts = [...half, ...half.slice(1, -1).reverse().map(([a, b]) => [-a, b])];
      [[-0.32, 0.62, 1], [0.05, 0.88, 0.75], [0.34, 0.55, 0.9], [-0.05, 0.3, 0.7], [0.4, 0.15, 0.6]].forEach(([x, y, s], i) => { const b = flat(pts.map(([a, c]) => [a * s, c * s]), 0.012, 0x23252b, x * w, y * h, 0.02); b.rotation.z = (i % 2 ? 1 : -1) * 0.18; if (on) ctx.anim.push((t) => { b.scale.x = 0.72 + 0.28 * Math.sin(t * 7 + i); b.position.y = y * h + 0.03 * Math.sin(t * 2 + i * 2); }); });
      if (on) ctx.glowAt(0x9b6bff, 0, h / 2, 0, w);
      break;
    }
    case "cauldron":
      ball(w * 0.46, BLACK, 0, h * 0.5, 0, 0.9); ring(w * 0.37, 0.035, 0x33363d, 0, h * 0.86, 0).rotation.x = Math.PI / 2; add(new THREE.CylinderGeometry(w * 0.35, w * 0.35, 0.02, 28), shine(0x6bea4c, 0x3f7a35), 0, h * 0.89, 0); for (let i = 0; i < 3; i++) { const a = (i * Math.PI * 2) / 3; cyl(0.03, 0.02, 0.16, BLACK, Math.cos(a) * w * 0.3, 0.08, Math.sin(a) * w * 0.3); }
      if (on) { ctx.puff(h * 0.9, 0x7bdc5f, 1.1); ctx.glowAt(0x6bea4c, 0, h * 0.95, 0, 1.1); for (let i = 0; i < 6; i++) { const b = ball(0.035, new THREE.MeshBasicMaterial({ color: 0xa6ff8a }), Math.cos(i * 2.4) * w * 0.2, h * 0.9, Math.sin(i * 2.4) * w * 0.2); ctx.anim.push((t) => { const p = (t * 0.8 + i * 0.37) % 1; b.scale.setScalar(Math.max(0.01, Math.sin(Math.PI * p))); b.position.y = h * 0.9 + p * 0.05; }); } }
      break;
    case "scarecrow":
      rod([0, 0, 0], [0, h * 0.8, 0], 0.03, WOOD); rod([-w * 0.48, h * 0.68, 0], [w * 0.48, h * 0.68, 0], 0.025, WOOD); box(0.4, 0.5, 0.2, 0x9c3a34, 0, h * 0.56, 0, 0.06); for (const s of [-1, 1]) { box(0.3, 0.13, 0.14, 0x9c3a34, s * 0.32, h * 0.68, 0, 0.05); ball(0.06, GOLD, s * 0.5, h * 0.68, 0); box(0.13, 0.4, 0.14, 0x3b5a8a, s * 0.09, h * 0.3, 0, 0.04); } ball(0.14, 0xe4c58f, 0, h * 0.85, 0); for (const s of [-1, 1]) ball(0.018, BLACK, s * 0.05, h * 0.87, 0.125); cyl(0.24, 0.24, 0.02, 0x7a5634, 0, h * 0.92, 0); cone(0.13, 0.2, 0x7a5634, 0, h * 0.98, 0);
      break;

    // --- Weihnachten ---
    case "candlearch": {
      const s = new THREE.Shape(); s.absarc(0, 0, w / 2, 0, Math.PI, false); const hole = new THREE.Path(); hole.absarc(0, 0.001, w / 2 - 0.035, 0, Math.PI, false); s.holes.push(hole); const arch = add(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }), mat(WOOD), 0, 0.04, -0.015); arch.scale.y = ((h - 0.1) / (w / 2)) * 1; box(w, 0.04, d, WOOD, 0, 0.02, 0);
      for (let i = 0; i < 7; i++) { const a = Math.PI * (0.06 + (i * 0.88) / 6), x = Math.cos(a) * (w / 2 - 0.018), y = 0.04 + Math.sin(a) * (h - 0.1); cyl(0.007, 0.007, 0.045, CANDLE, x, y + 0.02, 0); add(new THREE.SphereGeometry(0.011, 10, 8), shine(0xffd06a, 0xbfb59c), x, y + 0.05, 0); }
      for (const x of [-0.11, 0.1]) cone(0.04, 0.12, GREEN, x, 0.1, 0); box(0.05, 0.07, 0.03, 0x8a5f3f, 0, 0.075, 0); if (on) ctx.glowAt(0xffc860, 0, h * 0.55, 0.05, 0.9);
      break;
    }
    case "pyramid": {
      cyl(w * 0.48, w * 0.5, 0.03, WOOD, 0, 0.015, 0); for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + 0.78; rod([Math.cos(a) * w * 0.42, 0.03, Math.sin(a) * w * 0.42], [0, h * 0.84, 0], 0.008, WOOD); cyl(0.011, 0.011, 0.08, CANDLE, Math.cos(a + 0.78) * w * 0.42, 0.07, Math.sin(a + 0.78) * w * 0.42); flame(Math.cos(a + 0.78) * w * 0.42, 0.11, Math.sin(a + 0.78) * w * 0.42); }
      const spin = new THREE.Group(); g.add(spin); for (const [y, r] of [[0.1, 0.3], [0.24, 0.2]]) { spin.add(cyl(w * r, w * r, 0.012, 0xcaa26b, 0, y, 0)); for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; spin.add(cone(0.016, 0.055, [RED, GREEN, GOLD, 0x3b5a8a][i], Math.cos(a) * w * r * 0.75, y + 0.035, Math.sin(a) * w * r * 0.75)); } }
      for (let i = 0; i < 10; i++) { const arm = new THREE.Group(); arm.rotation.y = (i * Math.PI) / 5; arm.position.y = h * 0.9; const blade = box(w * 0.42, 0.004, 0.05, 0xd9b98c, w * 0.26, 0, 0); blade.rotation.x = 0.5; arm.add(blade); spin.add(arm); } if (on) { ctx.anim.push((t) => (spin.rotation.y = t * 0.9)); ctx.glowAt(0xffc860, 0, h * 0.35, 0, 0.9); }
      break;
    }
    case "adventwreath": wreath(w * 0.38, w * 0.13, 0.05, true); for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + 0.78, x = Math.cos(a) * w * 0.37, z = Math.sin(a) * w * 0.37; cyl(0.024, 0.024, 0.1, RED, x, 0.13, z); flame(x, 0.185, z, 1.1); } if (on) ctx.glowAt(0xffc860, 0, 0.2, 0, 0.8); break;
    case "doorwreath": { wreath(w * 0.37, w * 0.12, h / 2, false); for (const s of [-1, 1]) { const b = cone(0.045, 0.09, RED, s * 0.045, h * 0.13, 0.06); b.rotation.z = (s * Math.PI) / 2; } ball(0.022, RED, 0, h * 0.13, 0.07); if (on) for (let i = 0; i < 9; i++) { const a = (i * Math.PI * 2) / 9; ball(0.012, new THREE.MeshBasicMaterial({ color: 0xffd77a }), Math.cos(a) * w * 0.37, h / 2 + Math.sin(a) * w * 0.37, 0.065); } break; }
    case "gifts": for (const [x, z, a, b, c, col, rib] of [[-0.22, 0, 0.34, 0.28, 0.34, RED, GOLD], [0.18, -0.1, 0.3, 0.22, 0.26, 0x2f6fb5, WHITE], [0.2, 0.17, 0.2, 0.16, 0.2, GREEN, RED], [-0.2, 0.01, 0.22, 0.15, 0.2, GOLD, RED]]) { const y = col === GOLD ? 0.28 : 0; box(a, b, c, col, x * (w / 0.8), y + b / 2, z * (d / 0.6), 0.008); box(a + 0.006, b + 0.004, 0.03, rib, x * (w / 0.8), y + b / 2, z * (d / 0.6), 0.002); box(0.03, b + 0.005, c + 0.006, rib, x * (w / 0.8), y + b / 2, z * (d / 0.6), 0.002); for (const s of [-1, 1]) { const m = ring(0.03, 0.009, rib, x * (w / 0.8) + s * 0.03, y + b + 0.02, z * (d / 0.6)); m.rotation.y = s * 0.5; } } break;
    case "reindeer": {
      const C = on ? 0xfff0c2 : 0xb98a56, m = (geo, x, y, z) => add(geo, on ? new THREE.MeshBasicMaterial({ color: C }) : mat(C), x, y, z), leg = (a, b, r) => { const k = rod(a, b, r, C); if (on) k.material = new THREE.MeshBasicMaterial({ color: C }); };
      const body = m(new THREE.CapsuleGeometry(0.13, d * 0.38, 6, 16), 0, h * 0.55, 0); body.rotation.x = Math.PI / 2; for (const s of [-1, 1]) for (const z of [-0.24, 0.24]) leg([s * 0.08, h * 0.5, z * d], [s * 0.09, 0, z * d + 0.02], 0.022); leg([0, h * 0.58, d * 0.28], [0, h * 0.78, d * 0.4], 0.055); const head = m(new THREE.SphereGeometry(0.085, 16, 12), 0, h * 0.81, d * 0.45); head.scale.z = 1.6; add(new THREE.SphereGeometry(0.03, 12, 10), shine(0xff3b30, RED), 0, h * 0.8, d * 0.45 + 0.14);
      for (const s of [-1, 1]) { leg([s * 0.03, h * 0.86, d * 0.42], [s * 0.16, h * 0.98, d * 0.38], 0.011); leg([s * 0.1, h * 0.925, d * 0.4], [s * 0.1, h, d * 0.42], 0.009); leg([s * 0.16, h * 0.98, d * 0.38], [s * 0.19, h, d * 0.44], 0.009); } box(0.28, 0.035, 0.05, RED, 0, h * 0.68, d * 0.33); if (on) ctx.glowAt(0xffd98a, 0, h * 0.6, 0, 1.7);
      break;
    }
    case "nutcracker": { const k = h / 1.1, b = (x, y, z, bw, bh, bd, c) => box(bw * k, bh * k, bd * k, c, x * k, y * k, z * k, 0.015); b(0, 0.03, 0, 0.3, 0.06, 0.26, GREEN); for (const s of [-1, 1]) { b(s * 0.065, 0.13, 0, 0.1, 0.16, 0.13, BLACK); b(s * 0.065, 0.3, 0, 0.1, 0.2, 0.12, WHITE); b(s * 0.17, 0.57, 0, 0.07, 0.3, 0.1, RED); ball(0.035 * k, 0xf0c9a0, s * 0.17 * k, 0.41 * k, 0); } b(0, 0.57, 0, 0.26, 0.34, 0.16, RED); b(0, 0.47, 0.01, 0.27, 0.04, 0.16, BLACK); for (const y of [0.55, 0.62, 0.69]) ball(0.014 * k, GOLD, 0, y * k, 0.085 * k); b(0, 0.83, 0, 0.18, 0.18, 0.16, 0xf0c9a0); b(0, 0.79, 0.085, 0.09, 0.05, 0.02, 0xffffff); b(0, 0.74, 0.06, 0.13, 0.08, 0.06, 0xffffff); for (const s of [-1, 1]) ball(0.012 * k, BLACK, s * 0.04 * k, 0.86 * k, 0.083 * k); b(0, 1.0, 0, 0.19, 0.18, 0.17, BLACK); b(0, 0.93, 0, 0.2, 0.03, 0.18, GOLD); break; }
    case "candycane": { const r = w * 0.34, straight = h - r; for (let i = 0; i < 14; i++) { const c = i % 2 ? RED : 0xffffff, a = i / 14, b = (i + 1) / 14, L = straight + Math.PI * r, p = (u) => { const s = u * L; if (s < straight) return [-r, s, 0]; const t = (s - straight) / r; return [-Math.cos(t) * r, straight + Math.sin(t) * r, 0]; }; const k = rod(p(a), p(b), 0.035, c); if (on) k.material = new THREE.MeshBasicMaterial({ color: i % 2 ? 0xff5a50 : 0xffffff }); } if (on) ctx.glowAt(0xffb0a8, 0, h * 0.6, 0, 1); break; }
    case "stockings": { rod([-w / 2, h, 0], [w / 2, h, 0], 0.012, WOOD); [RED, GREEN, RED, 0x3b5a8a].forEach((c, i) => { const x = (i - 1.5) * (w / 4); box(0.12, 0.25, 0.05, c, x, h - 0.17, 0, 0.02); box(0.2, 0.11, 0.05, c, x + 0.04, h - 0.32, 0, 0.03); box(0.14, 0.06, 0.06, 0xffffff, x, h - 0.05, 0, 0.02); }); break; }
    case "icicles": { rod([-w / 2, h, 0], [w / 2, h, 0], 0.008, WHITE); const n = Math.round(w / 0.1); for (let i = 0; i <= n; i++) { const x = -w / 2 + (i * w) / n, len = h * (0.35 + 0.6 * Math.abs(Math.sin(i * 1.9))); for (let k = 1; k <= 4; k++) { const b = add(new THREE.SphereGeometry(0.014, 8, 6), new THREE.MeshBasicMaterial({ color: on ? 0xdff0ff : 0xaab4bf }), x, h - (len * k) / 4, 0); if (on) ctx.anim.push((t) => b.scale.setScalar(0.7 + 0.5 * Math.max(0, Math.sin(t * 2.5 - k * 0.9 + i)))); } } if (on) ctx.glowAt(0xbfe0ff, 0, h * 0.6, 0.05, w * 0.7); break; }

    // --- Ostern und Party ---
    case "bunny": { const k = h / 0.62, C = 0xb08a63; ball(0.13 * k, C, 0, 0.14 * k, 0, 1.15); ball(0.09 * k, 0xf1e6d4, 0, 0.13 * k, 0.06 * k, 1.2); ball(0.095 * k, C, 0, 0.35 * k, 0.02 * k); for (const s of [-1, 1]) { ball(0.032 * k, C, s * 0.045 * k, 0.52 * k, 0, 3); ball(0.017 * k, 0xf0b8b8, s * 0.045 * k, 0.52 * k, 0.02 * k, 4); ball(0.05 * k, C, s * 0.08 * k, 0.03 * k, 0.1 * k, 0.6); ball(0.012 * k, BLACK, s * 0.036 * k, 0.37 * k, 0.105 * k); } ball(0.014 * k, 0xe58a8a, 0, 0.34 * k, 0.115 * k); ball(0.04 * k, 0xffffff, 0, 0.1 * k, -0.13 * k); break; }
    case "eggnest": ring(w * 0.34, w * 0.13, 0xc79a4b, 0, 0.055, 0).rotation.x = Math.PI / 2; cyl(w * 0.33, w * 0.3, 0.04, 0x8fb04e, 0, 0.03, 0); [[0, 0, 0xf06a8a], [0.085, 0.04, 0x4fa9e0], [-0.085, 0.03, 0xf2c14e], [0.02, -0.09, 0x6fc07a], [-0.05, 0.1, 0xa97be0]].forEach(([x, z, c]) => ball(0.045, c, x, 0.11, z, 1.35)); break;
    case "balloons": [[0, 1, 0, RED], [-0.24, 0.84, 0.1, 0x2f7fd0], [0.24, 0.87, 0.04, 0xf2c14e], [0.06, 0.72, 0.22, 0x38a169], [-0.1, 0.9, -0.22, 0xa94fd0]].forEach(([x, y, z, c], i) => { const b = new THREE.Group(); g.add(b); const k = w / 0.7; b.add(ball(0.15, c, x * k, y * (h - 0.18), z * k, 1.18), rod([0, 0.06, 0], [x * k, y * (h - 0.18) - 0.17, z * k], 0.003, 0x9aa0a8)); ctx.anim.push((t) => { b.rotation.z = 0.025 * Math.sin(t * 0.9 + i); b.rotation.x = 0.02 * Math.cos(t * 0.7 + i * 2); }); }); cyl(0.06, 0.07, 0.06, DARK, 0, 0.03, 0); break;
    case "garland": { const n = Math.round(w / 0.2), y = (u) => h - 0.03 - Math.sin(Math.PI * u) * 0.16; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, x = -w / 2 + (a + 0.5 / n) * w; rod([-w / 2 + a * w, y(a), 0], [-w / 2 + b * w, y(b), 0], 0.004, WHITE); flat([[-0.075, 0], [0.075, 0], [0, -0.17]], 0.006, [RED, 0xf2c14e, 0x2f7fd0, 0x38a169, 0xa94fd0][i % 5], x, y(a + 0.5 / n), 0); } break; }
    case "cake": cyl(w * 0.5, w * 0.5, 0.012, WHITE, 0, 0.006, 0); cyl(w * 0.42, w * 0.42, 0.12, 0xf5d9dc, 0, 0.07, 0); ring(w * 0.42, 0.014, 0xffffff, 0, 0.13, 0).rotation.x = Math.PI / 2; cyl(w * 0.28, w * 0.28, 0.09, 0x8a5a3a, 0, 0.175, 0); ring(w * 0.28, 0.012, 0xffffff, 0, 0.22, 0).rotation.x = Math.PI / 2; for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3, x = Math.cos(a) * w * 0.19, z = Math.sin(a) * w * 0.19; cyl(0.007, 0.007, 0.06, [0x4fa9e0, 0xf2c14e, 0xf06a8a][i % 3], x, 0.25, z); flame(x, 0.285, z, 0.9); } if (on) ctx.glowAt(0xffc860, 0, 0.3, 0, 0.5); break;
    case "discoball": {
      cyl(w * 0.45, w * 0.5, 0.03, DARK, 0, 0.015, 0); rod([w * 0.42, 0.02, 0], [w * 0.42, h, 0], 0.014, DARK); rod([w * 0.42, h, 0], [0, h, 0], 0.012, DARK); rod([0, h, 0], [0, h - 0.18, 0], 0.004, DARK);
      const b = new THREE.Mesh(new THREE.IcosahedronGeometry(w * 0.42, 3), new THREE.MeshLambertMaterial({ color: 0xcfd6de, flatShading: true, emissive: on ? 0x556070 : 0 })); b.position.set(0, h - 0.18 - w * 0.42, 0); g.add(b);
      if (on) { ctx.anim.push((t) => (b.rotation.y = t * 1.2)); [0xff4d6d, 0x4dc3ff, 0xffd24d, 0x8b5cf6].forEach((c, i) => { const beam = add(new THREE.ConeGeometry(0.13, 1.1, 14, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide }), 0, 0, 0); const piv = new THREE.Group(); piv.position.copy(b.position); beam.position.y = -0.6; const arm = new THREE.Group(); arm.rotation.z = 0.85; arm.add(beam); piv.add(arm); g.add(piv); ctx.anim.push((t) => (piv.rotation.y = t * 0.9 + (i * Math.PI) / 2)); }); }
      break;
    }
    case "heart": { const s = new THREE.Shape(), k = w / 1.1; s.moveTo(0, -0.45 * k); s.bezierCurveTo(-0.75 * k, 0.02 * k, -0.52 * k, 0.6 * k, 0, 0.24 * k); s.bezierCurveTo(0.52 * k, 0.6 * k, 0.75 * k, 0.02 * k, 0, -0.45 * k); add(new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false }), shine(0xff5a78, 0xd98a98), 0, h / 2, -0.02); if (on) ctx.glowAt(0xff5a78, 0, h / 2, 0.06, 1.1); break; }

    // --- Alltag ---
    case "vase": { const pts = [[0.05, 0], [0.075, 0.04], [0.085, 0.1], [0.05, 0.17], [0.045, 0.2], [0.058, 0.22]].map(([a, b]) => new THREE.Vector2(a * (w / 0.24), b * (h / 0.5))); add(new THREE.LatheGeometry(pts, 26), mat(0x4f86a8), 0, 0, 0); [[0, 0.46, 0, 0xe2506a], [-0.07, 0.4, 0.03, 0xf2c14e], [0.07, 0.41, -0.02, 0xe88ab0], [0.02, 0.38, 0.07, 0xffffff], [-0.03, 0.43, -0.06, 0xa97be0]].forEach(([x, y, z, c]) => { rod([0, 0.2, 0], [x, y, z], 0.005, 0x4c8a3f); ball(0.036, c, x, y, z, 0.85); ball(0.013, 0xf7d774, x, y + 0.022, z); }); break; }
    case "picture": { box(w, h, d, 0x3a2e26, 0, h / 2, 0, 0.006); box(w - 0.08, h - 0.08, 0.01, 0xf7f4ec, 0, h / 2, d / 2, 0.002); const z = d / 2 + 0.006; box(w - 0.24, h - 0.24, 0.004, 0xbfd9e8, 0, h / 2, z, 0.001); add(new THREE.CircleGeometry(0.05, 24), new THREE.MeshLambertMaterial({ color: 0xf2b84e }), w * 0.16, h * 0.62, z + 0.004); flat([[-(w - 0.24) / 2, 0], [-w * 0.1, h * 0.27], [w * 0.05, h * 0.1], [w * 0.17, h * 0.2], [(w - 0.24) / 2, 0]], 0.002, 0x6a8f7a, 0, 0.12, z + 0.003); break; }
    case "clock": { cyl(w / 2, w / 2, d, 0x2b2f36, 0, h / 2, 0).rotation.x = Math.PI / 2; cyl(w * 0.44, w * 0.44, 0.006, 0xffffff, 0, h / 2, d / 2).rotation.x = Math.PI / 2; for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; box(0.008, 0.026, 0.004, BLACK, Math.sin(a) * w * 0.37, h / 2 + Math.cos(a) * w * 0.37, d / 2 + 0.005, 0.001).rotation.z = -a; }
      // Zeigt die echte Uhrzeit
      const hand = (len, bw, c, angle) => { const p = new THREE.Group(); p.position.set(0, h / 2, d / 2 + 0.008); g.add(p); p.add(box(bw, len, 0.004, c, 0, len / 2, 0, 0.001)); const set = () => (p.rotation.z = -angle(new Date())); set(); ctx.anim.push(set); }; hand(w * 0.22, 0.012, BLACK, (n) => ((n.getHours() % 12) + n.getMinutes() / 60) * (Math.PI / 6)); hand(w * 0.34, 0.008, BLACK, (n) => (n.getMinutes() + n.getSeconds() / 60) * (Math.PI / 30)); hand(w * 0.36, 0.004, RED, (n) => n.getSeconds() * (Math.PI / 30)); break; }
    case "lantern": box(w, 0.03, d, BLACK, 0, 0.015, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.018, h * 0.62, 0.018, BLACK, sx * (w / 2 - 0.012), h * 0.33, sz * (d / 2 - 0.012)); { const roof = add(new THREE.ConeGeometry(w * 0.78, h * 0.2, 4), mat(BLACK), 0, h * 0.74, 0); roof.rotation.y = Math.PI / 4; } ring(0.045, 0.007, BLACK, 0, h * 0.91, 0); cyl(0.045, 0.045, h * 0.3, CANDLE, 0, h * 0.18, 0); flame(0, h * 0.34, 0, 1.6); if (on) ctx.glowAt(0xffb347, 0, h * 0.36, 0, 1.1); break;
    case "globe": { const r = w * 0.42, b = new THREE.Group(); b.position.y = h * 0.58; b.rotation.z = -0.41; g.add(b); const e = new THREE.Group(); b.add(e); e.add(new THREE.Mesh(new THREE.SphereGeometry(r, 28, 20), on ? new THREE.MeshBasicMaterial({ color: 0x5bb0ea }) : mat(0x3d86c6))); for (const [a, c, s] of [[0.2, 0.5, 0.5], [0.9, -0.1, 0.42], [2.4, 0.4, 0.55], [3.4, 0.1, 0.45], [4.4, -0.4, 0.38], [5.3, 0.5, 0.4]]) { const m = new THREE.Mesh(new THREE.SphereGeometry(r * s, 14, 10), on ? new THREE.MeshBasicMaterial({ color: 0x8fd07a }) : mat(0x6fa85a)); m.position.set(Math.cos(a) * Math.cos(c) * r * 0.66, Math.sin(c) * r * 0.66, Math.sin(a) * Math.cos(c) * r * 0.66); e.add(m); } ctx.anim.push((t) => (e.rotation.y = t * 0.15)); const arc = add(new THREE.TorusGeometry(r * 1.1, 0.008, 8, 30, Math.PI), mat(GOLD), 0, h * 0.58, 0); arc.rotation.z = -Math.PI / 2 - 0.41; cyl(0.014, 0.014, h * 0.13, GOLD, 0, h * 0.08, 0); cyl(w * 0.28, w * 0.32, 0.025, WOOD, 0, 0.013, 0); break; }
    case "gnome": { const k = h / 0.6; for (const s of [-1, 1]) ball(0.05 * k, 0x5a3a26, s * 0.05 * k, 0.03 * k, 0.03 * k, 0.6); cyl(0.07 * k, 0.11 * k, 0.24 * k, 0x2f6fb5, 0, 0.17 * k, 0); cyl(0.095 * k, 0.1 * k, 0.03 * k, BLACK, 0, 0.14 * k, 0); ball(0.075 * k, 0xf0c9a0, 0, 0.33 * k, 0); ball(0.07 * k, 0xffffff, 0, 0.28 * k, 0.04 * k, 1.3); ball(0.018 * k, 0xe58a7a, 0, 0.34 * k, 0.08 * k); for (const s of [-1, 1]) { ball(0.008 * k, BLACK, s * 0.026 * k, 0.365 * k, 0.07 * k); ball(0.028 * k, 0xf0c9a0, s * 0.12 * k, 0.2 * k, 0.03 * k); } cone(0.085 * k, 0.24 * k, RED, 0, 0.5 * k, 0); break; }
    case "fountain": cyl(w * 0.5, w * 0.44, 0.22, 0x9aa0a6, 0, 0.11, 0); cyl(w * 0.45, w * 0.45, 0.01, 0x4a9fd0, 0, 0.225, 0); cyl(0.06, 0.09, h * 0.55, 0x9aa0a6, 0, h * 0.4, 0); cyl(w * 0.25, w * 0.1, 0.09, 0x9aa0a6, 0, h * 0.7, 0); cyl(w * 0.22, w * 0.22, 0.01, 0x4a9fd0, 0, h * 0.755, 0); ball(0.05, 0x9aa0a6, 0, h * 0.8, 0); if (on) ctx.jet(h * 0.84, 0.23, w * 0.36); break;
    case "firebowl": { const pts = [[0.02, 0], [0.24, 0.05], [0.38, 0.16], [0.4, 0.2]].map(([a, b]) => new THREE.Vector2(a * (w / 0.8), b)); const bowl = add(new THREE.LatheGeometry(pts, 30), new THREE.MeshLambertMaterial({ color: 0x3a3330, side: THREE.DoubleSide }), 0, 0.14, 0); for (let i = 0; i < 3; i++) { const a = (i * Math.PI * 2) / 3; rod([Math.cos(a) * w * 0.3, 0, Math.sin(a) * w * 0.3], [Math.cos(a) * w * 0.22, 0.22, Math.sin(a) * w * 0.22], 0.016, BLACK); rod([Math.cos(a) * 0.2, 0.28, Math.sin(a) * 0.2], [-Math.cos(a) * 0.12, 0.38, -Math.sin(a) * 0.12], 0.035, 0x6b4a32); }
      if (on) { [[0, 0, 1.3], [0.1, 0.05, 1], [-0.1, 0.04, 1.05], [0.02, -0.1, 0.9]].forEach(([x, z, s], i) => { for (const [r, c] of [[0.1, 0xff6a1f], [0.055, 0xffd24d]]) { const m = add(new THREE.ConeGeometry(r * s, 0.36 * s * (r > 0.06 ? 1 : 0.65), 10), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.88 }), x, 0.42, z); ctx.anim.push((t) => { m.scale.y = 0.85 + 0.25 * Math.sin(t * 9 + i * 2 + r * 30); m.position.y = 0.34 + 0.17 * s * m.scale.y; }); } }); ctx.glowAt(0xff8a2e, 0, 0.5, 0, 1.9); ctx.puff(0.75, 0x9aa0a8, 0.9); }
      break; }
    default: return false;
  }
  return true;
}
