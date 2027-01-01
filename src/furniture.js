// Möbelkatalog und 3D-Modelle
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

import { GADGETS, SURFACES, buildGadget } from "./gadgets.js";

// [Name, Breite, Tiefe, Höhe, darf mit Gerät verknüpft werden]
export const FURNITURE = {
  xmastree: ["Weihnachtsbaum", 1.0, 1.0, 1.7, true],
  floorlamp: ["Stehlampe", 0.45, 0.45, 1.6, true],
  tv: ["Fernseher mit Board", 1.6, 0.45, 1.25, true],
  fireplace: ["Kamin", 1.2, 0.45, 1.1, true],
  sofa: ["Sofa", 2.0, 0.9, 0.85],
  armchair: ["Sessel", 0.9, 0.9, 0.85],
  coffeetable: ["Couchtisch", 1.0, 0.6, 0.45],
  table: ["Esstisch", 1.6, 0.9, 0.75],
  chair: ["Stuhl", 0.45, 0.45, 0.9],
  desk: ["Schreibtisch", 1.4, 0.7, 0.75, true],
  bed: ["Bett", 1.6, 2.1, 0.6],
  wardrobe: ["Kleiderschrank", 1.8, 0.6, 2.0],
  shelf: ["Regal", 1.0, 0.35, 1.8],
  kitchen: ["Küchenzeile", 2.4, 0.6, 0.9],
  fridge: ["Kühlschrank", 0.6, 0.65, 1.8, true],
  washer: ["Waschmaschine", 0.6, 0.6, 0.85, true],
  bathtub: ["Badewanne", 1.7, 0.75, 0.55],
  toilet: ["WC", 0.4, 0.65, 0.75],
  sink: ["Waschbecken", 0.6, 0.45, 0.85],
  plant: ["Pflanze", 0.5, 0.5, 1.1],
  rug: ["Teppich", 2.0, 1.4, 0.02],
  stairs: ["Treppe", 1.0, 2.6, 1.2],
  car: ["Auto", 1.8, 4.2, 1.45, true],
  gardenlamp: ["Gartenleuchte", 0.25, 0.25, 0.9, true],
  tree: ["Baum", 2.0, 2.0, 2.6],
  bush: ["Strauch / Hecke", 1.2, 0.6, 0.7],
  fence: ["Zaun", 3.0, 0.1, 1.0],
  pool: ["Pool / Teich", 3.0, 2.0, 0.4, true],
  ...GADGETS,
};

export const CATEGORIES = {
  "Wohnen und Schlafen": ["sofa", "armchair", "coffeetable", "table", "chair", "desk", "officechair", "bed", "bunkbed", "crib", "nightstand", "dresser", "wardrobe", "shelf", "mirror", "piano", "rug", "plant", "stairs"],
  "Fernsehen, Musik und Gaming": ["tv", "walltv", "projector", "projscreen", "console", "consoleflat", "handheld", "pc", "laptop", "soundbar", "standspeaker", "smartspeaker", "turntable"],
  Lampen: ["ceilinglamp", "pendant", "pendantbar", "chandelier", "spots", "tracklight", "walllamp", "floorlamp", "tablelamp", "ledstrip", "stringlights", "gardenlamp"],
  "Klima und Luft": ["ac", "acmobile", "acoutdoor", "radiator", "underfloor", "thermostat", "fanheater", "fireplace", "standfan", "ceilingfan", "purifier", "humidifier", "dehumidifier", "boiler"],
  "Küche und Haushalt": ["kitchen", "barstool", "oven", "hood", "fridge", "dishwasher", "microwave", "coffee", "kettle", "washer", "dryer", "vacuum", "stickvac", "trash"],
  Bad: ["bathtub", "shower", "toilet", "sink"],
  "Smart Home und Technik": ["camera", "router", "server", "walltablet", "printer", "printer3d", "battery", "wallbox", "aquarium", "petfeeder", "treadmill", "exbike"],
  "Garten und Garage": ["mower", "grill", "gardentable", "parasol", "lounger", "hottub", "pool", "trampoline", "sprinkler", "solar", "mailbox", "shed", "tree", "bush", "fence", "car", "motorbike", "bicycle"],
  "Deko für jeden Tag": ["vase", "picture", "clock", "candle", "lantern", "globe", "fountain", "firebowl", "gnome"],
  Halloween: ["pumpkin", "pumpkins", "ghost", "skeleton", "tombstone", "spider", "web", "bats", "cauldron", "scarecrow"],
  "Weihnachten und Winter": ["xmastree", "gifts", "adventwreath", "candlearch", "pyramid", "starlight", "reindeer", "snowman", "nutcracker", "candycane", "doorwreath", "stockings", "icicles"],
  "Ostern, Party und Feste": ["bunny", "eggnest", "balloons", "garland", "cake", "discoball", "heart"],
};

// Passende Geräte-Arten je Möbelstück (für die Auswahl im Editor)
const LINKS = { xmastree: ["light", "switch"], floorlamp: ["light", "switch"], gardenlamp: ["light", "switch"], tv: ["media_player", "remote", "switch"], desk: ["media_player", "switch", "binary_sensor"], fireplace: ["climate", "switch", "light"], fridge: ["switch", "sensor", "binary_sensor"], washer: ["switch", "sensor", "binary_sensor"], car: ["device_tracker", "sensor", "binary_sensor", "switch"], pool: ["light", "switch", "climate"] };
export const linksOf = (type) => LINKS[type] || (Array.isArray(FURNITURE[type]?.[4]) ? FURNITURE[type][4] : null);
const ICONS = { gardenlamp: "outdoor-lamp", car: "car", xmastree: "pine-tree", floorlamp: "floor-lamp", tv: "television", fireplace: "fireplace", washer: "washing-machine", fridge: "fridge", desk: "desktop-classic", pool: "pool" };
export const iconOf = (type) => { const i = FURNITURE[type]?.[5]?.icon || ICONS[type]; return i && `mdi:${i}`; };
// Mögliche Darstellungen für eine Entität, z. B. climate → Heizkörper, Fußbodenheizung, Klimaanlage
export const looksFor = (domain) => Object.values(CATEGORIES).flat().filter((k) => linksOf(k)?.includes(domain));
// Ohne eigene Wahl: was die Entität am ehesten ist
export function autoLook(entity, state) {
  const d = entity.split(".")[0];
  if (d === "climate") return state?.attributes.hvac_modes?.some((m) => ["cool", "dry", "fan_only"].includes(m)) ? "ac" : null;
  return { vacuum: "vacuum", lawn_mower: "mower" }[d] || null;
}
export const isTop = (type) => !!FURNITURE[type]?.[5]?.top;

// Liegt Punkt p auf dem (gedrehten) Möbel m? pad vergrößert die Fläche
export function onItem(m, p, pad = 0) {
  const a = (-(m.rot || 0) * Math.PI) / 180, dx = p[0] - m.x, dy = p[1] - m.y;
  return Math.abs(dx * Math.cos(a) - dy * Math.sin(a)) <= m.w / 2 + pad && Math.abs(dx * Math.sin(a) + dy * Math.cos(a)) <= m.d / 2 + pad;
}

// Höhe über dem Boden: eigene Angabe, feste Montagehöhe oder die Möbelfläche darunter
export function elevation(f, floor) {
  if (f.z != null) return f.z;
  const extra = FURNITURE[f.type][5] || {};
  if (extra.z) return extra.z;
  if (!extra.top) return 0;
  return Math.max(0, ...floor.furniture.filter((m) => SURFACES[m.type] && onItem(m, [f.x, f.y])).map((m) => SURFACES[m.type]));
}

const CHAIN = [0xff3b30, 0xffcc00, 0x34c759, 0x0a84ff, 0xff2d92];
const WOOD = 0xb08458, DARK = 0x4b5563, WHITE = 0xe9edf2, FABRIC = 0x64748b;

// Baut ein Möbelstück um den Ursprung; die Rückseite zeigt nach -z.
// ctx: { on, color: THREE.Color, level, anim: [], glow() }
export function buildFurniture(f, ctx) {
  const g = new THREE.Group();
  const [, , , h] = FURNITURE[f.type];
  const w = f.w, d = f.d;
  const mat = (color) => ctx.mat(color);
  const add = (geo, material, x, y, z) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); g.add(m); return m; };
  // Abgerundete Kanten wirken deutlich plastischer
  const box = (bw, bh, bd, color, x, y, z, radius = 0.025) => {
    const rad = Math.min(radius, bw / 2.2, bh / 2.2, bd / 2.2);
    return add(rad > 0.008 ? new RoundedBoxGeometry(bw, bh, bd, 3, rad) : new THREE.BoxGeometry(bw, bh, bd), mat(color), x, y, z);
  };
  const screen = (sw, sh, x, y, z) => add(new THREE.PlaneGeometry(sw, sh), ctx.on ? new THREE.MeshBasicMaterial({ map: ctx.screen(), toneMapped: false }) : new THREE.MeshBasicMaterial({ color: 0x0d1117 }), x, y, z);
  const cyl = (rt, rb, ch, color, x, y, z) => add(new THREE.CylinderGeometry(rt, rb, ch, 20), mat(color), x, y, z);
  const legs = (top, color) => { for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.05, top, 0.05, color, sx * (w / 2 - 0.05), top / 2, sz * (d / 2 - 0.05)); };
  const glow = (y, size, z = 0) => { const s = ctx.glow(); s.position.set(0, y, z); s.scale.setScalar(size); g.add(s); };

  if (GADGETS[f.type]) { buildGadget(f, h, ctx, { g, mat, add, box, cyl, screen, glow, legs, WOOD, DARK, WHITE, FABRIC }); return g; }

  switch (f.type) {
    case "xmastree": {
      const r = Math.min(w, d) / 2;
      cyl(r * 0.28, r * 0.22, 0.22, 0x9b2c2c, 0, 0.11, 0);
      cyl(0.05, 0.06, 0.2, 0x6b4423, 0, 0.3, 0);
      const base = 0.35, top = h - 0.12, tree = top - base;
      [[0, 1.0, 0.5], [0.27, 0.78, 0.45], [0.53, 0.54, 0.47]].forEach(([from, rad, len]) =>
        add(new THREE.ConeGeometry(r * rad, tree * len, 24), mat(0x1f6b3a), 0, base + tree * (from + len / 2), 0));
      const star = add(new THREE.OctahedronGeometry(0.09), new THREE.MeshBasicMaterial({ color: ctx.on ? 0xffe066 : 0xb59b3c }), 0, top + 0.06, 0);
      // Lichterkette als Spirale außen um den Baum
      const bulbs = [], geo = new THREE.SphereGeometry(0.028, 8, 6), wire = [];
      for (let i = 0; i < 48; i++) {
        const t = i / 48, a = t * Math.PI * 11, rr = r * (1 - t * 0.85) * 0.93 + 0.02;
        const pos = new THREE.Vector3(Math.cos(a) * rr, base + 0.05 + t * tree * 0.92, Math.sin(a) * rr);
        wire.push(pos);
        const color = new THREE.Color(CHAIN[i % CHAIN.length]);
        if (!ctx.on) color.multiplyScalar(0.25);
        const b = add(geo.clone(), new THREE.MeshBasicMaterial({ color }), pos.x, pos.y, pos.z);
        bulbs.push({ mesh: b, color: color.clone(), i });
      }
      geo.dispose();
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(wire), new THREE.LineBasicMaterial({ color: 0x14301f })));
      if (ctx.on) {
        glow(base + tree * 0.45, Math.max(w, d) * 2);
        ctx.anim.push((t) => {
          for (const b of bulbs) b.mesh.material.color.copy(b.color).multiplyScalar(0.55 + 0.45 * Math.sin(t * 3 + b.i * 2.1));
          star.rotation.y = t;
        });
      }
      break;
    }
    case "floorlamp":
      cyl(w * 0.35, w * 0.38, 0.04, DARK, 0, 0.02, 0);
      cyl(0.02, 0.02, h - 0.3, DARK, 0, (h - 0.3) / 2, 0);
      add(new THREE.CylinderGeometry(w * 0.28, w * 0.45, 0.32, 24), new THREE.MeshBasicMaterial({ color: ctx.on ? ctx.color : 0xb9bec7 }), 0, h - 0.18, 0);
      if (ctx.on) glow(h - 0.18, 1 + ctx.level);
      break;
    case "tv": {
      box(w, 0.38, d, WOOD, 0, 0.24, 0);
      for (const sx of [-1, 1]) { box(0.06, 0.06, d - 0.1, DARK, sx * (w / 2 - 0.08), 0.03, 0); box(w / 3 - 0.06, 0.28, 0.01, 0xc59a6c, sx * (w / 3), 0.24, d / 2); box(0.14, 0.02, 0.02, DARK, sx * (w / 3), 0.33, d / 2 + 0.012); }
      box(0.4, 0.025, 0.2, 0x16181c, 0, 0.445, 0);
      box(0.08, 0.1, 0.03, 0x16181c, 0, 0.5, -0.02);
      const tw = w * 0.92, th = h - 0.48, cy = 0.5 + th / 2;
      box(tw, th, 0.045, 0x101216, 0, cy, 0, 0.012);
      screen(tw - 0.04, th - 0.04, 0, cy, 0.024);
      if (ctx.on) glow(cy, w * 1.1, 0.12);
      break;
    }
    case "fireplace": {
      box(w, h, d, 0x9a5b4a, 0, h / 2, 0);
      box(w + 0.1, 0.06, d + 0.06, WHITE, 0, h + 0.03, 0);
      box(w * 0.55, h * 0.55, 0.02, 0x17120f, 0, h * 0.3, d / 2 + 0.005);
      if (ctx.on) {
        const flames = [-0.18, 0, 0.18].map((x) => add(new THREE.ConeGeometry(0.09, 0.3, 10), new THREE.MeshBasicMaterial({ color: x ? 0xff7a18 : 0xffc23d }), x * w * 0.8, 0.24, d / 2 + 0.05));
        glow(0.3, 1.2, d / 2 + 0.1);
        ctx.anim.push((t) => flames.forEach((m, i) => (m.scale.y = 0.8 + 0.3 * Math.sin(t * 9 + i * 2))));
      }
      break;
    }
    case "sofa":
    case "armchair": {
      const seats = f.type === "sofa" ? Math.max(2, Math.round((w - 0.4) / 0.7)) : 1, inner = w - 0.36;
      box(w, 0.24, d, FABRIC, 0, 0.22, 0, 0.06);
      box(w, h - 0.32, 0.2, FABRIC, 0, 0.32 + (h - 0.32) / 2, -d / 2 + 0.1, 0.08);
      for (const sx of [-1, 1]) {
        box(0.18, 0.34, d, FABRIC, sx * (w / 2 - 0.09), 0.44, 0, 0.08);
        for (const sz of [-1, 1]) cyl(0.025, 0.02, 0.1, 0x3b2a1c, sx * (w / 2 - 0.1), 0.05, sz * (d / 2 - 0.1));
      }
      for (let i = 0; i < seats; i++) {
        const cw = inner / seats, x = -inner / 2 + cw * (i + 0.5);
        box(cw - 0.015, 0.15, d - 0.24, 0x7d8da6, x, 0.41, 0.1, 0.06);
        box(cw - 0.05, 0.38, 0.16, 0x8797b0, x, 0.65, -d / 2 + 0.26, 0.07).rotation.x = -0.14;
      }
      if (f.type === "sofa") box(0.36, 0.34, 0.12, 0xd9a441, -inner / 2 + 0.22, 0.63, -d / 2 + 0.38, 0.06).rotation.set(-0.2, 0.25, 0.1);
      break;
    }
    case "coffeetable":
    case "table":
    case "desk":
      box(w, 0.05, d, WOOD, 0, h - 0.025, 0, 0.015);
      box(w - 0.14, 0.06, d - 0.14, 0x8f6a45, 0, h - 0.08, 0);
      legs(h - 0.05, f.type === "desk" ? DARK : 0x7a5634);
      if (f.type === "coffeetable") { box(0.28, 0.035, 0.2, 0xb94a48, -w * 0.18, h + 0.018, 0); cyl(0.06, 0.04, 0.1, WHITE, w * 0.22, h + 0.05, 0.05); }
      if (f.type === "table") { cyl(0.14, 0.09, 0.07, WHITE, 0, h + 0.035, 0); for (const x of [-0.05, 0.05]) add(new THREE.SphereGeometry(0.045, 12, 8), mat(0xe8892b), x, h + 0.09, 0); }
      if (f.type === "desk") {
        box(0.64, 0.38, 0.03, 0x111111, 0, h + 0.29, -d / 4, 0.01);
        screen(0.6, 0.34, 0, h + 0.29, -d / 4 + 0.017);
        box(0.06, 0.1, 0.04, DARK, 0, h + 0.05, -d / 4 - 0.02);
        box(0.2, 0.012, 0.14, DARK, 0, h + 0.006, -d / 4);
        box(0.4, 0.02, 0.14, 0x2b2f36, 0, h + 0.01, d / 6);
      }
      break;
    case "chair":
      box(w, 0.05, d, WOOD, 0, 0.45, 0, 0.02);
      box(w - 0.04, 0.04, d - 0.08, 0xb9a48c, 0, 0.49, 0.02, 0.02);
      for (const sx of [-1, 1]) box(0.04, h - 0.45, 0.04, DARK, sx * (w / 2 - 0.04), 0.45 + (h - 0.45) / 2, -d / 2 + 0.03);
      box(w, 0.16, 0.035, WOOD, 0, h - 0.09, -d / 2 + 0.03);
      legs(0.43, DARK);
      break;
    case "bed":
      box(w, 0.28, d, WOOD, 0, 0.14, 0);
      box(w - 0.08, 0.18, d - 0.08, WHITE, 0, 0.37, 0, 0.07);
      box(w - 0.02, 0.12, d * 0.64, 0x6f8fc9, 0, 0.48, d * 0.17, 0.05);
      box(w, 0.04, 0.22, 0xdfe6f2, 0, 0.545, -d * 0.13, 0.015);
      box(w, 0.9, 0.08, WOOD, 0, 0.45, -d / 2 + 0.04);
      for (const s of w > 1.2 ? [-1, 1] : [0]) box(Math.min(0.62, w * 0.6), 0.13, 0.36, 0xffffff, (s * w) / 4, 0.52, -d / 2 + 0.33, 0.06);
      break;
    case "wardrobe":
      box(w, h, d, 0xcdb294, 0, h / 2, 0);
      box(0.015, h - 0.1, 0.01, DARK, 0, h / 2, d / 2 + 0.005);
      for (const s of [-1, 1]) box(0.03, 0.18, 0.03, DARK, s * 0.07, h / 2, d / 2 + 0.02);
      break;
    case "shelf":
      for (const s of [-1, 1]) box(0.04, h, d, WOOD, s * (w / 2 - 0.02), h / 2, 0);
      for (let i = 0; i <= 4; i++) box(w, 0.035, d, WOOD, 0, 0.03 + (i * (h - 0.05)) / 4, 0);
      for (let i = 0; i < 4; i++) box(w * 0.4, 0.28, d * 0.7, CHAIN[i], (i % 2 ? 1 : -1) * w * 0.2, 0.19 + (i * (h - 0.05)) / 4, 0);
      break;
    case "kitchen":
      box(w, h - 0.04, d, WHITE, 0, (h - 0.04) / 2, 0);
      box(w + 0.02, 0.04, d + 0.02, DARK, 0, h - 0.02, 0);
      box(0.56, 0.01, 0.46, 0x111111, -w / 4, h + 0.005, 0);
      for (const x of [-0.13, 0.13]) for (const z of [-0.11, 0.11]) cyl(0.08, 0.08, 0.006, 0x3a3f47, -w / 4 + x, h + 0.012, z);
      box(0.48, 0.012, 0.38, 0x9ca3af, w / 4, h + 0.006, 0);
      box(0.38, 0.012, 0.28, 0x6b7280, w / 4, h + 0.012, 0);
      cyl(0.018, 0.018, 0.22, 0xd7dbe0, w / 4, h + 0.11, -d / 2 + 0.07);
      box(0.03, 0.025, 0.16, 0xd7dbe0, w / 4, h + 0.22, -d / 2 + 0.14);
      for (let i = 0, n = Math.max(1, Math.round(w / 0.6)); i < n; i++) {
        const x = -w / 2 + (w / n) * (i + 0.5);
        box(w / n - 0.03, h - 0.16, 0.015, 0xf6f7f9, x, (h - 0.04) / 2, d / 2);
        box(0.16, 0.02, 0.025, DARK, x, h - 0.17, d / 2 + 0.018);
      }
      break;
    case "fridge":
    case "washer":
      box(w, h, d, WHITE, 0, h / 2, 0);
      if (f.type === "washer") add(new THREE.TorusGeometry(w * 0.25, 0.03, 10, 28), mat(DARK), 0, h * 0.45, d / 2);
      else box(0.03, 0.5, 0.04, DARK, w / 2 - 0.08, h * 0.62, d / 2 + 0.02);
      box(0.06, 0.03, 0.01, ctx.on ? 0x22c55e : 0x6b7280, -w / 2 + 0.1, h - 0.07, d / 2 + 0.006);
      break;
    case "bathtub":
      box(w, h - 0.14, d, WHITE, 0, (h - 0.14) / 2, 0, 0.08);
      for (const sz of [-1, 1]) box(w, 0.18, 0.08, WHITE, 0, h - 0.09, sz * (d / 2 - 0.04), 0.04);
      for (const sx of [-1, 1]) box(0.1, 0.18, d, WHITE, sx * (w / 2 - 0.05), h - 0.09, 0, 0.04);
      box(w - 0.2, 0.02, d - 0.16, 0x9fd3f5, 0, h - 0.07, 0);
      cyl(0.02, 0.02, 0.18, 0xd7dbe0, -w / 2 + 0.05, h + 0.08, 0);
      break;
    case "toilet":
      box(w, 0.4, 0.18, WHITE, 0, h - 0.2, -d / 2 + 0.09, 0.04);
      cyl(w * 0.28, w * 0.2, 0.36, WHITE, 0, 0.18, 0.02);
      cyl(w * 0.46, w * 0.3, 0.12, WHITE, 0, 0.38, 0.09).scale.z = 1.2;
      cyl(w * 0.4, w * 0.4, 0.03, 0xdfe3e8, 0, 0.455, 0.09).scale.z = 1.2;
      break;
    case "sink":
      cyl(0.08, 0.11, h - 0.15, WHITE, 0, (h - 0.15) / 2, 0);
      box(w, 0.15, d, WHITE, 0, h - 0.075, 0);
      box(w * 0.7, 0.01, d * 0.6, 0x9fd3f5, 0, h + 0.005, 0.03);
      break;
    case "plant":
      cyl(w * 0.3, w * 0.22, 0.35, 0xc2703d, 0, 0.175, 0);
      for (const [x, y, z, r] of [[0, 0.75, 0, 0.45], [0.18, 0.55, 0.08, 0.3], [-0.14, 0.95, -0.06, 0.28]])
        add(new THREE.IcosahedronGeometry(w * r, 1), mat(0x3f8f4f), x * w, y * (h / 1.1), z * d);
      break;
    case "stairs":
      for (let i = 0; i < 10; i++) box(w, ((i + 1) * h) / 10, d / 10, WOOD, 0, ((i + 1) * h) / 20, d / 2 - ((i + 0.5) * d) / 10);
      break;
    case "car":
      box(w, 0.5, d, 0x2f6fb5, 0, 0.55, 0);
      box(w * 0.9, 0.45, d * 0.5, 0x8fb8de, 0, 1.02, -d * 0.04);
      box(w * 0.92, 0.07, d * 0.4, 0x2f6fb5, 0, 1.27, -d * 0.04);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(0.32, 0.32, 0.22, 0x1f2328, sx * (w / 2 - 0.08), 0.32, sz * d * 0.31).rotation.z = Math.PI / 2;
      break;
    case "gardenlamp":
      cyl(0.03, 0.04, h - 0.18, DARK, 0, (h - 0.18) / 2, 0);
      add(new THREE.CylinderGeometry(w * 0.4, w * 0.4, 0.18, 16), new THREE.MeshBasicMaterial({ color: ctx.on ? ctx.color : 0x8b919b }), 0, h - 0.09, 0);
      cyl(w * 0.55, w * 0.55, 0.04, DARK, 0, h + 0.02, 0);
      break;
    case "tree":
      cyl(0.09, 0.13, h * 0.45, 0x6b4423, 0, h * 0.22, 0);
      add(new THREE.IcosahedronGeometry(w * 0.45, 1), mat(0x3f7f3a), 0, h * 0.68, 0);
      add(new THREE.IcosahedronGeometry(w * 0.3, 1), mat(0x4c9443), w * 0.18, h * 0.84, 0.1);
      break;
    case "bush":
      for (let i = -1; i <= 1; i++) add(new THREE.IcosahedronGeometry(Math.min(d, w / 3) * 0.6, 1), mat(0x3f7f3a), (i * w) / 3, h * 0.45, 0);
      break;
    case "fence":
      for (const y of [0.35, 0.8]) box(w, 0.08, 0.04, WOOD, 0, y * h, 0);
      for (let i = 0, n = Math.max(2, Math.round(w / 0.25)); i <= n; i++) box(0.07, h, 0.05, WOOD, -w / 2 + (i * w) / n, h / 2, 0);
      break;
    case "pool":
      box(w, h, d, 0xd6d3cd, 0, h / 2, 0);
      add(new THREE.BoxGeometry(w - 0.25, 0.02, d - 0.25), ctx.on ? new THREE.MeshBasicMaterial({ color: 0x38d6f5 }) : mat(0x2b8fd0), 0, h + 0.005, 0);
      break;
    case "rug":
      box(w, 0.02, d, 0xa8655f, 0, 0.012, 0);
      box(w - 0.2, 0.022, d - 0.2, 0xd6b7a0, 0, 0.013, 0);
      break;
  }
  return g;
}
