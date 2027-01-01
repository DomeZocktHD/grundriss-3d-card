// Einrasten an Wänden: Gegenstände liegen bündig an und ragen nie in eine Wand hinein
import { FURNITURE, autoLook } from "./furniture.js";
import { DECO_MOUNTED } from "./deco.js";
import { domainOf, hasWalls, wallsOf } from "./model.js";

const HALF = 0.07, GAP = 0.004, NEAR = 0.22;
// Hängen immer an der Wand: drehen sich beim Ziehen von selbst mit dem Rücken zur Wand
const MOUNTED = ["walllamp", "radiator", "ac", "walltv", "walltablet", "thermostat", "wallbox", "hood", "mirror", "camera", "starlight", "ledstrip", "projscreen", ...DECO_MOUNTED];
// Stehen üblicherweise mit dem Rücken an der Wand: werden beim Einfügen passend gedreht
const BACKED = [...MOUNTED, "tv", "wardrobe", "shelf", "kitchen", "sofa", "bed", "desk", "piano", "dresser", "nightstand", "fireplace", "washer", "dryer", "dishwasher", "oven", "fridge", "toilet", "sink", "bathtub", "battery", "boiler", "acmobile", "acoutdoor", "crib", "bunkbed", "server"];
const CEILING = ["ceilinglamp", "pendant", "pendantbar", "chandelier", "spots", "ceilingfan"];
const FREE = ["underfloor", "fence", "stringlights"];

// Grundfläche eines Plan-Elements; null = Lampe, Sensor usw. ohne feste Größe
export function footprint(o, states) {
  if (o.type) return FREE.includes(o.type) ? null : { type: o.type, w: o.w, d: o.d };
  const look = autoLook(o.entity, states[o.entity]), d = domainOf(o.entity);
  if (look) return { type: look, w: FURNITURE[look][1], d: FURNITURE[look][2] };
  if (d === "climate") return { type: "radiator", w: 0.64, d: 0.12 };
  if (d === "media_player") return { type: "", w: 0.24, d: 0.22 };
  return null;
}

// Halbe Ausdehnung der gedrehten Grundfläche in Richtung (x, y)
const reach = (b, rot, x, y) => { const a = (rot * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return (Math.abs(c * x + s * y) * b.w + Math.abs(-s * x + c * y) * b.d) / 2; };

const edges = (floor) => wallsOf({ rooms: floor.rooms.filter(hasWalls) }).map((w) => ({ ...w, ux: (w.b[0] - w.a[0]) / w.len, uy: (w.b[1] - w.a[1]) / w.len }));

// Setzt o bündig; align: "always" dreht Wandgeräte mit, "new" dreht auch Möbel mit Rückwand.
// Liefert die berührten Wände zum Hervorheben
export function settle(o, floor, states, { align = "always", snap = true } = {}) {
  const box = footprint(o, states);
  if (!box) return [];
  if (CEILING.includes(box.type)) snap = false;
  const walls = edges(floor), list = align === "new" ? BACKED : align === "always" ? MOUNTED : [];
  const at = (w) => { const dx = o.x - w.a[0], dy = o.y - w.a[1]; return { t: dx * w.ux + dy * w.uy, s: -dx * w.uy + dy * w.ux }; };
  if (list.includes(box.type)) {
    let best = null;
    for (const w of walls) { const { t, s } = at(w); if (t > -0.1 && t < w.len + 0.1 && (!best || Math.abs(s) < Math.abs(best.s))) best = { w, s }; }
    const range = MOUNTED.includes(box.type) ? 0.6 : 0.9;
    if (best && Math.abs(best.s) < range) {
      const k = best.s < 0 ? -1 : 1, { ux, uy } = best.w;
      o.rot = (Math.round((Math.atan2(uy * k, ux * k) * 180) / Math.PI) + 360) % 360;
      // Direkt an die Wand holen
      const move = k * (reach(box, o.rot, -uy, ux) + HALF + GAP) - best.s;
      o.x -= uy * move; o.y += ux * move;
    }
  }
  const touched = new Set();
  for (let pass = 0; pass < 4; pass++) {
    let moved = false;
    for (const w of walls) {
      const { t, s } = at(w), along = reach(box, o.rot || 0, w.ux, w.uy), deep = reach(box, o.rot || 0, -w.uy, w.ux) + HALF + GAP;
      const shared = Math.min(t + along, w.len + HALF) - Math.max(t - along, -HALF);
      if (shared <= 0.005) continue;
      const room = Math.abs(s) - deep;
      if (Math.abs(room) < 0.0005) { touched.add(w); continue; }
      if (room > 0 && !(snap && pass < 2 && room < NEAR && shared > 0.08)) continue;
      if (room < 0 && (t < 0 || t > w.len) && shared < -room) {
        // Steht neben dem Wandende: seitlich wegschieben statt quer durch die Wand
        const k = t < 0 ? -1 : 1;
        o.x += w.ux * k * shared; o.y += w.uy * k * shared;
      } else {
        const move = (s < 0 ? -1 : 1) * deep - s;
        o.x -= w.uy * move; o.y += w.ux * move;
        touched.add(w);
      }
      moved = true;
    }
    if (!moved) break;
  }
  o.x = +o.x.toFixed(3);
  o.y = +o.y.toFixed(3);
  return [...touched].filter((w) => Math.abs(Math.abs(at(w).s) - reach(box, o.rot || 0, -w.uy, w.ux) - HALF - GAP) < 0.02);
}

// Ragt das Element in eine Wand?
export function inWall(o, floor, states) {
  const box = footprint(o, states);
  return !!box && edges(floor).some((w) => {
    const dx = o.x - w.a[0], dy = o.y - w.a[1], t = dx * w.ux + dy * w.uy, s = -dx * w.uy + dy * w.ux;
    return Math.min(t + reach(box, o.rot || 0, w.ux, w.uy), w.len) - Math.max(t - reach(box, o.rot || 0, w.ux, w.uy), 0) > 0.02 && reach(box, o.rot || 0, -w.uy, w.ux) + HALF - Math.abs(s) > 0.01;
  });
}
