// Datenmodell, Geometrie und Geräte-Hilfsfunktionen
export const uid = () => Math.random().toString(36).slice(2, 9);
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const emptyPlan = () => ({ version: 1, floors: [{ id: uid(), name: "Erdgeschoss", rooms: [], openings: [], devices: [], furniture: [] }] });
// Ältere Pläne ohne Möbel ergänzen
export function normalize(plan) {
  for (const f of plan.floors) f.furniture ||= [];
  return plan;
}

export const domainOf = (e) => (e || "").split(".")[0];
export const DOMAINS = ["light", "switch", "climate", "media_player", "cover", "fan", "lock", "vacuum", "lawn_mower", "binary_sensor", "sensor", "camera", "input_boolean", "scene", "script", "humidifier", "siren", "valve"];
export const ACTIVE = ["on", "open", "opening", "playing", "unlocked", "cleaning", "mowing", "heat", "cool", "heat_cool", "auto", "dry", "fan_only", "tilted", "gekippt", "offen"];

export function isOpen(st) {
  return !!st && ["on", "open", "opening", "tilted", "gekippt", "offen", "kipp"].includes(st.state);
}
export const isTilted = (st) => !!st && ["tilted", "gekippt", "kipp"].includes(st.state);

// Im Dashboard selbst gewählte Symbole: { "sensor.x": "mdi:water" }
let ownIcons = {};
export const setOwnIcons = (map) => (ownIcons = map || {});
export const ownIcon = (entity) => ownIcons[entity] || null;
export const cleanIcon = (text) => { const t = String(text || "").trim().toLowerCase(); return !t ? "" : /^[a-z0-9_-]+:[a-z0-9_-]+$/.test(t) ? t : /^[a-z0-9-]+$/.test(t) ? `mdi:${t}` : null; };

export function iconFor(entity, st) {
  if (ownIcons[entity]) return ownIcons[entity];
  if (st?.attributes?.icon) return st.attributes.icon;
  const d = domainOf(entity), dc = st?.attributes?.device_class, on = st && ACTIVE.includes(st.state);
  if (d === "binary_sensor") return ({ motion: "mdi:motion-sensor", occupancy: "mdi:motion-sensor", window: "mdi:window-open", door: "mdi:door", smoke: "mdi:smoke-detector", moisture: "mdi:water-alert" })[dc] || "mdi:checkbox-blank-circle-outline";
  if (d === "sensor") return ({ temperature: "mdi:thermometer", humidity: "mdi:water-percent", power: "mdi:flash", energy: "mdi:meter-electric", battery: "mdi:battery", illuminance: "mdi:brightness-5", carbon_dioxide: "mdi:molecule-co2", pressure: "mdi:gauge", moisture: "mdi:sprout" })[dc] || "mdi:eye";
  return ({ light: on ? "mdi:lightbulb-on" : "mdi:lightbulb-outline", switch: "mdi:power-socket-de", climate: "mdi:thermostat", media_player: "mdi:speaker", cover: "mdi:window-shutter", fan: "mdi:fan", lock: on ? "mdi:lock-open" : "mdi:lock", vacuum: "mdi:robot-vacuum", lawn_mower: "mdi:robot-mower", device_tracker: "mdi:map-marker", water_heater: "mdi:water-boiler", remote: "mdi:remote", button: "mdi:gesture-tap-button", camera: "mdi:cctv", scene: "mdi:palette", script: "mdi:script-text-play", input_boolean: "mdi:toggle-switch", humidifier: "mdi:air-humidifier", siren: "mdi:alarm-light", valve: "mdi:valve" })[d] || "mdi:help-circle-outline";
}

export function defaultHeight(entity) {
  return ({ light: 2.2, climate: 1.1, media_player: 0.9, camera: 2.2, fan: 2.0, vacuum: 0.2 })[domainOf(entity)] ?? 1.1;
}

export function lightColor(st) {
  const a = st?.attributes || {};
  if (a.rgb_color) return a.rgb_color;
  const k = a.color_temp_kelvin;
  if (k) {
    const t = Math.min(1, Math.max(0, (k - 2200) / 4300));
    return [255, Math.round(170 + 75 * t), Math.round(80 + 175 * t)];
  }
  return [255, 200, 110];
}
export const brightness = (st) => (st?.attributes?.brightness ?? 255) / 255;

export function pointInPoly([x, y], pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

export function centroid(pts) {
  let a = 0, cx = 0, cy = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
    const f = x1 * y2 - x2 * y1;
    a += f; cx += (x1 + x2) * f; cy += (y1 + y2) * f;
  }
  if (Math.abs(a) < 1e-6) return pts[0];
  return [cx / (3 * a), cy / (3 * a)];
}

export function projectOnSegment([px, py], [ax, ay], [bx, by]) {
  const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy || 1e-9;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2));
  const x = ax + t * dx, y = ay + t * dy;
  return { x, y, t, dist: Math.hypot(px - x, py - y), len: Math.sqrt(l2), angle: Math.atan2(dy, dx) };
}

// Wände aus den Raumkanten; übereinanderliegende Kanten benachbarter Räume werden zusammengefasst
export function wallsOf(floor) {
  const lines = [];
  for (const r of floor.rooms) {
    for (let i = 0; i < r.points.length; i++) {
      const a = r.points[i], b = r.points[(i + 1) % r.points.length];
      let ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      if (ang < -1e-6) ang += Math.PI;
      if (ang >= Math.PI - 1e-6) ang -= Math.PI;
      const ux = Math.cos(ang), uy = Math.sin(ang);
      const off = -a[0] * uy + a[1] * ux;
      const s = a[0] * ux + a[1] * uy, e = b[0] * ux + b[1] * uy;
      let line = lines.find((l) => Math.abs(l.ang - ang) < 0.01 && Math.abs(l.off - off) < 0.08);
      if (!line) lines.push((line = { ang, off, ux, uy, iv: [] }));
      line.iv.push([Math.min(s, e), Math.max(s, e)]);
    }
  }
  const walls = [];
  for (const l of lines) {
    l.iv.sort((p, q) => p[0] - q[0]);
    const merged = [];
    for (const [s, e] of l.iv) {
      const last = merged[merged.length - 1];
      if (last && s <= last[1] + 0.02) last[1] = Math.max(last[1], e);
      else merged.push([s, e]);
    }
    const at = (s) => [s * l.ux - l.off * l.uy, s * l.uy + l.off * l.ux];
    for (const [s, e] of merged) walls.push({ a: at(s), b: at(e), len: e - s, ang: l.ang });
  }
  return walls;
}

// --- Bereiche, Lampen, Tageslicht ---
export const KINDS = { room: "Zimmer", garage: "Garage", carport: "Carport", terrace: "Terrasse / Balkon", garden: "Garten", driveway: "Einfahrt / Hof" };
export const kindOf = (r) => r.kind || "room";
export const hasWalls = (r) => ["room", "garage"].includes(kindOf(r));

export const areaOf = (pts) => Math.abs(pts.reduce((a, [x, y], i) => { const [u, v] = pts[(i + 1) % pts.length]; return a + x * v - u * y; }, 0)) / 2;

// Bereich an einem Punkt: Gebäude vor Außenflächen, dann der kleinste (Garten darf das Haus umschließen)
export function roomAt(floor, p) {
  return floor.rooms.filter((r) => pointInPoly(p, r.points)).sort((a, b) => hasWalls(b) - hasWalls(a) || areaOf(a.points) - areaOf(b.points))[0] || null;
}

// Deko, die nur schwach leuchtet
const GLOWING = ["candle", "snowman", "starlight", "pumpkin", "pumpkins", "ghost", "skeleton", "cauldron", "candlearch", "pyramid", "adventwreath", "reindeer", "candycane", "icicles", "cake", "discoball", "heart", "lantern", "firebowl", "bats", "web"];
// Möbel, die als Lampe gelten: [Lichthöhe, Stärke]
export const LAMP_TYPES = { ceilinglamp: [2.1, 1], pendant: [1.42, 1], pendantbar: [1.42, 1], chandelier: [1.6, 1], spots: [2.1, 1], tracklight: [2.05, 1], walllamp: [1.2, 0.8], floorlamp: [1.4, 1], gardenlamp: [0.8, 0.8], tablelamp: [1.0, 0.7], ledstrip: [1.0, 0.7], stringlights: [1.6, 0.7] };

export function lampsOf(floor, states) {
  const out = [];
  const add = (o, h, strength = 1, noRays = false) => {
    const st = o.entity && states[o.entity];
    if (st?.state !== "on") return;
    const level = brightness(st);
    out.push({ x: o.x, y: o.y, h, level, color: lightColor(st), strength, noRays });
  };
  for (const d of floor.devices) if (domainOf(d.entity) === "light" || d.lamp) add(d, Math.min(d.h, 2.4));
  for (const m of floor.furniture) {
    if (LAMP_TYPES[m.type]) add(m, ...LAMP_TYPES[m.type]);
    else if (GLOWING.includes(m.type)) add(m, 0.8, 0.2, true);
    else if (m.type === "xmastree") add(m, 1.0, 0.3);
  }
  // Ein laufender Fernseher leuchtet schwach bläulich in den Raum
  for (const m of floor.furniture) {
    const st = ["tv", "walltv", "projscreen"].includes(m.type) && m.entity && states[m.entity];
    if (st && !["off", "standby", "unavailable", "unknown"].includes(st.state)) out.push({ x: m.x, y: m.y, h: 0.9, level: 0.1, color: [120, 170, 255], strength: 0.8, noRays: true });
  }
  return out;
}

// 0 = Nacht, 1 = heller Tag
export function daylight(states, mode = "auto", now = new Date()) {
  if (mode === "day") return 1;
  if (mode === "night") return 0;
  const sun = states["sun.sun"];
  if (sun?.attributes.elevation != null) return Math.max(0, Math.min(1, (sun.attributes.elevation + 4) / 10));
  if (sun) return sun.state === "above_horizon" ? 1 : 0;
  const h = now.getHours() + now.getMinutes() / 60;
  return h >= 7 && h < 18 ? 1 : 0;
}

// Wie viel Tageslicht durch Fenster (und offene Garagentore) in einen Raum fällt, 0..1
export function windowLight(floor, room, states, isGlass = () => false) {
  let best = 0;
  for (const o of floor.openings) {
    const onEdge = room.points.some((v, i) => projectOnSegment([o.x, o.y], v, room.points[(i + 1) % room.points.length]).dist < 0.15);
    if (!onEdge) continue;
    const cover = o.cover && states[o.cover];
    const position = cover ? (cover.attributes.current_position ?? (cover.state === "closed" ? 0 : 100)) : 100;
    if (o.type === "window" || isGlass(o)) best = Math.max(best, 0.08 + 0.92 * (position / 100));
    else if (o.type === "garage" && (isOpen(states[o.entity]) || (cover && position > 0))) best = Math.max(best, cover ? position / 100 : 1);
  }
  return best;
}

// --- Entitäten eines Raums ---
// room.ents speichert nur Abweichungen vom Standard: { "sensor.x": false, ... }
// Standard: sichtbar, außer in HA versteckte sowie Diagnose- und Konfigurations-Entitäten
export function areaEntities(room, hass) {
  if (!room?.area) return [];
  const { entities = {}, devices = {}, states } = hass;
  return Object.values(entities).filter((e) => (e.area_id || devices[e.device_id]?.area_id) === room.area && states[e.entity_id]).map((e) => e.entity_id);
}
export function entityShown(id, room, hass) {
  if (room.ents && id in room.ents) return room.ents[id];
  const e = hass.entities?.[id];
  return !e?.hidden && !e?.entity_category;
}
// Im Raum platzierte Entitäten (Geräte, Möbel, Fenster und Türen)
export function placedEntities(floor, room) {
  const mine = (p) => roomAt(floor, [p.x, p.y]) === room, pts = room.points;
  const onEdge = (o) => pts.some((v, i) => projectOnSegment([o.x, o.y], v, pts[(i + 1) % pts.length]).dist < 0.15);
  return [...floor.devices.filter(mine).map((d) => d.entity), ...floor.furniture.filter(mine).map((m) => m.entity), ...floor.openings.filter(onEdge).flatMap((o) => [o.entity, o.cover, o.lock])].filter(Boolean);
}

// --- Temperatur und Luftfeuchtigkeit eines Bereichs ---
// room.temp / room.hum: Entität, "none" (nicht anzeigen) oder leer (automatisch)
export function measure(id, hass, kind) {
  const s = id && hass.states[id];
  if (!s || ["unavailable", "unknown"].includes(s.state)) return null;
  const a = s.attributes, d = domainOf(id);
  const v = d === "weather" ? a[kind === "temp" ? "temperature" : "humidity"] : ["climate", "water_heater", "humidifier"].includes(d) ? a[kind === "temp" ? "current_temperature" : "current_humidity"] : s.state;
  const n = v == null || v === "" ? NaN : Number(v);
  return Number.isNaN(n) ? null : n;
}
// Kommt die Entität als Quelle in Frage?
export function canMeasure(id, hass, kind) {
  const a = hass.states[id]?.attributes || {}, d = domainOf(id);
  if (d === "sensor") return a.device_class ? a.device_class === (kind === "temp" ? "temperature" : "humidity") : kind === "temp" && ["°C", "°F"].includes(a.unit_of_measurement);
  if (d === "weather") return true;
  return d === "climate" && a[kind === "temp" ? "current_temperature" : "current_humidity"] != null;
}
export function measureSource(floor, room, hass, kind, auto = false) {
  const chosen = auto ? "" : room[kind];
  if (chosen === "none") return null;
  if (chosen) return chosen;
  // Automatik: Vorgabe des HA-Bereichs, dann im Raum platzierte Geräte
  const area = hass.areas?.[room.area]?.[kind === "temp" ? "temperature_entity_id" : "humidity_entity_id"];
  return [area, ...placedEntities(floor, room).filter((id) => domainOf(id) !== "weather" && canMeasure(id, hass, kind))].find((id) => measure(id, hass, kind) != null) || null;
}
export function roomClimate(floor, room, hass) {
  const t = measureSource(floor, room, hass, "temp"), h = measureSource(floor, room, hass, "hum");
  return { temp: measure(t, hass, "temp"), hum: measure(h, hass, "hum"), ids: [t, h].filter(Boolean) };
}

// Was auf der Raumseite steht: [{ id, on, standard }]
// Ein Sensor, dessen Wert oben schon als Ring steht, ist unten standardmäßig aus.
// "@temp" und "@hum" in room.ents blenden die Ringe selbst aus.
export function roomItems(floor, room, hass) {
  const placed = new Set(placedEntities(floor, room)), air = [], above = new Set();
  for (const kind of ["temp", "hum"]) {
    const id = measureSource(floor, room, hass, kind);
    if (!id || id.startsWith("weather.") || !hass.states[id]) continue;
    air.push(id);
    if (room.ents?.[`@${kind}`] !== false && id.startsWith("sensor.")) above.add(id);
  }
  return [...new Set([...placed, ...air, ...areaEntities(room, hass)])].filter((id) => hass.states[id]).map((id) => {
    const standard = above.has(id) ? false : placed.has(id) || air.includes(id) || entityShown(id, { ...room, ents: null }, hass);
    return { id, standard, above: above.has(id), on: room.ents?.[id] ?? standard };
  });
}
// Speichert nur Abweichungen vom Standard
export function setRoomItem(room, id, on, standard) {
  const ents = { ...room.ents };
  delete ents[id];
  if (on !== standard) ents[id] = on;
  if (Object.keys(ents).length) room.ents = ents; else delete room.ents;
}
