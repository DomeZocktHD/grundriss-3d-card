// Animationen: Wind am offenen Fenster, Noten über Lautsprechern, Wärme an Heizungen
import * as THREE from "three";

const N = 28;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Wandernder Streifen entlang einer Kurve; path(u, t) liefert den Punkt für u = 0..1
function streak(parent, anim, { color, width, path, speed, phase, length = 0.55, side }) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 6), 3));
  const index = [];
  for (let i = 0; i < N - 1; i++) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  geo.setIndex(index);
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 3;
  parent.add(mesh);
  anim.push((t) => {
    const head = ((t * speed + phase) % 1) * (1 + length), pos = geo.attributes.position;
    for (let i = 0; i < N; i++) {
      const u = Math.min(1, Math.max(0, head - length + (i / (N - 1)) * length));
      const p = path(u, t), w = width * Math.sin((Math.PI * i) / (N - 1));
      pos.setXYZ(i * 2, p.x + side.x * w, p.y + side.y * w, p.z + side.z * w);
      pos.setXYZ(i * 2 + 1, p.x - side.x * w, p.y - side.y * w, p.z - side.z * w);
    }
    pos.needsUpdate = true;
  });
}

const textures = {};
function texture(name, draw) {
  if (!textures[name]) {
    const c = Object.assign(document.createElement("canvas"), { width: 128, height: 128 });
    draw(c.getContext("2d"));
    textures[name] = new THREE.CanvasTexture(c);
    textures[name].colorSpace = THREE.SRGBColorSpace;
    textures[name].userData.shared = true;
  }
  return textures[name];
}
const sprite = (map, color = 0xffffff) => new THREE.Sprite(new THREE.SpriteMaterial({ map, color, transparent: true, depthWrite: false, depthTest: false }));

// Gelegentlicher Ring, der auf die Stelle aufmerksam macht
function ping(parent, anim, position, color) {
  const ring = sprite(texture("ring", (g) => { g.strokeStyle = "#fff"; g.lineWidth = 6; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.stroke(); }), color);
  ring.position.copy(position);
  ring.material.opacity = 0;
  parent.add(ring);
  anim.push((t) => {
    const p = (t % 3.5) / 1.3;
    ring.scale.setScalar(0.4 + 1.6 * Math.min(1, p));
    ring.material.opacity = p < 1 ? 0.7 * (1 - p) : 0;
  });
}

// Wind strömt vom Fenster (Mitte x, Breite) in Richtung dir (+1/-1 quer zur Wand)
export function wind(parent, anim, x, width, dir) {
  for (let i = 0; i < 7; i++) {
    const lane = (i / 6 - 0.5) * width * 0.85, phase = (i * 0.37) % 1;
    streak(parent, anim, {
      color: i % 2 ? 0x2f86e8 : 0x8cc4ff, width: 0.065, speed: 0.42, phase, side: V(1, 0.25, 0).normalize(),
      path: (u, t) => V(x + lane * (1 + u * 0.7) + Math.sin(u * 7 - t * 3 + i) * 0.12 * u, 1.05 + (i % 3) * 0.18 - u * 0.65 + Math.sin(u * 10 - t * 5 + i) * 0.06, dir * (0.08 + u * 2.1)),
    });
  }
  ping(parent, anim, V(x, 0.8, 0), 0x2f86e8);
}

// Noten steigen über dem Lautsprecher auf
export function notes(parent, anim) {
  const note = (double) => texture(double ? "note2" : "note", (g) => {
    g.font = "bold 104px serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.lineWidth = 10;
    g.strokeStyle = "#fff";
    g.strokeText(double ? "♫" : "♪", 64, 68);
    g.fillStyle = "#8b3fe0";
    g.fillText(double ? "♫" : "♪", 64, 68);
  });
  for (let i = 0; i < 4; i++) {
    const s = sprite(note(i % 2));
    parent.add(s);
    anim.push((t) => {
      const p = (t * 0.4 + i / 4) % 1;
      s.position.set(Math.sin(p * 7 + i * 2) * 0.38, 0.35 + p * 1.6, Math.cos(p * 5 + i) * 0.22);
      s.scale.setScalar(0.38 + 0.24 * Math.sin(Math.PI * p));
      s.material.rotation = Math.sin(p * 9 + i) * 0.3;
      s.material.opacity = Math.min(1, Math.sin(Math.PI * p) * 1.8);
    });
  }
  ping(parent, anim, V(0, 0, 0), 0x8b3fe0);
}

const heatSpot = () => texture("heat", (g) => { const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, "rgba(255,255,255,.9)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });

// Wärme: wellige Linien steigen auf, darunter glüht der Boden
export function heat(parent, anim, floorY) {
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 0.17;
    streak(parent, anim, {
      color: i % 2 ? 0xf2621d : 0xff9a3c, width: 0.055, speed: 0.38, phase: (i * 0.29) % 1, length: 0.7, side: V(1, 0, -0.4).normalize(),
      path: (u, t) => V(x + Math.sin(u * 12 - t * 5 + i) * 0.07, 0.2 + u * 1.6, 0.02),
    });
  }
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), new THREE.MeshBasicMaterial({
    map: heatSpot(),
    color: 0xff5a1f, transparent: true, depthWrite: false,
  }));
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = floorY + 0.012;
  parent.add(glow);
  anim.push((t) => (glow.material.opacity = 0.45 + 0.2 * Math.sin(t * 2.2)));
  ping(parent, anim, V(0, 0.2, 0), 0xf2621d);
}

// Klimaanlage im Stil des Heizkörpers: kühle Luft fällt blau in den Raum, warme steigt orange auf
const AIR = { cooling: [0x1f8fff, 0x8fd0ff, 0x1f8fff], heating: [0xf2621d, 0xff9a3c, 0xff5a1f], other: [0x8fa3b8, 0xc3d0dc, 0x9fb2c6] };
export function airflow(parent, anim, { y, width, floorY, action }) {
  const [dark, light, glowColor] = AIR[action] || AIR.other, warm = action === "heating", drop = y - floorY - 0.12;
  for (let i = 0; i < 7; i++) {
    const x = (i / 6 - 0.5) * width * 0.9;
    streak(parent, anim, {
      color: i % 2 ? dark : light, width: 0.055, speed: 0.38, phase: (i * 0.29) % 1, length: 0.7, side: V(1, 0.1, 0).normalize(),
      path: (u, t) => V(x * (1 + u * 0.35) + Math.sin(u * 12 - t * 5 + i) * 0.07, warm ? y + u * u * 0.95 - Math.sin(u * Math.PI) * 0.12 : y - Math.pow(u, 1.5) * drop, 0.1 + u * (warm ? 0.75 : 1.15)),
    });
  }
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(2.2, width * 2.4), 2.2), new THREE.MeshBasicMaterial({ map: heatSpot(), color: glowColor, transparent: true, depthWrite: false }));
  glow.rotation.x = -Math.PI / 2;
  glow.position.set(0, floorY + 0.012, 0.75);
  parent.add(glow);
  anim.push((t) => (glow.material.opacity = 0.45 + 0.2 * Math.sin(t * 2.2)));
  ping(parent, anim, V(0, y, 0.1), dark);
}

// Dampf oder saubere Luft nach oben
export function puff(parent, anim, { y, color, scale = 1, z = 0 }) {
  for (let i = 0; i < 3; i++) streak(parent, anim, {
    color, width: 0.03 * scale, speed: 0.35, phase: i / 3, length: 0.7, side: V(1, 0, -0.4).normalize(),
    path: (u, t) => V((i - 1) * 0.07 * scale + Math.sin(u * 9 - t * 3 + i) * 0.04 * scale, y + u * 0.75 * scale, z),
  });
}

// Wassertropfen: fallend (Dusche) oder im Bogen (Rasensprenger)
export function water(parent, anim, count, place) {
  const pos = new THREE.BufferAttribute(new Float32Array(count * 3), 3), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", pos);
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0x4aa8ee, size: 4, sizeAttenuation: false, transparent: true, opacity: 0.85 }));
  pts.frustumCulled = false;
  parent.add(pts);
  anim.push((t) => { for (let i = 0; i < count; i++) pos.setXYZ(i, ...place(i, (t * 0.9 + i * 0.618) % 1, t)); pos.needsUpdate = true; });
}
