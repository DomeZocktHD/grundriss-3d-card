// Geräte- und Zusatzkatalog: Konsolen, Klima, Haushalt, Smart Home, Garten, Deko
import * as THREE from "three";
import { domainOf, ACTIVE } from "./model.js";
import { DECO, buildDeco } from "./deco.js";

// [Name, Breite, Tiefe, Höhe, passende Domänen (oder nichts), { top: steht auf Möbeln, z: feste Höhe, icon }]
const MEDIA = ["media_player", "switch", "remote", "binary_sensor"], PLUG = ["switch", "sensor", "binary_sensor"], LAMP = ["light", "switch"];
export const GADGETS = {
  ceilinglamp: ["Deckenlampe", 0.45, 0.45, 0.1, LAMP, { z: 2.1, icon: "ceiling-light" }],
  pendant: ["Hängelampe", 0.42, 0.42, 0.85, LAMP, { z: 1.35, icon: "ceiling-light" }],
  pendantbar: ["Esstischlampe (3 Schirme)", 1.1, 0.24, 0.85, LAMP, { z: 1.35, icon: "ceiling-light-multiple" }],
  chandelier: ["Kronleuchter", 0.75, 0.75, 0.9, LAMP, { z: 1.3, icon: "chandelier" }],
  spots: ["Deckenspots", 0.9, 0.9, 0.06, LAMP, { z: 2.14, icon: "ceiling-light-multiple" }],
  tracklight: ["Schienenstrahler", 1.2, 0.14, 0.22, LAMP, { z: 1.98, icon: "track-light" }],
  walllamp: ["Wandlampe", 0.2, 0.16, 0.3, LAMP, { z: 1.05, icon: "wall-sconce" }],
  ceilingfan: ["Deckenventilator", 1.2, 1.2, 0.35, ["fan", "switch"], { z: 1.9, icon: "ceiling-fan" }],
  tablelamp: ["Tischlampe", 0.25, 0.25, 0.42, LAMP, { top: 1, icon: "lamp" }],
  ledstrip: ["LED-Streifen", 1.5, 0.06, 0.04, LAMP, { z: 1.0, icon: "led-strip-variant" }],
  nightstand: ["Nachttisch", 0.45, 0.4, 0.5],
  dresser: ["Kommode", 1.2, 0.45, 0.85],
  officechair: ["Bürostuhl", 0.6, 0.6, 1.05],
  barstool: ["Barhocker", 0.38, 0.38, 0.75],
  bunkbed: ["Etagenbett", 1.0, 2.05, 1.6],
  crib: ["Babybett", 0.7, 1.3, 0.85],
  mirror: ["Spiegel", 0.6, 0.05, 1.5],
  piano: ["Klavier", 1.45, 0.6, 1.15],

  console: ["Spielkonsole (stehend)", 0.14, 0.3, 0.36, MEDIA, { top: 1, icon: "controller" }],
  consoleflat: ["Spielkonsole (liegend)", 0.34, 0.28, 0.08, MEDIA, { top: 1, icon: "controller" }],
  handheld: ["Handheld mit Dock", 0.26, 0.1, 0.17, MEDIA, { top: 1, icon: "nintendo-switch" }],
  pc: ["Gaming-PC", 0.24, 0.46, 0.48, MEDIA, { icon: "desktop-tower" }],
  laptop: ["Laptop", 0.36, 0.3, 0.24, MEDIA, { top: 1, icon: "laptop" }],
  walltv: ["Fernseher an der Wand", 1.4, 0.06, 0.8, MEDIA, { z: 0.62, icon: "television" }],
  projector: ["Beamer", 0.34, 0.28, 0.13, MEDIA, { top: 1, icon: "projector" }],
  projscreen: ["Leinwand", 2.0, 0.08, 1.35, MEDIA, { icon: "projector-screen" }],
  soundbar: ["Soundbar", 0.95, 0.1, 0.07, MEDIA, { top: 1, icon: "soundbar" }],
  standspeaker: ["Standlautsprecher", 0.24, 0.3, 1.0, MEDIA, { icon: "speaker" }],
  smartspeaker: ["Smart Speaker", 0.14, 0.14, 0.16, MEDIA, { top: 1, icon: "speaker-wireless" }],
  turntable: ["Plattenspieler", 0.44, 0.36, 0.13, MEDIA, { top: 1, icon: "record-player" }],

  ac: ["Klimaanlage (Wand)", 0.9, 0.22, 0.3, ["climate", "switch"], { z: 1.12, icon: "air-conditioner" }],
  acmobile: ["Mobile Klimaanlage", 0.45, 0.38, 0.8, ["climate", "switch"], { icon: "air-conditioner" }],
  acoutdoor: ["Wärmepumpe / Außengerät", 1.0, 0.42, 0.85, ["climate", "water_heater", "switch", "sensor", "binary_sensor"], { icon: "heat-pump-outline" }],
  underfloor: ["Fußbodenheizung", 0.6, 0.6, 0.03, ["climate", "switch", "valve"], { icon: "heating-coil" }],
  thermostat: ["Thermostat (Wand)", 0.13, 0.04, 0.13, ["climate", "sensor"], { z: 1.1, icon: "thermostat" }],
  radiator: ["Heizkörper", 0.9, 0.12, 0.6, ["climate", "switch"], { icon: "radiator" }],
  fanheater: ["Heizlüfter", 0.26, 0.18, 0.5, ["climate", "switch"], { icon: "radiator" }],
  standfan: ["Standventilator", 0.45, 0.45, 1.25, ["fan", "switch"], { icon: "fan" }],
  purifier: ["Luftreiniger", 0.3, 0.3, 0.6, ["fan", "switch"], { icon: "air-purifier" }],
  humidifier: ["Luftbefeuchter", 0.24, 0.24, 0.35, ["humidifier", "switch"], { top: 1, icon: "air-humidifier" }],
  dehumidifier: ["Luftentfeuchter", 0.35, 0.25, 0.55, ["humidifier", "switch"], { icon: "air-humidifier-off" }],
  boiler: ["Warmwasserspeicher", 0.6, 0.6, 1.4, ["water_heater", "switch", "sensor", "binary_sensor"], { icon: "water-boiler" }],

  vacuum: ["Saugroboter", 0.38, 0.5, 0.12, ["vacuum"], { icon: "robot-vacuum" }],
  stickvac: ["Akkusauger", 0.26, 0.26, 1.15, PLUG, { icon: "vacuum" }],
  dryer: ["Trockner", 0.6, 0.6, 0.85, PLUG, { icon: "tumble-dryer" }],
  dishwasher: ["Geschirrspüler", 0.6, 0.6, 0.85, PLUG, { icon: "dishwasher" }],
  oven: ["Herd mit Backofen", 0.6, 0.6, 0.9, PLUG, { icon: "stove" }],
  hood: ["Dunstabzugshaube", 0.6, 0.45, 0.35, ["fan", "switch", "light"], { z: 1.35, icon: "fan" }],
  microwave: ["Mikrowelle", 0.48, 0.36, 0.28, PLUG, { top: 1, icon: "microwave" }],
  coffee: ["Kaffeemaschine", 0.26, 0.38, 0.36, PLUG, { top: 1, icon: "coffee-maker" }],
  kettle: ["Wasserkocher", 0.18, 0.18, 0.24, PLUG, { top: 1, icon: "kettle" }],
  trash: ["Mülleimer", 0.3, 0.3, 0.6, ["sensor", "binary_sensor"], { icon: "trash-can" }],
  shower: ["Dusche", 0.9, 0.9, 1.5, ["switch", "valve", "sensor", "binary_sensor"], { icon: "shower" }],

  camera: ["Kamera", 0.12, 0.2, 0.14, ["camera", "switch"], { z: 1.3, icon: "cctv" }],
  router: ["WLAN-Router", 0.26, 0.16, 0.2, ["binary_sensor", "device_tracker", "sensor", "switch"], { top: 1, icon: "router-wireless" }],
  server: ["Server / NAS", 0.3, 0.3, 0.45, PLUG, { icon: "server" }],
  walltablet: ["Wandtablet", 0.28, 0.03, 0.2, MEDIA, { z: 1.0, icon: "tablet-dashboard" }],
  printer3d: ["3D-Drucker", 0.42, 0.42, 0.5, PLUG, { top: 1, icon: "printer-3d" }],
  printer: ["Drucker", 0.44, 0.36, 0.22, PLUG, { top: 1, icon: "printer" }],
  battery: ["Stromspeicher", 0.6, 0.25, 1.1, ["sensor", "binary_sensor", "switch"], { icon: "home-battery" }],
  wallbox: ["Wallbox", 0.3, 0.16, 0.42, ["switch", "sensor", "binary_sensor"], { z: 0.8, icon: "ev-station" }],
  aquarium: ["Aquarium", 1.0, 0.4, 0.5, ["light", "switch", "sensor"], { top: 1, icon: "fishbowl" }],
  petfeeder: ["Futterautomat", 0.24, 0.32, 0.38, ["switch", "button", "sensor", "binary_sensor"], { icon: "paw" }],
  treadmill: ["Laufband", 0.75, 1.7, 1.25, PLUG, { icon: "run" }],
  exbike: ["Heimtrainer", 0.5, 1.1, 1.2, PLUG, { icon: "bike" }],

  mower: ["Mähroboter", 0.6, 0.85, 0.25, ["lawn_mower", "vacuum", "switch"], { icon: "robot-mower" }],
  grill: ["Grill", 1.1, 0.55, 1.05, PLUG, { icon: "grill" }],
  gardentable: ["Gartentisch mit Stühlen", 1.9, 1.9, 0.74],
  parasol: ["Sonnenschirm", 2.4, 2.4, 2.1, ["cover", "switch"], { icon: "umbrella-beach" }],
  lounger: ["Sonnenliege", 0.7, 1.9, 0.6],
  hottub: ["Whirlpool", 1.9, 1.9, 0.8, ["switch", "climate", "light"], { icon: "hot-tub" }],
  trampoline: ["Trampolin", 2.6, 2.6, 0.7],
  sprinkler: ["Rasensprenger", 0.2, 0.2, 0.25, ["switch", "valve"], { icon: "sprinkler" }],
  stringlights: ["Lichterkette", 3.0, 0.1, 1.9, LAMP, { icon: "string-lights" }],
  solar: ["Solarmodul", 1.7, 1.0, 0.6, ["sensor", "binary_sensor"], { icon: "solar-power" }],
  mailbox: ["Briefkasten", 0.35, 0.2, 1.15, ["binary_sensor", "sensor"], { icon: "mailbox" }],
  bicycle: ["Fahrrad", 0.5, 1.7, 1.05],
  motorbike: ["Motorrad / Roller", 0.65, 1.9, 1.1],
  shed: ["Gartenhaus", 2.2, 1.8, 2.0],

  snowman: ["Schneemann", 0.7, 0.7, 1.45, LAMP, { icon: "snowman" }],
  candle: ["Kerzen", 0.24, 0.16, 0.2, LAMP, { top: 1, icon: "candle" }],
  starlight: ["Leuchtstern", 0.45, 0.08, 0.45, LAMP, { z: 0.95, icon: "star" }],
  ...DECO,
};

// Auf diesen Möbeln landen Tischgeräte automatisch (Höhe der Stellfläche)
export const SURFACES = { tv: 0.43, desk: 0.75, table: 0.75, coffeetable: 0.45, kitchen: 0.9, dresser: 0.85, nightstand: 0.5, washer: 0.85, dryer: 0.85, gardentable: 0.74 };
// Darunter oder darüber fährt ein Saugroboter problemlos
export const PASSABLE = ["rug", "ceilinglamp", "pendant", "pendantbar", "chandelier", "spots", "tracklight", "walllamp", "ceilingfan", "underfloor", "thermostat", "table", "coffeetable", "desk", "chair", "bed", "barstool", "ledstrip", "walltv", "ac", "camera", "wallbox", "walltablet", "starlight", "hood", "parasol", "stringlights", "vacuum", "mower", "lounger"];
export const MUSIC_TYPES = ["soundbar", "standspeaker", "smartspeaker", "turntable"];

// Läuft das verknüpfte Gerät gerade? Berücksichtigt auch Strommess- und Statussensoren
export function itemOn(s) {
  if (!s || ["unavailable", "unknown", "off"].includes(s.state)) return false;
  switch (domainOf(s.entity_id)) {
    case "sensor": {
      const unit = s.attributes.unit_of_measurement, n = Number(s.state);
      if (unit === "W" || unit === "kW") return n * (unit === "kW" ? 1000 : 1) > 5;
      return /^(on|an|run|running|wash|washing|rinsing|spinning|dry|drying|print|printing|heating|cooking|brewing|charging|active|aktiv|läuft|in_use)$/i.test(s.state);
    }
    case "climate": return s.attributes.hvac_action ? !["idle", "off"].includes(s.attributes.hvac_action) : true;
    case "media_player": return s.state !== "standby";
    case "vacuum": return s.state === "cleaning";
    case "lawn_mower": return s.state === "mowing";
    case "device_tracker": return s.state === "home";
    case "camera": case "water_heater": return true;
    default: return ACTIVE.includes(s.state);
  }
}

export const AC_TYPES = ["ac", "acmobile"];
// Was macht das Klimagerät? Bei Klimaanlagen zählt die gewählte Betriebsart, denn viele melden
// kein hvac_action oder stehen zwischendurch auf "idle". Heizkörper zeigen nur echtes Heizen.
export function climateAction(s, type) {
  if (!s || domainOf(s.entity_id) !== "climate" || ["off", "unavailable", "unknown"].includes(s.state)) return null;
  const a = s.attributes, mode = { heat: "heating", cool: "cooling", dry: "drying", fan_only: "fan" }[s.state];
  if (AC_TYPES.includes(type)) {
    if (mode) return mode;
    if (["heating", "cooling", "drying", "fan"].includes(a.hvac_action)) return a.hvac_action;
    const now = a.current_temperature, want = a.temperature ?? (now > a.target_temp_high ? a.target_temp_high : now < a.target_temp_low ? a.target_temp_low : now);
    return now == null || want == null || now === want ? "fan" : now > want ? "cooling" : "heating";
  }
  return a.hvac_action || (mode === "cooling" ? mode : type && mode) || null;
}

// t: Werkzeuge aus furniture.js; liefert optional { robot } zurück
export function buildGadget(f, h, ctx, t) {
  const { g, mat, add, box, cyl, screen, glow, legs, WOOD, DARK, WHITE, FABRIC } = t;
  const w = f.w, d = f.d, on = ctx.on, BLACK = 0x1a1d22, STEEL = 0xc3c8cf;
  const lit = (geo, color, x, y, z, off = 0x3a3f47) => add(geo, new THREE.MeshBasicMaterial({ color: on ? color : off }), x, y, z);
  const led = (color, x, y, z, bw = 0.03, bh = 0.012) => lit(new THREE.BoxGeometry(bw, bh, 0.006), color, x, y, z);
  const rod = (a, b, r, color) => {
    const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), m = cyl(r, r, p.distanceTo(q), color, ...p.clone().add(q).multiplyScalar(0.5).toArray());
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.sub(p).normalize());
    return m;
  };
  const wheel = (x, y, z, r, tube = 0.03) => { const m = add(new THREE.TorusGeometry(r, tube, 8, 28), mat(BLACK), x, y, z); m.rotation.y = Math.PI / 2; return m; };
  const pad = (x, y, z) => { box(0.15, 0.035, 0.07, 0x2b2f36, x, y, z, 0.016); for (const s of [-1, 1]) cyl(0.014, 0.014, 0.014, 0x6b7280, x + s * 0.03, y + 0.022, z); };
  const spin = (m, axis, speed) => on && ctx.anim.push((time) => (m.rotation[axis] = time * speed));
  const drum = (y, z) => {
    add(new THREE.TorusGeometry(w * 0.27, 0.028, 10, 30), mat(DARK), 0, y, z);
    const face = lit(new THREE.CircleGeometry(w * 0.26, 24), 0x7ab8ee, 0, y, z + 0.004, 0x2a3039);
    const blades = new THREE.Group();
    for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(w * 0.46, 0.022, 0.005), new THREE.MeshBasicMaterial({ color: on ? 0xe6f2ff : 0x475060 })); b.rotation.z = (i * Math.PI) / 3; blades.add(b); }
    blades.position.copy(face.position); blades.position.z += 0.006;
    g.add(blades);
    spin(blades, "z", 4);
  };
  const rotor = (r, x, y, z, color, n = 4) => {
    const fan = new THREE.Group();
    for (let i = 0; i < n; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(r * 0.95, r * 0.34, 0.01), mat(color)); b.position.x = r * 0.47; const arm = new THREE.Group(); arm.rotation.z = (i * Math.PI * 2) / n; arm.add(b); fan.add(arm); }
    fan.position.set(x, y, z);
    g.add(fan);
    add(new THREE.TorusGeometry(r, 0.014, 8, 32), mat(DARK), x, y, z + 0.01);
    spin(fan, "z", 9);
  };
  const cone = (rt, rb, ch, x, y, z) => { cyl(rt, rb, ch, 0xd9d4ca, x, y, z); };

  switch (f.type) {
    // --- Decken- und Wandlampen; y = 0 ist die Unterkante ---
    case "ceilinglamp":
      cyl(w * 0.5, w * 0.5, h * 0.45, WHITE, 0, h * 0.78, 0); lit(new THREE.CylinderGeometry(w * 0.47, w * 0.4, h * 0.55, 32), ctx.color, 0, h * 0.28, 0, 0xd9dde2); add(new THREE.TorusGeometry(w * 0.49, 0.008, 8, 40), mat(STEEL), 0, h * 0.55, 0).rotation.x = Math.PI / 2;
      if (on) glow(0, 1.1);
      break;
    case "pendant": case "pendantbar": {
      const many = f.type === "pendantbar", r = many ? Math.min(d * 0.5, w * 0.13) : w * 0.5, top = h - 0.03;
      if (many) { box(w * 0.8, 0.03, 0.06, DARK, 0, top, 0); } else cyl(0.06, 0.06, 0.03, DARK, 0, top, 0);
      for (const x of many ? [-0.34, 0, 0.34] : [0]) {
        rod([x * w, r * 0.85, 0], [x * w, top, 0], 0.005, BLACK);
        // Milchglasschirm mit dunkler Kappe: leuchtet auch von oben gesehen
        const dome = lit(new THREE.SphereGeometry(r, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), ctx.color, x * w, r * 0.12, 0, 0xd5d9df); dome.scale.y = 0.85; dome.material.side = THREE.DoubleSide;
        const cap = add(new THREE.SphereGeometry(r * 1.02, 28, 8, 0, Math.PI * 2, 0, Math.PI * 0.2), mat(0x2f343c), x * w, r * 0.12, 0); cap.scale.y = 0.87;
        if (on) { const s = ctx.glow(); s.position.set(x * w, 0, 0); s.position.y = r * 0.5; s.scale.setScalar(many ? 0.75 : 1.3); g.add(s); }
      }
      break;
    }
    case "chandelier": {
      const GOLD = 0xcfa64a; rod([0, 0.2, 0], [0, h, 0], 0.008, GOLD); cyl(0.06, 0.06, 0.03, GOLD, 0, h - 0.015, 0); add(new THREE.SphereGeometry(0.055, 18, 12), mat(GOLD), 0, 0.2, 0); add(new THREE.SphereGeometry(0.03, 14, 10), mat(GOLD), 0, 0.1, 0);
      for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3, c = Math.cos(a), s = Math.sin(a), R = w * 0.44; rod([0, 0.18, 0], [c * R * 0.6, 0.09, s * R * 0.6], 0.008, GOLD); rod([c * R * 0.6, 0.09, s * R * 0.6], [c * R, 0.17, s * R], 0.008, GOLD); cyl(0.03, 0.018, 0.016, GOLD, c * R, 0.18, s * R); cyl(0.011, 0.011, 0.07, WHITE, c * R, 0.22, s * R); const b = lit(new THREE.SphereGeometry(0.019, 12, 10), ctx.color, c * R, 0.275, s * R, 0xd9dde2); b.scale.y = 1.6; }
      if (on) glow(0.24, 1.3);
      break;
    }
    case "spots":
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const x = sx * w * 0.38, z = sz * d * 0.38; cyl(0.06, 0.06, h * 0.6, STEEL, x, h * 0.6, z); lit(new THREE.CylinderGeometry(0.045, 0.045, 0.012, 20), ctx.color, x, h * 0.26, z, 0xb9bec6); if (on) { const s = ctx.glow(); s.position.set(x, 0, z); s.scale.setScalar(0.4); g.add(s); } }
      break;
    case "tracklight":
      box(w, 0.03, 0.04, WHITE, 0, h - 0.015, 0);
      for (const x of [-0.38, -0.13, 0.13, 0.38]) { rod([x * w, h - 0.03, 0], [x * w, h * 0.5, 0], 0.008, STEEL); const head = new THREE.Group(); head.position.set(x * w, h * 0.42, 0); head.rotation.x = x > 0 === (Math.abs(x) > 0.2) ? 0.5 : -0.5; g.add(head); head.add(cyl(0.035, 0.045, 0.11, 0x2f343c, 0, 0, 0), lit(new THREE.CylinderGeometry(0.038, 0.038, 0.008, 20), ctx.color, 0, -0.057, 0, 0xb9bec6)); if (on) { const s = ctx.glow(); s.position.set(x * w, h * 0.15, 0); s.scale.setScalar(0.4); g.add(s); } }
      break;
    case "walllamp":
      box(w * 0.4, h * 0.5, 0.025, STEEL, 0, h * 0.45, -d / 2 + 0.013); rod([0, h * 0.45, -d / 2], [0, h * 0.45, 0], 0.012, STEEL); lit(new THREE.CylinderGeometry(w * 0.42, w * 0.3, h * 0.6, 24, 1, true), ctx.color, 0, h * 0.55, 0.01, 0xd9d4c8).material.side = THREE.DoubleSide;
      if (on) glow(h * 0.55, 1, 0.05);
      break;
    case "ceilingfan": {
      rod([0, 0.14, 0], [0, h, 0], 0.016, STEEL); cyl(0.07, 0.07, 0.03, STEEL, 0, h - 0.015, 0); cyl(0.1, 0.12, 0.1, WHITE, 0, 0.1, 0); add(new THREE.SphereGeometry(0.085, 20, 12), mat(0xf4f1e8), 0, 0.05, 0);
      const fan = new THREE.Group(); fan.position.y = 0.11; g.add(fan); for (let i = 0; i < 4; i++) { const arm = new THREE.Group(); arm.rotation.y = (i * Math.PI) / 2; const blade = box(w * 0.37, 0.012, 0.13, WOOD, w * 0.3, 0, 0, 0.005); blade.rotation.x = 0.18; arm.add(blade); fan.add(arm); }
      spin(fan, "y", 7);
      break;
    }
    case "tablelamp":
      cyl(w * 0.3, w * 0.34, 0.03, DARK, 0, 0.015, 0); cyl(0.012, 0.012, h * 0.55, DARK, 0, h * 0.3, 0);
      lit(new THREE.CylinderGeometry(w * 0.28, w * 0.48, h * 0.42, 24), ctx.color, 0, h * 0.78, 0, 0xc4c8cf);
      if (on) glow(h * 0.75, 0.9);
      break;
    case "ledstrip":
      lit(new THREE.BoxGeometry(w, h, d), ctx.color, 0, h / 2, 0, 0xd4d7dc);
      if (on) for (let i = -2; i <= 2; i++) { const s = ctx.glow(); s.position.set((i * w) / 5, 0, 0.06); s.scale.setScalar(0.7); s.material.opacity = 0.35; g.add(s); }
      break;
    case "nightstand":
      box(w, h - 0.08, d, WOOD, 0, 0.08 + (h - 0.08) / 2, 0); box(w - 0.08, 0.15, 0.012, 0xc59a6c, 0, h - 0.13, d / 2); box(0.1, 0.018, 0.02, DARK, 0, h - 0.13, d / 2 + 0.012);
      break;
    case "dresser":
      box(w, h - 0.08, d, 0xe4ddd1, 0, 0.08 + (h - 0.08) / 2, 0); box(w - 0.1, 0.08, d - 0.1, DARK, 0, 0.04, 0);
      for (let r = 0; r < 3; r++) for (const s of [-1, 1]) { const y = 0.22 + r * ((h - 0.16) / 3); box(w / 2 - 0.04, (h - 0.2) / 3, 0.012, 0xf3eee5, (s * w) / 4, y, d / 2); box(0.14, 0.016, 0.02, DARK, (s * w) / 4, y + 0.05, d / 2 + 0.012); }
      break;
    case "officechair":
      for (let i = 0; i < 5; i++) { const a = (i * Math.PI * 2) / 5; rod([0, 0.09, 0], [Math.cos(a) * w * 0.45, 0.06, Math.sin(a) * w * 0.45], 0.018, DARK); cyl(0.028, 0.028, 0.03, BLACK, Math.cos(a) * w * 0.45, 0.03, Math.sin(a) * w * 0.45); }
      cyl(0.025, 0.025, 0.36, DARK, 0, 0.27, 0); box(w * 0.82, 0.09, d * 0.8, 0x374151, 0, 0.48, 0.02, 0.04); box(w * 0.76, h - 0.56, 0.08, 0x374151, 0, 0.56 + (h - 0.56) / 2, -d * 0.38, 0.04);
      for (const s of [-1, 1]) box(0.05, 0.03, d * 0.45, DARK, s * w * 0.42, 0.66, 0);
      break;
    case "barstool":
      cyl(w * 0.42, w * 0.45, 0.025, STEEL, 0, 0.013, 0); cyl(0.025, 0.025, h - 0.06, STEEL, 0, h / 2, 0); cyl(w * 0.48, w * 0.44, 0.07, 0x374151, 0, h - 0.035, 0);
      break;
    case "bunkbed":
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.07, h, 0.07, WOOD, sx * (w / 2 - 0.035), h / 2, sz * (d / 2 - 0.035));
      for (const y of [0.3, 1.12]) { box(w, 0.1, d, WOOD, 0, y, 0); box(w - 0.1, 0.12, d - 0.1, WHITE, 0, y + 0.1, 0, 0.05); box(w - 0.08, 0.07, d * 0.6, 0x6f8fc9, 0, y + 0.16, d * 0.15); box(w * 0.6, 0.09, 0.3, 0xffffff, 0, y + 0.18, -d / 2 + 0.26, 0.04); }
      for (let i = 1; i < 6; i++) box(0.34, 0.03, 0.03, WOOD, 0.1, i * 0.22, d / 2 + 0.03);
      break;
    case "crib":
      box(w, 0.06, d, WHITE, 0, 0.35, 0); box(w - 0.08, 0.09, d - 0.08, 0xcfe0f2, 0, 0.42, 0, 0.04);
      for (const sx of [-1, 1]) { box(0.035, 0.035, d, WOOD, sx * (w / 2 - 0.02), h, 0); for (let i = 0; i <= 9; i++) box(0.018, h - 0.3, 0.018, WOOD, sx * (w / 2 - 0.02), 0.3 + (h - 0.3) / 2, -d / 2 + 0.03 + (i * (d - 0.06)) / 9); }
      for (const sz of [-1, 1]) box(w, h, 0.035, WOOD, 0, h / 2, sz * (d / 2 - 0.02));
      break;
    case "mirror":
      box(w, h, d, WOOD, 0, h / 2, 0); add(new THREE.PlaneGeometry(w - 0.08, h - 0.08), mat(0xcfe3f0), 0, h / 2, d / 2 + 0.003);
      break;
    case "piano":
      box(w, h, d * 0.55, 0x22242a, 0, h / 2, -d * 0.22); box(w, 0.1, d * 0.5, 0x22242a, 0, 0.68, d * 0.2); box(w - 0.14, 0.025, d * 0.26, 0xffffff, 0, 0.74, d * 0.28);
      for (let i = 0; i < 14; i++) if (![2, 6, 9, 13].includes(i)) box(0.03, 0.02, d * 0.15, BLACK, -w / 2 + 0.13 + (i * (w - 0.24)) / 13, 0.758, d * 0.23);
      for (const s of [-1, 1]) box(0.07, 0.64, 0.07, 0x22242a, s * (w / 2 - 0.05), 0.32, d * 0.38);
      break;

    // --- Medien ---
    case "console":
      box(w * 0.62, h - 0.02, d, BLACK, 0, h / 2 + 0.01, 0, 0.02); box(w, 0.02, d * 0.7, DARK, 0, 0.01, 0); led(0x4da3ff, 0, h * 0.55, d / 2 + 0.003, 0.012, h * 0.5);
      pad(w / 2 + 0.14, 0.02, 0.05);
      if (on) ctx.glowAt(0x4da3ff, 0, h * 0.5, d / 2 + 0.05, 0.6);
      break;
    case "consoleflat":
      box(w, h, d, BLACK, 0, h / 2, 0, 0.015); led(0x53d86a, w * 0.34, h * 0.55, d / 2 + 0.003, 0.03, 0.03); box(w * 0.4, 0.008, 0.008, DARK, -w * 0.14, h * 0.55, d / 2 + 0.002); pad(0, h + 0.02, 0.03);
      if (on) ctx.glowAt(0x53d86a, w * 0.34, h * 0.55, d / 2 + 0.04, 0.4);
      break;
    case "handheld":
      box(w * 0.66, h * 0.6, d, BLACK, 0, h * 0.3, 0); box(w * 0.68, h * 0.72, 0.02, BLACK, 0, h * 0.62, 0.012, 0.008);
      for (const [s, c] of [[-1, 0x3fb7d9], [1, 0xf0685c]]) box(w * 0.15, h * 0.72, 0.024, c, s * w * 0.41, h * 0.62, 0.012, 0.01);
      screen(w * 0.58, h * 0.55, 0, h * 0.64, 0.024);
      break;
    case "pc": {
      box(w, h, d, BLACK, 0, h / 2, 0, 0.015); add(new THREE.PlaneGeometry(d * 0.86, h * 0.84), mat(0x2c323c), w / 2 + 0.002, h / 2, 0).rotation.y = Math.PI / 2;
      const rings = [0.26, 0.5, 0.74].map((y) => lit(new THREE.TorusGeometry(w * 0.3, 0.014, 8, 26), 0x8b5cf6, 0, h * y, d / 2 + 0.006));
      const inner = lit(new THREE.BoxGeometry(0.01, 0.03, d * 0.6), 0x8b5cf6, w / 2 + 0.006, h * 0.45, 0);
      if (on) ctx.anim.push((time) => [...rings, inner].forEach((m, i) => m.material.color.setHSL((time * 0.08 + i * 0.13) % 1, 0.85, 0.6)));
      break;
    }
    case "laptop":
      box(w, 0.018, d * 0.72, STEEL, 0, 0.009, d * 0.12, 0.008); box(w * 0.86, 0.004, d * 0.3, BLACK, 0, 0.02, d * 0.04);
      { const lid = new THREE.Group(); lid.position.set(0, 0.018, -d * 0.24); lid.rotation.x = -0.25; g.add(lid); lid.add(box(w, h - 0.02, 0.012, STEEL, 0, (h - 0.02) / 2, 0, 0.005), screen(w - 0.03, h - 0.05, 0, (h - 0.02) / 2, 0.008)); }
      break;
    case "walltv": case "walltablet":
      box(w, h, d, 0x101216, 0, h / 2, 0, 0.012); screen(w - 0.04, h - 0.04, 0, h / 2, d / 2 + 0.003);
      if (on && f.type === "walltv") glow(h / 2, w * 1.1, 0.12);
      break;
    case "projector":
      box(w, h, d, WHITE, 0, h / 2, 0, 0.03); cyl(0.045, 0.045, 0.04, BLACK, w * 0.22, h * 0.52, d / 2).rotation.x = Math.PI / 2; lit(new THREE.CircleGeometry(0.035, 20), 0xdcefff, w * 0.22, h * 0.52, d / 2 + 0.022);
      if (on) { const beam = add(new THREE.ConeGeometry(0.55, 1.7, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xbfe0ff, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }), w * 0.22, h * 0.52, d / 2 + 0.86); beam.rotation.x = -Math.PI / 2; }
      break;
    case "projscreen":
      box(w, 0.08, d, WHITE, 0, h, 0); for (const s of [-1, 1]) rod([s * w * 0.48, 0, 0], [s * w * 0.48, h, 0], 0.014, DARK);
      add(new THREE.PlaneGeometry(w - 0.06, h - 0.3), on ? new THREE.MeshBasicMaterial({ map: ctx.screen(), toneMapped: false }) : mat(0xffffff), 0, h / 2 + 0.1, 0.012);
      break;
    case "soundbar":
      box(w, h, d, BLACK, 0, h / 2, 0, 0.03); led(0xffffff, 0, h * 0.5, d / 2 + 0.003);
      break;
    case "standspeaker":
      box(w, h, d, 0x3a2e26, 0, h / 2, 0, 0.02); for (const [y, r] of [[0.84, 0.03], [0.64, 0.075], [0.4, 0.085]]) { cyl(r, r, 0.014, BLACK, 0, h * y, d / 2).rotation.x = Math.PI / 2; cyl(r * 0.4, r * 0.4, 0.02, DARK, 0, h * y, d / 2 + 0.002).rotation.x = Math.PI / 2; }
      break;
    case "smartspeaker":
      cyl(w * 0.44, w * 0.48, h, 0x5b6472, 0, h / 2, 0); lit(new THREE.TorusGeometry(w * 0.34, 0.008, 8, 28), 0x3fb7ff, 0, h + 0.004, 0).rotation.x = Math.PI / 2;
      break;
    case "turntable": {
      box(w, 0.07, d, WOOD, 0, 0.035, 0); const disc = new THREE.Group(); disc.position.set(-w * 0.1, 0.085, 0); g.add(disc);
      disc.add(cyl(d * 0.42, d * 0.42, 0.012, BLACK, 0, 0, 0), cyl(d * 0.14, d * 0.14, 0.014, 0xd94f45, 0, 0.001, 0), box(0.02, 0.016, d * 0.1, WHITE, 0, 0.002, d * 0.06));
      spin(disc, "y", 3.4); rod([w * 0.38, 0.1, -d * 0.32], [w * 0.12, 0.1, d * 0.14], 0.007, STEEL);
      break;
    }

    // --- Klima ---
    case "ac":
      box(w, h, d, 0xf7f9fb, 0, h / 2, 0, 0.05); box(w * 0.92, 0.035, 0.03, on ? 0x94a3b8 : 0xd2d7de, 0, 0.045, d / 2 - 0.01); led(ctx.heating ? 0xff8a3d : 0x3fb7ff, w * 0.36, h * 0.6, d / 2 + 0.003, 0.06, 0.02);
      break;
    case "acmobile":
      box(w, h - 0.05, d, 0xf1f4f7, 0, h / 2 + 0.025, 0, 0.05); for (let i = 0; i < 4; i++) box(w * 0.78, 0.018, 0.012, DARK, 0, h * 0.84 - i * 0.045, d / 2); led(ctx.heating ? 0xff8a3d : 0x3fb7ff, 0, h * 0.5, d / 2 + 0.003, 0.08, 0.02);
      for (const s of [-1, 1]) cyl(0.03, 0.03, 0.05, BLACK, s * w * 0.35, 0.025, 0);
      break;
    case "acoutdoor":
      box(w, h - 0.06, d, 0xe6e9ed, 0, h / 2 + 0.03, 0); for (const s of [-1, 1]) box(0.08, 0.06, d, DARK, s * w * 0.35, 0.03, 0); rotor(h * 0.34, -w * 0.13, h * 0.52, d / 2 + 0.012, 0x6b7280, 5); for (let i = 0; i < 7; i++) box(0.12, 0.014, 0.01, DARK, w * 0.37, 0.25 + i * 0.07, d / 2);
      break;
    case "radiator": {
      const n = Math.max(4, Math.round(w / 0.1)), c = on ? 0xff9a5c : 0xf3f5f7;
      for (let i = 0; i < n; i++) box(w / n - 0.02, h - 0.12, d, c, -w / 2 + (w / n) * (i + 0.5), h / 2 + 0.03, 0);
      box(w, 0.03, d * 0.5, WHITE, 0, h - 0.03, 0); cyl(0.03, 0.03, 0.09, WHITE, w / 2 + 0.04, h - 0.1, 0).rotation.z = Math.PI / 2;
      break;
    }
    case "fanheater":
      box(w, h, d, 0xe9edf2, 0, h / 2, 0, 0.05); lit(new THREE.PlaneGeometry(w * 0.7, h * 0.5), 0xff6a2b, 0, h * 0.55, d / 2 + 0.003); for (let i = 0; i < 6; i++) box(w * 0.74, 0.01, 0.012, DARK, 0, h * 0.34 + i * h * 0.085, d / 2 + 0.006);
      break;
    case "standfan":
      cyl(w * 0.42, w * 0.44, 0.035, DARK, 0, 0.018, 0); cyl(0.018, 0.022, h - 0.25, STEEL, 0, (h - 0.25) / 2, -0.04); cyl(0.05, 0.06, 0.12, WHITE, 0, h - w * 0.5, -0.04).rotation.x = Math.PI / 2; rotor(w * 0.48, 0, h - w * 0.5, 0.05, 0x8fb4d9);
      break;
    case "purifier": case "dehumidifier":
      box(w, h, d, 0xf4f6f8, 0, h / 2, 0, 0.06); for (let i = 0; i < 6; i++) box(w * 0.7, 0.014, 0.01, 0xaab1bb, 0, h * 0.18 + i * h * 0.07, d / 2); lit(new THREE.TorusGeometry(w * 0.2, 0.01, 8, 26), 0x38c98b, 0, h + 0.003, 0).rotation.x = Math.PI / 2;
      if (on) ctx.puff(h, 0x9fd8c0);
      break;
    case "humidifier":
      cyl(w * 0.36, w * 0.46, h * 0.82, 0xdceaf5, 0, h * 0.41, 0); cyl(w * 0.14, w * 0.3, h * 0.18, WHITE, 0, h * 0.91, 0); led(0x3fb7ff, 0, h * 0.16, w * 0.45);
      if (on) ctx.puff(h, 0xa9cfee);
      break;
    case "boiler":
      cyl(w * 0.48, w * 0.48, h - 0.1, 0xe9edf2, 0, h / 2 + 0.03, 0); cyl(w * 0.4, w * 0.4, 0.08, DARK, 0, 0.04, 0); box(0.16, 0.1, 0.03, DARK, 0, h * 0.62, w * 0.47); led(0xff8a3d, 0, h * 0.62, w * 0.49, 0.1, 0.04);
      for (const [x, c] of [[-0.1, 0xd9583f], [0.1, 0x3f7fd9]]) cyl(0.022, 0.022, 0.16, c, x, h + 0.05, 0);
      break;

    case "underfloor":
      // Im Raum zeichnet die 3D-Ansicht die Heizschlangen über die ganze Fläche
      if (!ctx.preview) break;
      box(w, 0.02, d, 0xc9b08c, 0, 0.01, 0);
      for (let i = 0; i < 6; i++) { const z = -d / 2 + (d / 6) * (i + 0.5); rod([-w * 0.42, 0.03, z], [w * 0.42, 0.03, z], 0.014, 0xf2621d); if (i < 5) { const s = (i % 2 ? -1 : 1) * w * 0.42; rod([s, 0.03, z], [s, 0.03, z + d / 6], 0.014, 0xf2621d); } }
      break;
    case "thermostat":
      box(w, h, d * 0.5, WHITE, 0, h / 2, 0, 0.02); cyl(w * 0.4, w * 0.4, d * 0.5, BLACK, 0, h / 2, d * 0.35).rotation.x = Math.PI / 2; lit(new THREE.TorusGeometry(w * 0.34, 0.006, 8, 30), ctx.heating ? 0xff8a3d : 0x3fb7ff, 0, h / 2, d * 0.62);
      break;

    // --- Haushalt ---
    case "vacuum": case "mower": {
      const mow = f.type === "mower", robot = new THREE.Group();
      if (mow) { box(w * 0.9, 0.03, d * 0.5, DARK, 0, 0.015, -d * 0.22); box(w * 0.5, 0.26, 0.08, DARK, 0, 0.13, -d * 0.45); } else { box(w * 0.5, 0.2, 0.1, WHITE, 0, 0.1, -d / 2 + 0.05, 0.03); box(w * 0.5, 0.012, 0.16, DARK, 0, 0.006, -d / 2 + 0.14); }
      if (mow) robot.add(box(0.38, 0.14, 0.54, 0x3b4048, 0, 0.13, 0, 0.06), box(0.3, 0.08, 0.34, 0xf08a24, 0, 0.22, -0.04, 0.035), ...[-1, 1].flatMap((s) => [[0.11, -0.16], [0.06, 0.2]].map(([r, z]) => { const m = cyl(r, r, 0.06, BLACK, s * 0.2, r, z); m.rotation.z = Math.PI / 2; return m; })));
      else robot.add(cyl(0.17, 0.17, 0.075, 0xf1f4f7, 0, 0.05, 0), cyl(0.172, 0.172, 0.03, 0x4b5563, 0, 0.045, 0), cyl(0.05, 0.05, 0.03, BLACK, 0, 0.1, -0.03), lit(new THREE.BoxGeometry(0.05, 0.006, 0.02), 0x38c98b, 0, 0.09, 0.09));
      robot.position.set(0, 0, mow ? d * 0.08 : -d / 2 + 0.3);
      g.add(robot);
      g.userData.robot = robot;
      break;
    }
    case "stickvac":
      box(w, 0.02, d, DARK, 0, 0.01, 0); rod([0, 0.06, 0.02], [0, h - 0.25, 0], 0.016, 0x8b5cf6); box(0.24, 0.06, 0.1, DARK, 0, 0.05, 0.04); cyl(0.055, 0.05, 0.22, STEEL, 0, h - 0.18, 0.04); box(0.05, 0.14, 0.05, DARK, 0, h - 0.06, -0.03); led(0x38c98b, 0, h - 0.04, 0.02);
      break;
    case "dryer":
      box(w, h, d, WHITE, 0, h / 2, 0); drum(h * 0.45, d / 2 + 0.003); box(w * 0.9, 0.08, 0.006, 0xd2d7de, 0, h - 0.08, d / 2); led(0xff8a3d, -w * 0.34, h - 0.08, d / 2 + 0.006, 0.06, 0.025);
      break;
    case "dishwasher":
      box(w, h, d, STEEL, 0, h / 2, 0); box(w - 0.05, h - 0.22, 0.012, 0xd9dde3, 0, h / 2 - 0.05, d / 2); box(w * 0.7, 0.025, 0.035, DARK, 0, h - 0.18, d / 2 + 0.02); led(0x3fb7ff, w * 0.34, h - 0.06, d / 2 + 0.004, 0.06, 0.02);
      break;
    case "oven":
      box(w, h, d, 0xd9dde3, 0, h / 2, 0); box(w, 0.012, d, BLACK, 0, h + 0.006, 0);
      for (const x of [-0.14, 0.14]) for (const z of [-0.13, 0.13]) lit(new THREE.RingGeometry(0.055, 0.08, 28), 0xff4d1f, x, h + 0.014, z, 0x4b5563).rotation.x = -Math.PI / 2;
      box(w - 0.06, h * 0.55, 0.014, BLACK, 0, h * 0.4, d / 2); lit(new THREE.PlaneGeometry(w - 0.18, h * 0.34), 0xffa94d, 0, h * 0.4, d / 2 + 0.009, 0x2a3039); box(w * 0.75, 0.022, 0.035, STEEL, 0, h * 0.7, d / 2 + 0.02);
      for (let i = 0; i < 4; i++) cyl(0.022, 0.022, 0.03, DARK, (i - 1.5) * 0.12, h - 0.08, d / 2 + 0.01).rotation.x = Math.PI / 2;
      break;
    case "hood":
      box(w, 0.07, d, STEEL, 0, 0.035, 0); box(w * 0.4, h - 0.07, d * 0.5, STEEL, 0, 0.07 + (h - 0.07) / 2, -d * 0.2); led(0xffe2a8, 0, 0.03, d / 2 + 0.003, w * 0.5, 0.016);
      break;
    case "microwave":
      box(w, h, d, STEEL, 0, h / 2, 0); lit(new THREE.PlaneGeometry(w * 0.62, h * 0.66), 0xffd27a, -w * 0.13, h / 2, d / 2 + 0.003, 0x23272e); box(0.018, h * 0.7, 0.03, DARK, w * 0.22, h / 2, d / 2 + 0.012); led(0x53d86a, w * 0.36, h * 0.78, d / 2 + 0.003, 0.07, 0.03);
      break;
    case "coffee":
      box(w, h, d * 0.5, BLACK, 0, h / 2, -d * 0.25); box(w, h * 0.34, d, BLACK, 0, h * 0.83, 0); box(w, 0.035, d, STEEL, 0, 0.018, 0); cyl(0.035, 0.028, 0.07, WHITE, 0, 0.07, d * 0.2); led(0xffa94d, 0, h * 0.84, d / 2 + 0.003, 0.08, 0.025);
      if (on) ctx.puff(0.1, 0xb9b2aa, 0.5, d * 0.2);
      break;
    case "kettle":
      cyl(w * 0.34, w * 0.46, h * 0.8, STEEL, 0, h * 0.42, 0); cyl(w * 0.1, w * 0.3, h * 0.12, BLACK, 0, h * 0.88, 0); add(new THREE.TorusGeometry(h * 0.26, 0.012, 8, 20, Math.PI), mat(BLACK), 0, h * 0.5, -w * 0.4).rotation.set(0, Math.PI / 2, Math.PI / 2); led(0x3fb7ff, 0, 0.03, w * 0.46);
      if (on) ctx.puff(h, 0xb9c3cc, 0.5);
      break;
    case "trash":
      cyl(w * 0.48, w * 0.42, h - 0.06, 0x7d8692, 0, (h - 0.06) / 2, 0); cyl(w * 0.5, w * 0.5, 0.06, on ? 0xe5702a : DARK, 0, h - 0.03, 0);
      break;
    case "shower": {
      const glass = () => new THREE.MeshBasicMaterial({ color: 0xa9d4ee, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false });
      box(w, 0.06, d, WHITE, 0, 0.03, 0); add(new THREE.PlaneGeometry(w, h), glass(), 0, h / 2, d / 2); add(new THREE.PlaneGeometry(d, h), glass(), w / 2, h / 2, 0).rotation.y = Math.PI / 2;
      rod([-w * 0.3, 0.5, -d / 2 + 0.05], [-w * 0.3, h, -d / 2 + 0.05], 0.014, STEEL); rod([-w * 0.3, h, -d / 2 + 0.05], [-w * 0.1, h, -d * 0.15], 0.014, STEEL); cyl(0.1, 0.1, 0.02, STEEL, -w * 0.1, h - 0.02, -d * 0.15);
      if (on) ctx.rain(-w * 0.1, h - 0.05, -d * 0.15, 0.12);
      break;
    }

    // --- Smart Home und Technik ---
    case "camera":
      box(0.04, h * 0.8, 0.02, WHITE, 0, h * 0.4, -d / 2); box(w * 0.7, h * 0.55, d * 0.8, WHITE, 0, h * 0.6, 0, 0.025); cyl(0.028, 0.028, 0.02, BLACK, 0, h * 0.6, d * 0.4).rotation.x = Math.PI / 2;
      { const dot = led(0xff3b30, 0.03, h * 0.78, d * 0.41, 0.014, 0.014); if (on) ctx.anim.push((time) => (dot.visible = time % 1.6 < 0.9)); }
      break;
    case "router":
      box(w, 0.045, d, WHITE, 0, 0.023, 0, 0.018); for (const s of [-1, 0, 1]) rod([s * w * 0.38, 0.04, -d * 0.35], [s * w * 0.46, h, -d * 0.4], 0.008, DARK);
      for (let i = 0; i < 4; i++) { const m = led(0x38c98b, -w * 0.25 + i * w * 0.16, 0.025, d / 2 + 0.003, 0.014, 0.01); if (on) ctx.anim.push((time) => (m.visible = (time * 2.3 + i * 0.37) % 1 < 0.75)); }
      break;
    case "server":
      box(w, h, d, BLACK, 0, h / 2, 0); for (let i = 0; i < 4; i++) { const y = h * (0.18 + i * 0.21); box(w * 0.86, h * 0.16, 0.012, DARK, 0, y, d / 2); const m = led(0x38c98b, w * 0.34, y, d / 2 + 0.009, 0.014, 0.014); if (on) ctx.anim.push((time) => (m.visible = (time * 3 + i * 0.41) % 1 < 0.6)); }
      break;
    case "printer3d": {
      box(w, 0.06, d, BLACK, 0, 0.03, 0); for (const s of [-1, 1]) box(0.03, h, 0.03, DARK, s * (w / 2 - 0.02), h / 2, 0); box(w, 0.03, 0.03, DARK, 0, h, 0); box(w * 0.7, 0.014, d * 0.7, 0x374151, 0, 0.09, 0);
      const part = box(0.12, 0.12, 0.12, 0xf08a24, 0, 0.157, 0, 0.02), bar = box(w - 0.06, 0.02, 0.02, STEEL, 0, 0.26, 0), head = box(0.06, 0.07, 0.06, BLACK, 0, 0.26, 0.02);
      part.visible = on;
      if (on) ctx.anim.push((time) => { const p = (time * 0.05) % 1; part.scale.y = 0.1 + p * 0.9; part.position.y = 0.097 + 0.06 * part.scale.y; bar.position.y = head.position.y = 0.14 + p * 0.12; head.position.x = Math.sin(time * 5) * 0.06; });
      break;
    }
    case "printer":
      box(w, h * 0.8, d, 0x3a3f47, 0, h * 0.4, 0); box(w * 0.7, 0.02, d * 0.3, WHITE, 0, h * 0.3, d / 2); box(w * 0.66, h * 0.4, 0.02, WHITE, 0, h * 0.9, -d * 0.35).rotation.x = -0.3; led(0x38c98b, w * 0.36, h * 0.62, d / 2 + 0.003);
      break;
    case "battery":
      box(w, h - 0.04, d, 0xf4f6f8, 0, h / 2 + 0.02, 0, 0.04); lit(new THREE.BoxGeometry(0.02, h * 0.55, 0.008), 0x38c98b, 0, h * 0.52, d / 2 + 0.003);
      break;
    case "wallbox":
      box(w, h, d * 0.7, 0x2b2f36, 0, h / 2, 0, 0.05); lit(new THREE.TorusGeometry(w * 0.26, 0.012, 8, 28), 0x38c98b, 0, h * 0.62, d * 0.36); add(new THREE.TorusGeometry(0.16, 0.014, 8, 26), mat(BLACK), 0, h * 0.02, d * 0.3);
      break;
    case "aquarium": {
      box(w, 0.03, d, BLACK, 0, 0.015, 0); box(w, 0.03, d, BLACK, 0, h, 0); add(new THREE.BoxGeometry(w - 0.02, h - 0.06, d - 0.02), new THREE.MeshBasicMaterial({ color: on ? 0x4fc3ea : 0x2a6f93, transparent: true, opacity: 0.5, depthWrite: false }), 0, h / 2, 0);
      box(w - 0.06, 0.04, d - 0.06, 0xd9bf8c, 0, 0.05, 0); for (const x of [-0.35, 0.3]) add(new THREE.ConeGeometry(0.05, h * 0.6, 8), mat(0x3f8f4f), x * w, h * 0.36, -d * 0.2);
      [0xff8a3d, 0xffd54a, 0xff5f6d].forEach((c, i) => { const fish = add(new THREE.SphereGeometry(0.035, 12, 8), new THREE.MeshBasicMaterial({ color: c }), 0, 0, 0); fish.scale.set(1.5, 0.8, 0.5); ctx.anim.push((time) => fish.position.set(Math.sin(time * (0.5 + i * 0.17) + i * 2) * w * 0.38, h * (0.35 + i * 0.17), Math.cos(time * 0.7 + i) * d * 0.2)); });
      break;
    }
    case "petfeeder":
      box(w, h, d * 0.6, 0xf4f6f8, 0, h / 2, -d * 0.18, 0.04); cyl(0.1, 0.08, 0.05, STEEL, 0, 0.025, d * 0.28); cyl(0.08, 0.08, 0.02, 0x8a5a3a, 0, 0.045, d * 0.28); led(0x38c98b, 0, h * 0.6, d * 0.125);
      break;
    case "treadmill": {
      box(w, 0.14, d, 0x3a3f47, 0, 0.07, 0, 0.04); box(w * 0.68, 0.01, d * 0.9, BLACK, 0, 0.146, 0);
      for (let i = 0; i < 5; i++) { const s = box(w * 0.66, 0.004, 0.03, 0x4b5563, 0, 0.153, 0); const at = (p) => (s.position.z = (((p + i / 5) % 1) - 0.5) * d * 0.86); at(0); if (on) ctx.anim.push((time) => at(time * 0.5)); }
      for (const s of [-1, 1]) rod([s * w * 0.45, 0.1, -d * 0.4], [s * w * 0.45, h, -d * 0.46], 0.025, DARK); box(w, 0.2, 0.05, BLACK, 0, h, -d * 0.46).rotation.x = -0.4; led(0x3fb7ff, 0, h, -d * 0.43, 0.2, 0.05);
      break;
    }
    case "exbike": {
      for (const s of [-1, 1]) box(w, 0.05, 0.07, DARK, 0, 0.025, s * d * 0.42); rod([0, 0.05, -d * 0.42], [0, 0.05, d * 0.42], 0.03, DARK);
      const fly = new THREE.Group(); fly.position.set(0, 0.36, -d * 0.26); g.add(fly); const disc = cyl(0.24, 0.24, 0.06, 0x6b7280, 0, 0, 0); disc.rotation.z = Math.PI / 2; fly.add(disc, box(0.07, 0.4, 0.03, 0xf08a24, 0, 0, 0)); spin(fly, "x", 5);
      rod([0, 0.1, d * 0.1], [0, 0.8, d * 0.28], 0.025, DARK); box(0.2, 0.06, 0.24, BLACK, 0, 0.83, d * 0.28, 0.03); rod([0, 0.3, -d * 0.2], [0, h, -d * 0.28], 0.025, DARK); rod([-0.22, h, -d * 0.26], [0.22, h, -d * 0.26], 0.018, BLACK);
      break;
    }

    // --- Garten ---
    case "grill":
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(0.04, 0.62, 0.04, DARK, sx * w * 0.24, 0.31, sz * d * 0.36); box(w * 0.58, 0.18, d * 0.9, BLACK, 0, 0.7, 0, 0.04);
      { const lid = add(new THREE.CylinderGeometry(d * 0.42, d * 0.42, w * 0.56, 24, 1, false, 0, Math.PI), mat(0x2b2f36), 0, 0.79, 0); lid.rotation.set(0, 0, Math.PI / 2); } for (const s of [-1, 1]) box(w * 0.2, 0.03, d * 0.7, WOOD, s * w * 0.39, 0.77, 0);
      box(0.24, 0.02, 0.03, STEEL, 0, 0.9, d * 0.42); led(0xff6a2b, 0, 0.7, d * 0.455, w * 0.4, 0.03);
      if (on) ctx.puff(1.0, 0x9aa0a8);
      break;
    case "gardentable":
      cyl(w * 0.28, w * 0.28, 0.04, WOOD, 0, h - 0.02, 0); cyl(0.04, 0.05, h - 0.04, DARK, 0, h / 2, 0); cyl(0.22, 0.24, 0.03, DARK, 0, 0.015, 0);
      for (let i = 0; i < 4; i++) { const c = new THREE.Group(); c.rotation.y = (i * Math.PI) / 2; g.add(c); c.add(box(0.44, 0.04, 0.42, 0x7a8a6a, 0, 0.44, w * 0.38), box(0.44, 0.42, 0.04, 0x7a8a6a, 0, 0.68, w * 0.38 + 0.21)); for (const sx of [-1, 1]) for (const sz of [-1, 1]) c.add(box(0.03, 0.42, 0.03, DARK, sx * 0.19, 0.21, w * 0.38 + sz * 0.18)); }
      break;
    case "parasol":
      cyl(0.26, 0.3, 0.08, DARK, 0, 0.04, 0); cyl(0.025, 0.025, h, WOOD, 0, h / 2, 0); if (f.entity && !on) add(new THREE.ConeGeometry(0.1, 1.2, 12), mat(0xd9583f), 0, h - 0.6, 0); else { const c = add(new THREE.ConeGeometry(w / 2, 0.42, 8), mat(0xd9583f), 0, h - 0.15, 0); c.scale.z = d / w; }
      break;
    case "lounger":
      box(w, 0.06, d * 0.62, WOOD, 0, 0.3, d * 0.19); box(w - 0.06, 0.07, d * 0.6, 0xf2efe6, 0, 0.36, d * 0.19, 0.03); { const b = box(w - 0.06, 0.08, d * 0.42, 0xf2efe6, 0, 0.47, -d * 0.28, 0.03); b.rotation.x = 0.55; } for (const sx of [-1, 1]) for (const z of [-0.1, 0.46]) box(0.05, 0.28, 0.05, WOOD, sx * (w / 2 - 0.05), 0.14, z * d);
      break;
    case "hottub":
      box(w, h - 0.02, d, 0x7a5a42, 0, (h - 0.02) / 2, 0, 0.12); box(w - 0.02, 0.05, d - 0.02, WHITE, 0, h - 0.02, 0, 0.02); add(new THREE.BoxGeometry(w - 0.34, 0.02, d - 0.34), on ? new THREE.MeshBasicMaterial({ color: 0x45cdee }) : mat(0x4a9cc9), 0, h + 0.008, 0);
      if (on) { ctx.puff(h, 0xb9cdd8); for (let i = 0; i < 14; i++) { const b = add(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 }), Math.cos(i * 2.4) * w * 0.3 * ((i % 5) / 5 + 0.2), h, Math.sin(i * 2.4) * d * 0.3 * ((i % 5) / 5 + 0.2)); ctx.anim.push((time) => { const p = (time * 0.9 + i * 0.31) % 1; b.scale.setScalar(Math.sin(Math.PI * p)); b.position.y = h + 0.01 + p * 0.03; }); } }
      break;
    case "trampoline":
      for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; cyl(0.03, 0.03, h, STEEL, Math.cos(a) * w * 0.46, h / 2, Math.sin(a) * w * 0.46); } cyl(w * 0.42, w * 0.42, 0.02, BLACK, 0, h, 0); add(new THREE.TorusGeometry(w * 0.45, 0.06, 10, 36), mat(0x2f7fd0), 0, h, 0).rotation.x = Math.PI / 2;
      break;
    case "sprinkler":
      cyl(0.05, 0.07, 0.05, BLACK, 0, 0.025, 0); cyl(0.018, 0.018, h, 0x3f7f3a, 0, h / 2, 0); if (on) ctx.spray(h);
      break;
    case "stringlights": {
      for (const s of [-1, 1]) { cyl(0.025, 0.025, h, WOOD, s * w * 0.5, h / 2, 0); cyl(0.12, 0.14, 0.05, DARK, s * w * 0.5, 0.025, 0); }
      const pts = []; for (let i = 0; i <= 20; i++) pts.push(new THREE.Vector3(-w / 2 + (w * i) / 20, h - 0.05 - Math.sin((Math.PI * i) / 20) * 0.35, 0));
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x2b2f36 })));
      pts.forEach((p, i) => { if (i % 2) { const b = lit(new THREE.SphereGeometry(0.045, 10, 8), ctx.color, p.x, p.y - 0.05, 0, 0x9aa0a8); if (on) { const s = ctx.glow(); s.scale.setScalar(0.35); s.material.opacity = 0.5; s.position.copy(b.position); g.add(s); } } });
      break;
    }
    case "solar": {
      const p = new THREE.Group(); p.position.y = h * 0.55; p.rotation.x = 0.55; g.add(p); p.add(box(w, 0.04, d, STEEL, 0, 0, 0, 0.005)); for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) p.add(box(w / 6 - 0.02, 0.01, d / 3 - 0.02, on ? 0x2f5fb0 : 0x1e3357, -w / 2 + (w / 6) * (i + 0.5), 0.024, -d / 2 + (d / 3) * (j + 0.5), 0)); for (const s of [-1, 1]) cyl(0.02, 0.02, h * 0.9, DARK, s * w * 0.4, h * 0.42, -d * 0.3);
      break;
    }
    case "mailbox":
      cyl(0.025, 0.025, h - 0.3, DARK, 0, (h - 0.3) / 2, 0); box(w, 0.34, d, 0x47546a, 0, h - 0.17, 0, 0.03); box(w * 0.7, 0.018, 0.01, BLACK, 0, h - 0.08, d / 2); if (on) { box(0.2, 0.13, 0.012, 0xffffff, 0, h - 0.04, d / 2 + 0.012).rotation.z = 0.12; }
      break;
    case "bicycle": {
      const r = 0.33, a = d / 2 - r, C = 0x2f7fd0; wheel(0, r, -a, r, 0.018); wheel(0, r, a, r, 0.018);
      for (const [p, q] of [[[0, r, a], [0, 0.36, 0.08]], [[0, 0.36, 0.08], [0, 0.82, 0.24]], [[0, 0.82, 0.24], [0, r, a]], [[0, 0.36, 0.08], [0, 0.78, -a * 0.62]], [[0, 0.78, 0.22], [0, 0.82, -a * 0.64]], [[0, 0.98, -a * 0.6], [0, r, -a]]]) rod(p, q, 0.018, C);
      box(0.13, 0.05, 0.24, BLACK, 0, 0.9, 0.26, 0.02); rod([-w / 2, h - 0.05, -a * 0.56], [w / 2, h - 0.05, -a * 0.56], 0.013, BLACK);
      break;
    }
    case "motorbike": {
      const r = 0.3, a = d / 2 - r; wheel(0, r, -a, r - 0.06, 0.06); wheel(0, r, a, r - 0.06, 0.06); box(0.26, 0.3, 0.7, 0x6b7280, 0, 0.45, 0, 0.06); box(0.28, 0.22, 0.5, 0xc0392b, 0, 0.72, -0.16, 0.08); box(0.26, 0.1, 0.62, BLACK, 0, 0.76, 0.36, 0.05);
      for (const s of [-1, 1]) rod([s * 0.09, r, -a], [s * 0.09, 0.9, -a * 0.68], 0.022, STEEL); rod([-w / 2, h - 0.08, -a * 0.62], [w / 2, h - 0.08, -a * 0.62], 0.018, BLACK); add(new THREE.SphereGeometry(0.09, 14, 10), mat(0xfff3c4), 0, 0.84, -a * 0.8);
      break;
    }
    case "shed": {
      const wall = h * 0.72; box(w, wall, d, 0xa98258, 0, wall / 2, 0, 0.01); for (let i = 1; i < 9; i++) box(w + 0.01, 0.012, d + 0.01, 0x8a6643, 0, (i * wall) / 9, 0, 0);
      const s = new THREE.Shape([new THREE.Vector2(-w / 2 - 0.12, 0), new THREE.Vector2(w / 2 + 0.12, 0), new THREE.Vector2(0, h - wall)]); add(new THREE.ExtrudeGeometry(s, { depth: d + 0.24, bevelEnabled: false }), mat(0x5b4a3f), 0, wall, -d / 2 - 0.12);
      box(0.7, wall * 0.84, 0.03, 0x7a5634, -w * 0.15, wall * 0.42, d / 2 + 0.01); box(0.4, 0.36, 0.02, 0xa9d4ee, w * 0.28, wall * 0.6, d / 2 + 0.01);
      break;
    }

    // --- Deko ---
    case "snowman":
      for (const [y, r] of [[0.2, 0.31], [0.52, 0.22], [0.78, 0.15]]) { const m = add(new THREE.SphereGeometry(r * w, 24, 16), on ? new THREE.MeshBasicMaterial({ color: 0xfff6e0 }) : mat(0xfafcff), 0, y * h, 0); m.scale.setScalar(1.45); }
      cyl(0.17, 0.17, 0.02, BLACK, 0, h * 0.89, 0); cyl(0.11, 0.11, 0.16, BLACK, 0, h * 0.95, 0); { const n = add(new THREE.ConeGeometry(0.025, 0.16, 10), mat(0xf08a24), 0, h * 0.79, 0.2); n.rotation.x = Math.PI / 2; } for (const s of [-1, 1]) add(new THREE.SphereGeometry(0.017, 8, 6), mat(BLACK), s * 0.05, h * 0.83, 0.14);
      if (on) glow(h * 0.45, 1.5);
      break;
    case "candle":
      for (const [x, k] of [[-0.07, 0.6], [0, 0.85], [0.07, 0.5]]) { cone(0.026, 0.028, h * k, x, (h * k) / 2, 0); if (on) { const m = add(new THREE.SphereGeometry(0.014, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffc23d }), x, h * k + 0.02, 0); ctx.anim.push((time) => m.scale.set(1, 1.7 + 0.35 * Math.sin(time * 11 + x * 60), 1)); } }
      if (on) glow(h, 0.5);
      break;
    case "starlight": {
      const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = (i % 2 ? 0.21 : 0.5) * w, a = (i * Math.PI) / 5 + Math.PI / 2; s[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); }
      lit(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }), 0xffd35c, 0, h / 2, 0, 0xe3d5ae); if (on) glow(h / 2, 1.0, 0.06);
      break;
    }
    default: return buildDeco(f, h, ctx, { ...t, lit, rod });
  }
  return true;
}
