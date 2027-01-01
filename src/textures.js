// Selbst erzeugte Texturen (keine externen Dateien nötig)
import * as THREE from "three";

// Beläge nach Gruppen für die Auswahl im Editor
export const FLOOR_GROUPS = {
  Innen: { parquet: "Parkett", parquet_light: "Parkett hell", parquet_dark: "Parkett dunkel", tiles: "Fliesen", tiles_dark: "Fliesen dunkel", checker: "Schachbrett-Fliesen", carpet: "Teppichboden" },
  Außen: { paver: "Pflaster", cobble: "Kopfsteinpflaster", asphalt: "Teer / Asphalt", concrete: "Beton", stone: "Steinplatten", gravel: "Kies / Schotter", grasspaver: "Rasengitter", sand: "Sand", deck: "Holzdielen", grass: "Rasen" },
};
export const FLOOR_TYPES = { auto: "Automatisch", ...FLOOR_GROUPS.Innen, ...FLOOR_GROUPS.Außen };

export function floorType(room) {
  if (room.floor && room.floor !== "auto") return room.floor;
  const byKind = { garden: "grass", terrace: "deck", carport: "stone", garage: "concrete", driveway: "paver" }[room.kind];
  if (byKind) return byKind;
  if (/bad|wc|küche|kueche|dusche|toilette/i.test(room.name)) return "tiles";
  if (/flur|diele|eingang|keller|hauswirtschaft/i.test(room.name)) return "stone";
  return "parquet";
}

// Fester Zufall, damit die Maserung bei jedem Neuaufbau gleich bleibt
const random = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const canvas = (w, h = w) => Object.assign(document.createElement("canvas"), { width: w, height: h });

const noise = (g, r, n, size, alpha) => {
  for (let i = 0; i < n; i++) {
    g.fillStyle = r() > 0.5 ? `rgba(255,255,255,${alpha * r()})` : `rgba(0,0,0,${alpha * r()})`;
    g.fillRect(r() * 512, r() * 512, size, size);
  }
};

const PAINT = {
  parquet(g, r) {
    for (let row = 0; row < 8; row++) {
      for (let x = -r() * 256; x < 512; x += 256) {
        const tone = `hsl(${28 + r() * 6},${38 + r() * 12}%,${50 + r() * 12}%)`;
        for (const dx of [0, 512]) { g.fillStyle = tone; g.fillRect(x + dx, row * 64, 255, 63); }
      }
      for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(80,45,20,${0.05 + r() * 0.12})`; g.fillRect(r() * 512, row * 64 + r() * 62, 30 + r() * 90, 1); }
    }
  },
  deck(g, r) {
    for (let col = 0; col < 8; col++) {
      g.fillStyle = `hsl(22,${30 + r() * 10}%,${36 + r() * 10}%)`;
      g.fillRect(col * 64, 0, 59, 512);
      for (let i = 0; i < 40; i++) { g.fillStyle = "rgba(40,20,10,.18)"; g.fillRect(col * 64 + r() * 58, r() * 512, 1, 30 + r() * 80); }
    }
  },
  tiles(g, r) {
    g.fillStyle = "#a9adb2";
    g.fillRect(0, 0, 512, 512);
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) { g.fillStyle = `hsl(200,8%,${82 + r() * 6}%)`; g.fillRect(x * 128 + 2, y * 128 + 2, 124, 124); }
    noise(g, r, 2500, 2, 0.12);
  },
  stone(g, r) {
    g.fillStyle = "#77736d";
    g.fillRect(0, 0, 512, 512);
    for (let x = 0; x < 2; x++) for (let y = 0; y < 4; y++) { g.fillStyle = `hsl(35,${6 + r() * 5}%,${60 + r() * 12}%)`; g.fillRect(x * 256 + ((y % 2) * 128) + 2, y * 128 + 2, 252, 124); if (x === 1 && y % 2) g.fillRect(2 - 0, y * 128 + 2, 124, 124); }
    noise(g, r, 5000, 3, 0.16);
  },
  carpet(g, r) { g.fillStyle = "#9b8f86"; g.fillRect(0, 0, 512, 512); noise(g, r, 30000, 3, 0.22); },
  concrete(g, r) { g.fillStyle = "#9d9e9c"; g.fillRect(0, 0, 512, 512); noise(g, r, 16000, 3, 0.14); noise(g, r, 40, 40, 0.06); },
  grass(g, r) {
    g.fillStyle = "#527d35";
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 9000; i++) { g.fillStyle = `hsl(${80 + r() * 35},${35 + r() * 30}%,${24 + r() * 28}%)`; g.fillRect(r() * 512, r() * 512, 2, 4 + r() * 6); }
  },
};
const shade = (base, filter) => (g, r) => {
  const c = canvas(512);
  PAINT[base](c.getContext("2d"), r);
  g.filter = filter;
  g.drawImage(c, 0, 0);
  g.filter = "none";
};
PAINT.parquet_light = shade("parquet", "brightness(1.3) saturate(.7)");
PAINT.parquet_dark = shade("parquet", "brightness(.55)");
PAINT.tiles_dark = shade("tiles", "brightness(.45)");
PAINT.checker = (g) => {
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) { g.fillStyle = (x + y) % 2 ? "#2b2d31" : "#e8e8e4"; g.fillRect(x * 128, y * 128, 128, 128); }
};

PAINT.paver = (g, r) => {
  // Rechteckpflaster im Läuferverband
  g.fillStyle = "#6f6a64"; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 16; y++) for (let x = -1; x < 8; x++) { const px = x * 64 + (y % 2) * 32, tone = `hsl(${18 + r() * 14},${5 + r() * 7}%,${54 + r() * 13}%)`; for (const dx of x < 0 ? [0, 512] : [0]) { g.fillStyle = tone; g.fillRect(px + dx + 1.5, y * 32 + 1.5, 61, 29); g.fillStyle = "rgba(255,255,255,.13)"; g.fillRect(px + dx + 1.5, y * 32 + 1.5, 61, 2); } }
  noise(g, r, 5000, 2, 0.14);
};
PAINT.cobble = (g, r) => {
  g.fillStyle = "#4d4a47"; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) { const s = 512 / 12, px = x * s + s / 2 + (r() - 0.5) * 5, py = y * s + s / 2 + (r() - 0.5) * 5, l = 46 + r() * 20; g.fillStyle = `hsl(${25 + r() * 20},${3 + r() * 6}%,${l}%)`; g.beginPath(); g.roundRect(px - s * 0.44, py - s * 0.42, s * (0.84 + r() * 0.06), s * 0.84, 11); g.fill(); g.fillStyle = "rgba(255,255,255,.14)"; g.beginPath(); g.ellipse(px - 4, py - 6, s * 0.24, s * 0.16, 0, 0, 7); g.fill(); }
  noise(g, r, 3500, 2, 0.12);
};
PAINT.asphalt = (g, r) => { g.fillStyle = "#45474b"; g.fillRect(0, 0, 512, 512); noise(g, r, 34000, 2, 0.2); for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(190,190,190,${0.12 + r() * 0.25})`; g.fillRect(r() * 512, r() * 512, 2, 2); } };
PAINT.gravel = (g, r) => { g.fillStyle = "#8d877d"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 5200; i++) { g.fillStyle = `hsl(${28 + r() * 22},${4 + r() * 11}%,${44 + r() * 36}%)`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 3 + r() * 5, 2.5 + r() * 3.5, r() * 3, 0, 7); g.fill(); } };
PAINT.sand = (g, r) => { g.fillStyle = "#d8c196"; g.fillRect(0, 0, 512, 512); noise(g, r, 26000, 2, 0.13); };
PAINT.grasspaver = (g, r) => { PAINT.grass(g, r); g.strokeStyle = "#aaa79f"; g.lineWidth = 17; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) g.strokeRect(x * 128, y * 128, 128, 128); g.lineWidth = 12; for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.beginPath(); g.moveTo(x * 128 + 64, y * 128); g.lineTo(x * 128 + 128, y * 128 + 64); g.lineTo(x * 128 + 64, y * 128 + 128); g.lineTo(x * 128, y * 128 + 64); g.closePath(); g.stroke(); } };

// Kantenlänge eines Texturbildes in Metern
export const TILE_M = { parquet: 2, deck: 1.2, tiles: 1.6, stone: 2, carpet: 2, concrete: 3, grass: 2.5, parquet_light: 2, parquet_dark: 2, tiles_dark: 1.6, checker: 1.6, paver: 1.6, cobble: 1.4, asphalt: 2.5, gravel: 1.5, sand: 2.5, grasspaver: 1.6 };

const painted = new Map(), textures = new Map();
export function floorCanvas(type, color) {
  const key = color ? `${type}${color}` : type;
  if (!painted.has(key)) {
    const c = canvas(512), g = c.getContext("2d");
    if (color) {
      // Eigene Farbe: Maserung und Fugen bleiben als Helligkeit erhalten
      g.drawImage(floorCanvas(type), 0, 0);
      const img = g.getImageData(0, 0, 512, 512), d = img.data;
      const rgb = [1, 3, 5].map((k) => parseInt(color.slice(k, k + 2), 16));
      let sum = 0;
      for (let k = 0; k < d.length; k += 4) sum += d[k] * 0.3 + d[k + 1] * 0.6 + d[k + 2] * 0.1;
      const mean = sum / (d.length / 4) || 1;
      for (let k = 0; k < d.length; k += 4) {
        const f = (d[k] * 0.3 + d[k + 1] * 0.6 + d[k + 2] * 0.1) / mean;
        for (let n = 0; n < 3; n++) d[k + n] = rgb[n] * f;
      }
      g.putImageData(img, 0, 0);
    } else (PAINT[type] || PAINT.parquet)(g, random(type.length * 977 + 13));
    painted.set(key, c);
  }
  return painted.get(key);
}
const toTexture = (c, repeat) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};
export function floorTexture(type, color) {
  const key = color ? `${type}${color}` : type;
  if (!textures.has(key)) textures.set(key, toTexture(floorCanvas(type, color), true));
  return textures.get(key);
}

// Fernsehbild: Sonnenuntergang am Bergsee
function paintScreen() {
  const c = canvas(640, 360), g = c.getContext("2d"), r = random(42);
  const sky = g.createLinearGradient(0, 0, 0, 230);
  [[0, "#1e2a6b"], [0.45, "#8e4a8f"], [0.75, "#f0746a"], [1, "#ffd27a"]].forEach(([p, col]) => sky.addColorStop(p, col));
  g.fillStyle = sky;
  g.fillRect(0, 0, 640, 230);
  g.fillStyle = "#fff3b0";
  g.beginPath(); g.arc(400, 185, 38, 0, 7); g.fill();
  const ridge = (color, pts) => { g.fillStyle = color; g.beginPath(); g.moveTo(0, 232); pts.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(640, 232); g.fill(); };
  ridge("#6d4a86", [[0, 170], [90, 105], [170, 170], [260, 125], [340, 200], [470, 150], [560, 100], [640, 160]]);
  ridge("#392b5c", [[0, 200], [60, 170], [150, 215], [290, 180], [380, 228], [500, 190], [640, 210]]);
  const water = g.createLinearGradient(0, 230, 0, 360);
  water.addColorStop(0, "#e8906f");
  water.addColorStop(1, "#1b2250");
  g.fillStyle = water;
  g.fillRect(0, 230, 640, 130);
  for (let i = 0; i < 90; i++) { const y = 234 + r() * 120, spread = 20 + (y - 230) * 0.9; g.fillStyle = `rgba(255,235,160,${0.2 + r() * 0.5})`; g.fillRect(400 + (r() - 0.5) * spread - 12, y, 8 + r() * 24, 2); }
  g.fillStyle = "#14132b";
  for (let i = 0; i < 46; i++) {
    const x = i < 26 ? r() * 150 : 520 + r() * 130, h = 35 + r() * 75, base = 325 + r() * 40;
    g.beginPath(); g.moveTo(x, base - h); g.lineTo(x + h * 0.2, base); g.lineTo(x - h * 0.2, base); g.fill();
  }
  return c;
}
let screen;
export const screenTexture = () => (screen ||= toTexture(paintScreen()));

// Läuft etwas mit Titelbild, zeigt der Fernseher dieses Bild
const covers = new Map();
export function coverTexture(url, onLoad) {
  if (!covers.has(url)) {
    covers.set(url, null);
    const img = new Image();
    img.onload = () => {
      const c = canvas(640, 360), g = c.getContext("2d");
      const fill = Math.max(640 / img.width, 360 / img.height), fit = Math.min(640 / img.width, 360 / img.height);
      g.filter = "blur(18px) brightness(.5)";
      g.drawImage(img, (640 - img.width * fill) / 2, (360 - img.height * fill) / 2, img.width * fill, img.height * fill);
      g.filter = "none";
      g.drawImage(img, (640 - img.width * fit) / 2, (360 - img.height * fit) / 2, img.width * fit, img.height * fit);
      covers.set(url, toTexture(c));
      onLoad();
    };
    img.src = url;
  }
  return covers.get(url);
}

// Weicher Schatten unter Möbeln bzw. Verlauf entlang der Wände
const soft = {};
export function shadowTexture(kind) {
  if (!soft[kind]) {
    const c = canvas(64), g = c.getContext("2d");
    if (kind === "edge") {
      const gr = g.createLinearGradient(0, 0, 0, 64);
      gr.addColorStop(0, "rgba(0,0,0,.5)");
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr;
      g.fillRect(0, 0, 64, 64);
    } else {
      g.filter = "blur(7px)";
      g.fillStyle = "rgba(0,0,0,.55)";
      g.fillRect(11, 11, 42, 42);
    }
    soft[kind] = new THREE.CanvasTexture(c);
  }
  return soft[kind];
}
