// Tür- und Fensterarten: Katalog, automatische Wahl, 3D-Aufbau
import * as THREE from "three";
import { hasWalls, kindOf, roomAt, wallsOf, projectOnSegment } from "./model.js";

// leaves: Flügel, slide: schiebt, glazed: verglast (nur Rahmenfarbe), fixed: ohne Öffnung
export const STYLES = {
  door: {
    room: { name: "Raumtür", width: 0.9, leaves: 1, color: "#a0785a", frame: "#cbbba5" },
    glass: { name: "Glastür", width: 0.9, leaves: 1, glass: true, glazed: true, frame: "#b9c0c8" },
    double: { name: "Doppeltür", width: 1.6, leaves: 2, color: "#a0785a", frame: "#cbbba5" },
    sliding: { name: "Schiebetür", width: 0.9, leaves: 1, slide: true, color: "#a0785a", frame: "#cbbba5" },
    passage: { name: "Offener Durchgang", width: 1.0, leaves: 0, fixed: true, frame: "#cbbba5" },
    front: { name: "Haustür", width: 1.0, leaves: 1, color: "#3b424c", frame: "#2b3038" },
    frontside: { name: "Haustür mit Seitenteil", width: 1.45, leaves: 1, part: 0.69, color: "#3b424c", frame: "#2b3038" },
    terrace: { name: "Terrassen-/Balkontür", width: 0.95, leaves: 1, glazed: true, outside: true, frame: "#ffffff" },
    terrace2: { name: "Terrassentür zweiflügelig", width: 1.8, leaves: 2, glazed: true, outside: true, frame: "#ffffff" },
    terraceslide: { name: "Terrassen-Schiebetür", width: 2.4, leaves: 1, part: 0.5, slide: true, glazed: true, outside: true, frame: "#3b424c" },
  },
  window: {
    single: { name: "Fenster einflügelig", width: 0.9, leaves: 1, glazed: true, frame: "#ffffff" },
    double: { name: "Fenster zweiflügelig", width: 1.4, leaves: 2, glazed: true, frame: "#ffffff" },
    slide: { name: "Schiebefenster", width: 1.4, leaves: 1, part: 0.5, slide: true, glazed: true, frame: "#ffffff" },
    fixed: { name: "Festverglasung", width: 1.4, leaves: 0, fixed: true, glazed: true, frame: "#ffffff" },
  },
};

// Bereiche auf beiden Seiten: [Seite "normal", Seite "flip"], null = draußen ohne Bereich
export function sidesOf(o, floor) {
  let best = null;
  for (const w of wallsOf({ rooms: floor.rooms.filter(hasWalls) })) { const p = projectOnSegment([o.x, o.y], w.a, w.b); if (!best || p.dist < best.dist) best = p; }
  if (!best) return [null, null];
  const nx = -Math.sin(best.angle) * 0.35, ny = Math.cos(best.angle) * 0.35;
  return [roomAt(floor, [o.x + nx, o.y + ny]), roomAt(floor, [o.x - nx, o.y - ny])];
}
const walled = (r) => !!r && hasWalls(r);
export const isExterior = (o, floor) => { if (o.ext != null) return o.ext; const [a, b] = sidesOf(o, floor); return walled(a) !== walled(b); };

export function styleKey(o, floor) {
  const list = STYLES[o.type];
  if (!list) return null;
  if (list[o.style]) return o.style;
  if (o.type === "window") return o.width >= 1.1 ? "double" : "single";
  const [a, b] = sidesOf(o, floor);
  if (walled(a) === walled(b)) return "room";
  const out = walled(a) ? b : a;
  return out && (kindOf(out) === "terrace" || (kindOf(out) === "garden" && !o.lock)) ? "terrace" : "front";
}
export const styleOf = (o, floor) => STYLES[o.type]?.[styleKey(o, floor)] || null;
export const openingName = (o, floor) => (o.type === "window" ? "Fenster" : o.type === "garage" ? "Garagentor" : { front: "Haustür", frontside: "Haustür" }[styleKey(o, floor)] || (styleOf(o, floor)?.outside ? "Terrassentür" : "Tür"));

// Baut Rahmen und Flügel; Ursprung unten links, Wand entlang +x, Öffnung "normal" nach +z.
// Rückgabe: { group, leaf, lockX } – leaf ist der bedienbare Flügel, mittig im Ursprung
export function buildOpening(o, key, { w, h, wall, mat, open = false, tilted = false, tone = null, swing = 1.1 }) {
  const st = STYLES[o.type][key], group = new THREE.Group(), low = h < 0.5;
  const side = o.flip ? -1 : 1, frameColor = o.frame || st.frame, color = o.color || st.color || frameColor;
  const box = (parent, bw, bh, bd, c, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), typeof c === "object" ? c : mat(c)); m.position.set(x, y, z); parent.add(m); return m; };
  const shade = (c, f) => `#${new THREE.Color(c).multiplyScalar(f).getHexString()}`;
  const glass = (parent, gw, gh) => { const m = box(parent, gw, gh, 0.02, new THREE.MeshLambertMaterial({ color: tone ?? 0x9ccdf0, transparent: true, opacity: tone ? 0.55 : 0.38, depthWrite: false }), 0, 0, 0); return m; };

  // Zarge; offene Türen und Fenster werden hier farbig markiert
  const jamb = tone ?? frameColor;
  for (const x of [0.02, w - 0.02]) box(group, 0.04, h, wall + 0.02, jamb, x, h / 2, 0);
  if (h > 1.9) box(group, w, 0.04, wall + 0.02, jamb, w / 2, h - 0.02, 0);

  const handle = (body, x, long) => {
    if (low) return;
    for (const z of [-1, 1]) {
      if (long && z === side * -1) box(body, 0.03, h * 0.5, 0.03, 0xd7dbe0, x, 0, z * 0.075);
      else box(body, 0.12, 0.028, 0.03, 0xd7dbe0, x - Math.sign(x) * 0.04, 0, z * 0.055);
    }
  };
  const sash = (body, lw, dir, active) => {
    const grip = dir * (lw / 2 - 0.07);
    if (st.glass) { glass(body, lw, h); for (const y of [-h / 2 + 0.03, h / 2 - 0.03]) box(body, lw, 0.05, 0.035, frameColor, 0, y, 0); if (active) handle(body, grip); return; }
    if (st.glazed) {
      const t = Math.min(0.06, lw / 6), foot = low ? t / 2 : o.type === "door" ? 0.14 : t;
      glass(body, lw - t, h - t);
      box(body, lw, t, 0.07, frameColor, 0, h / 2 - t / 2, 0); box(body, lw, foot, 0.07, frameColor, 0, -h / 2 + foot / 2, 0);
      for (const s of [-1, 1]) box(body, t, h, 0.07, frameColor, s * (lw / 2 - t / 2), 0, 0);
      if (active && !st.fixed) handle(body, dir * (lw / 2 - t / 2));
      return;
    }
    const front = key.startsWith("front"), slab = box(body, lw, h, front ? 0.07 : 0.05, color, 0, 0, 0);
    slab.add(new THREE.LineSegments(new THREE.EdgesGeometry(slab.geometry), new THREE.LineBasicMaterial({ color: shade(color, 0.55) })));
    if (!low) for (const z of [-1, 1]) {
      if (front) {
        for (let i = 1; i < 6; i++) box(body, lw * 0.6, 0.014, 0.006, shade(color, 0.6), -dir * lw * 0.1, -h / 2 + (i * h) / 6, z * 0.037);
        box(body, 0.09, h * 0.72, 0.006, 0xbfe0f4, dir * lw * 0.27, 0, z * 0.037);
      } else if (!st.slide) for (const [y, ph] of [[h * 0.2, h * 0.42], [-h * 0.27, h * 0.3]]) { box(body, lw * 0.66, ph, 0.006, shade(color, 0.8), 0, y, z * 0.026); box(body, lw * 0.6, ph - 0.05, 0.01, color, 0, y, z * 0.027); }
    }
    if (active) { if (st.slide && !low) for (const z of [-1, 1]) box(body, 0.03, 0.24, 0.012, 0x4b5563, grip, 0, z * 0.028); else handle(body, grip, front); }
  };
  const makeLeaf = (hingeX, lw, dir, active) => {
    const pivot = new THREE.Group(), body = new THREE.Group();
    pivot.position.set(hingeX, 0, 0);
    body.position.set((dir * lw) / 2, h / 2, 0);
    pivot.add(body); group.add(pivot);
    sash(body, lw, dir, active);
    if (st.slide) { pivot.position.z = side * 0.06; if (open) pivot.position.x -= dir * lw * 0.85; }
    else if (tilted) pivot.rotation.x = 0.35 * side;
    else if (open) pivot.rotation.y = -swing * side * dir;
    return body;
  };
  const still = (x, lw) => { const body = new THREE.Group(); body.position.set(x, h / 2, 0); group.add(body); const fixed = { ...st }; glassPanel(body, lw, fixed); };
  const glassPanel = (body, lw) => { glass(body, lw - 0.05, h - 0.05); for (const y of [-h / 2 + 0.025, h / 2 - 0.025]) box(body, lw, 0.05, 0.06, frameColor, 0, y, 0); for (const s of [-1, 1]) box(body, 0.05, h, 0.06, frameColor, s * (lw / 2 - 0.025), 0, 0); };

  let leaf = null, lw = w;
  const dir = o.mirror ? -1 : 1;
  if (st.fixed) { if (st.glazed) still(w / 2, w); }
  else if (st.leaves === 2) {
    lw = w / 2;
    const a = makeLeaf(0, lw, 1, !o.mirror), b = makeLeaf(w, lw, -1, !!o.mirror);
    leaf = o.mirror ? b : a;
  } else {
    lw = w * (st.part || 1);
    const start = o.mirror ? w : 0;
    if (st.part) still(start + dir * (lw + (w - lw) / 2), w - lw);
    leaf = makeLeaf(start, lw, dir, true);
  }
  return { group, leaf, lockX: dir * (lw / 2 - 0.13) };
}

// Öffnungsrichtung, solange keine gewählt wurde: außen nach innen, innen ins Zimmer statt in den Flur
export function inward(o, floor) {
  const [a, b] = sidesOf(o, floor);
  if (walled(a) !== walled(b)) return !walled(a);
  return !!a && !!b && /flur|diele|gang|treppe/i.test(a.name) && !/flur|diele|gang|treppe/i.test(b.name);
}
export function fillDirections(plan) {
  for (const f of plan.floors) for (const o of f.openings) if (o.flip == null && o.type !== "garage") o.flip = inward(o, f);
  return plan;
}
