// 3D-Ansicht (Three.js) mit HTML-Markern
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { LAMP_TYPES, kindOf, hasWalls, roomAt, lampsOf, daylight, windowLight, esc, domainOf, iconFor, isOpen, isTilted, lightColor, brightness, pointInPoly, centroid, wallsOf, projectOnSegment, ACTIVE } from "./model.js";

import { lockClass, LOCK_STATES } from "./lock.js";
import { AC_TYPES, climateAction, itemOn, MUSIC_TYPES, PASSABLE } from "./gadgets.js";
import { FURNITURE, elevation, onItem, iconOf, autoLook, buildFurniture } from "./furniture.js";

import { floorType, floorTexture, shadowTexture, screenTexture, coverTexture, TILE_M } from "./textures.js";
import { wind, notes, heat, airflow, puff, water } from "./effects.js";
import { roomLight, lightRays } from "./lighting.js";

const WALL_T = 0.14, SILL = 0.9, HEAD = 2.1, GAP = 2;
const FLOORS = { room: 0xc9b8a0, garage: 0x9aa0a8, carport: 0x8d939c, terrace: 0xb88a5e, garden: 0x5f9e4c };

// Fernseher gilt als an, solange er nicht aus, im Standby oder nicht erreichbar ist
export const screenOn = (s) => !!s && !["off", "standby", "unavailable", "unknown"].includes(s.state);

export class View3D {
  constructor(host, handlers) {
    this.host = host;
    this.h = handlers;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.overlay = document.createElement("div");
    this.overlay.className = "overlay";
    host.append(this.renderer.domElement, this.overlay);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(14, 1, 0.5, 900);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.maxPolarAngle = Math.PI / 2.1;
    this.controls.addEventListener("change", () => (this.dirty = true));
    this.controls.addEventListener("start", () => (this.userMoved = true));
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x445066, 2.0);
    this.sun = new THREE.DirectionalLight(0xffffff, 1.0);
    this.sun.position.set(5, 12, 7);
    this.scene.add(this.hemi, this.sun);
    this.mode = "auto";
    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.markers = [];
    this.anim = [];
    this.floorMeshes = [];
    this.entityMeshes = [];
    this.wallHeight = 1.5;
    this.detail = false;
    this.fx = { on: true, wind: true, music: true, heat: true, animated: true };

    let down = null;
    this.renderer.domElement.addEventListener("pointerdown", (e) => (down = [e.clientX, e.clientY]));
    this.renderer.domElement.addEventListener("pointerup", (e) => {
      if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
      const r = this.renderer.domElement.getBoundingClientRect();
      const ray = new THREE.Raycaster();
      ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), this.camera);
      let item = ray.intersectObjects(this.entityMeshes, true)[0]?.object;
      while (item && !item.userData.entity) item = item.parent;
      if (item) return this.h.entity(item.userData.entity, false);
      const hit = ray.intersectObjects(this.floorMeshes)[0];
      this.h.room(hit ? hit.object.userData.room : null);
    });
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(host);
  }

  start() {
    if (this.running) return;
    this.running = true;
    const loop = (t) => {
      if (!this.running) return;
      this.raf = requestAnimationFrame(loop);
      for (const fn of this.anim) fn(t / 1000);
      if (this.controls.update()) this.dirty = true;
      if (this.dirty || this.anim.length) this.render();
    };
    this.raf = requestAnimationFrame(loop);
  }
  stop() { this.running = false; cancelAnimationFrame(this.raf); }

  resize() {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.pendingFrame || !this.userMoved) this.frame(this.lastTop);
    this.dirty = true;
  }

  frame(top = false) {
    this.lastTop = top;
    const box = new THREE.Box3();
    this.group.updateMatrixWorld(true);
    for (const m of this.floorMeshes) box.expandByObject(m);
    if (!box.isEmpty()) box.max.y = this.wallHeight;
    if (box.isEmpty()) return;
    const { clientWidth: cw, clientHeight: ch } = this.host;
    this.pendingFrame = !cw;
    this.userMoved = false;
    if (cw && ch) {
      this.renderer.setSize(cw, ch);
      this.camera.aspect = cw / ch;
      this.camera.updateProjectionMatrix();
    }
    const c = box.getCenter(new THREE.Vector3());
    const dir = new THREE.Vector3(top ? 0 : 0.52, top ? 1 : 0.82, top ? 0.001 : 0.78).normalize();
    // Abstand so wählen, dass alle Ecken des Modells ins Bild passen
    const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), dir).normalize();
    const up = new THREE.Vector3().crossVectors(dir, right);
    const tv = Math.tan((this.camera.fov * Math.PI) / 360), th = tv * this.camera.aspect;
    const points = [];
    for (const m of this.floorMeshes) {
      const pos = m.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const p = new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld);
        points.push(p, new THREE.Vector3(p.x, this.wallHeight, p.z));
      }
    }
    // Bildmitte auf die Projektion zentrieren, dann den nötigen Abstand bestimmen
    for (const axis of [right, up]) {
      const values = points.map((p) => p.clone().sub(c).dot(axis));
      c.addScaledVector(axis, (Math.min(...values) + Math.max(...values)) / 2);
    }
    let dist = 3;
    for (const point of points) {
      const p = point.clone().sub(c);
      dist = Math.max(dist, p.dot(dir) + Math.max(Math.abs(p.dot(right)) / th, Math.abs(p.dot(up)) / tv) * (this.detail ? 1.14 : 1.04));
    }
    this.controls.target.copy(c);
    this.camera.position.copy(c).addScaledVector(dir, dist);
    this.controls.update();
    this.dirty = true;
  }

  clear() {
    this.group.traverse((o) => {
      o.geometry?.dispose();
      for (const m of [o.material].flat().filter(Boolean)) { if (m.map && !m.map.userData.shared) m.map.dispose(); m.dispose(); }
    });
    this.group.clear();
    this.overlay.textContent = "";
    this.markers = [];
    this.anim = [];
    this.floorMeshes = [];
    this.entityMeshes = [];
  }

  mat(color, extra = {}) { return new THREE.MeshLambertMaterial({ color, ...extra }); }

  box(parent, w, h, d, material, x, y, z) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }

  glowTexture() {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d"), gr = g.createRadialGradient(64, 64, 2, 64, 64, 64);
    gr.addColorStop(0, "rgba(255,255,255,1)");
    gr.addColorStop(0.35, "rgba(255,255,255,0.45)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  build(plan, floorIndex, hass, dark) {
    this.clear();
    const floors = floorIndex < 0 ? plan.floors : [plan.floors[floorIndex]];
    this.day = daylight(hass.states, this.mode);
    this.hemi.intensity = 0.35 + 1.65 * this.day;
    this.sun.intensity = 0.1 + 0.9 * this.day;
    // "Alle": Stockwerke nebeneinander, damit keines das andere verdeckt
    let next = 0;
    floors.forEach((f) => {
      const xs = f.rooms.flatMap((r) => r.points.map((p) => p[0]));
      const min = xs.length ? Math.min(...xs) : 0, max = xs.length ? Math.max(...xs) : 4;
      this.off = floorIndex < 0 ? next - min : 0;
      next += max - min + GAP;
      this.floor = f;
      this.buildFloor(f, hass);
      if (floorIndex < 0) this.addLabel(`<b>${esc(f.name)}</b>`, "roomlabel floorname", new THREE.Vector3(this.off + (min + max) / 2, 2.6, Math.min(0, ...f.rooms.flatMap((r) => r.points.map((p) => p[1])))), () => {});
    });
    // Statische Darstellung: jede Animation einmal auf ein Standbild setzen
    if (!this.fx.animated) { for (const fn of this.anim) fn(0.6); this.anim = []; }
    this.dirty = true;
  }

  effect(name) { return this.fx.on && this.fx[name]; }

  buildFloor(floor, hass) {
    const base = 0, off = this.off;
    const g = new THREE.Group();
    g.position.x = off;
    this.group.add(g);
    const st = (e) => (e ? hass.states[e] : undefined);
    const H = this.wallHeight;

    // Licht je Bereich: Tageslicht durch Fenster plus die eigenen Lampen
    const day = this.day, lamps = lampsOf(floor, hass.states);
    const grey = (v) => new THREE.Color(v, v * 1.02, v * (1 + 0.22 * (1 - day)));
    const outdoor = roomLight(grey(0.2 + 0.8 * day), [], base, off);
    const mats = new Map();
    for (const room of floor.rooms) {
      const own = lamps.filter((l) => roomAt(floor, [l.x, l.y]) === room);
      const open = !hasWalls(room);
      // Carport hat ein Dach, bekommt aber seitlich Tageslicht
      const natural = open ? (kindOf(room) === "carport" ? 0.7 : 1) : windowLight(floor, room, hass.states);
      const ambient = grey(0.17 + day * (0.05 + 0.8 * natural));
      const main = own.filter((l) => !l.noRays && l.strength > 0.5);
      if (main.length) {
        // Eingeschaltetes Licht füllt den Raum warm; gedimmt entsprechend schwächer
        const mix = main.reduce((c, l) => c.add(new THREE.Color().setRGB(l.color[0] / 255, l.color[1] / 255, l.color[2] / 255, THREE.SRGBColorSpace)), new THREE.Color(0, 0, 0)).multiplyScalar(1 / main.length);
        const level = Math.max(...main.map((l) => l.level));
        mix.lerp(new THREE.Color(1, 1, 1), 0.3).multiplyScalar(0.35 + 0.65 * level);
        ambient.setRGB(Math.max(ambient.r, mix.r), Math.max(ambient.g, mix.g), Math.max(ambient.b, mix.b));
      }
      mats.set(room, roomLight(ambient, own, base, off));
      for (const l of own.filter((l) => !l.noRays)) g.add(lightRays(l, base, (x, y) => open || pointInPoly([x, y], room.points), this.rays));
    }
    this.matAt = (x, y) => mats.get(roomAt(floor, [x, y])) || outdoor;

    for (const room of floor.rooms) this.ground(g, floor, room, base, mats.get(room), st, H);
    this.walls(g, floor, st, H, base, mats, outdoor);

    for (const f of floor.furniture) this.furniture(g, f, base, st(f.entity));
    for (const d of floor.devices) this.device(g, d, base, st(d.entity));
  }

  ground(g, floor, room, base, mat, st, H) {
    const kind = kindOf(room);
    const shape = new THREE.Shape(room.points.map(([x, y]) => new THREE.Vector2(x, -y)));
    const type = floorType(room);
    const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), mat(0xffffff, floorTexture(type, room.floorColor), TILE_M[type]));
    mesh.rotation.x = -Math.PI / 2;
    // Außenflächen etwas tiefer, damit sich das Haus abhebt
    mesh.position.y = { garden: -0.03, terrace: -0.015 }[kind] || 0;
    mesh.userData.room = { floor: floor.id, id: room.id };
    g.add(mesh);
    this.floorMeshes.push(mesh);
    if (hasWalls(room)) {
      this.edgeShadows(g, room);
      const slab = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.22, bevelEnabled: false }), this.mat(0xd8d0c3));
      slab.rotation.x = -Math.PI / 2;
      slab.position.y = -0.225;
      g.add(slab);
    }
    if (kind === "carport") {
      for (const [x, y] of room.points) this.box(g, 0.12, 2.3, 0.12, mat(0x6b5a45), x, 1.15, y);
      const roof = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false }));
      roof.rotation.x = -Math.PI / 2;
      roof.position.y = 2.32;
      g.add(roof);
      const edge = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(room.points.map(([x, y]) => new THREE.Vector3(x, 2.32, y))), new THREE.LineBasicMaterial({ color: 0x475569 }));
      g.add(edge);
    }
    let [cx, cz] = centroid(room.points);
    // Beschriftung eines umschließenden Gartens nicht mitten ins Haus setzen
    if (roomAt(floor, [cx, cz]) !== room) [cx, cz] = [room.points[0][0] + 0.8, room.points[0][1] + 0.6];
    const temps = [...floor.devices, ...floor.furniture.filter((m) => m.entity)].filter((d) => roomAt(floor, [d.x, d.y]) === room).map((d) => {
      const s = st(d.entity);
      if (domainOf(d.entity) === "climate") return s?.attributes.current_temperature;
      return s?.attributes.device_class === "temperature" ? Number(s.state) : undefined;
    }).filter((t) => t != null && !Number.isNaN(t));
    if (this.detail) return;
    // Schild je Raum: Name, Temperatur, Lichtstatus
    const lamps = [...floor.devices.filter((d) => domainOf(d.entity) === "light" || d.lamp), ...floor.furniture.filter((m) => LAMP_TYPES[m.type] && m.entity)].filter((d) => roomAt(floor, [d.x, d.y]) === room);
    const on = lamps.filter((d) => st(d.entity)?.state === "on").length;
    const info = [temps.length ? `${Math.round(temps[0])}°` : "", !lamps.length ? "" : !on ? "Licht aus" : lamps.length === 1 ? "Licht an" : `${on} von ${lamps.length} an`].filter(Boolean).join(" · ");
    const pill = this.addLabel(`${lamps.length ? `<i class="${on ? "on" : ""}"><ha-icon icon="mdi:lightbulb${on ? "" : "-outline"}"></ha-icon></i>` : ""}<span><b>${esc(room.name)}</b>${info ? `<small>${info}</small>` : ""}</span>`, "roomlabel", new THREE.Vector3(cx + this.off, 0.8, cz), () => this.h.room(mesh.userData.room));
    this.markers[this.markers.length - 1].pill = true;
    const mine = [...floor.devices, ...floor.furniture.filter((m) => m.entity && (MUSIC_TYPES.includes(m.type) || domainOf(m.entity) === "climate"))].filter((d) => roomAt(floor, [d.x, d.y]) === room).map((d) => st(d.entity) && { ...st(d.entity), action: climateAction(st(d.entity), d.type || autoLook(d.entity, st(d.entity))) });
    const edge = floor.openings.filter((o) => o.type !== "garage" && room.points.some((p, i) => projectOnSegment([o.x, o.y], p, room.points[(i + 1) % room.points.length]).dist < 0.15));
    const badges = [
      this.effect("wind") && hasWalls(room) && edge.some((o) => o.type === "window" && isOpen(st(o.entity))) && ["wind", "weather-windy", "Fenster offen"],
      this.effect("music") && mine.some((s) => s?.entity_id?.startsWith("media_player.") && s.state === "playing") && ["music", "music-note", "Musik läuft"],
      this.effect("heat") && mine.some((s) => s?.action === "heating") && ["heat", "fire", "Heizung läuft"],
      this.effect("heat") && mine.some((s) => s?.action === "cooling") && ["cool", "snowflake", "Kühlung läuft"],
    ].filter(Boolean);
    if (badges.length) pill.insertAdjacentHTML("beforeend", `<span class="badges">${badges.map(([k, i, n]) => `<em class="${k}" title="${n}"><ha-icon icon="mdi:${i}"></ha-icon></em>`).join("")}</span>`);
    pill.dataset.room = room.name;
  }

  // Dunkler Verlauf am Boden entlang der Wände
  edgeShadows(g, room) {
    room.points.forEach((a, i) => {
      const b = room.points[(i + 1) % room.points.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (len < 0.1) return;
      let nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
      if (!pointInPoly([(a[0] + b[0]) / 2 + nx * 0.05, (a[1] + b[1]) / 2 + ny * 0.05], room.points)) { nx = -nx; ny = -ny; }
      const in_ = WALL_T / 2, out = in_ + 0.35;
      const geo = new THREE.BufferGeometry();
      const p = (q, d) => [q[0] + nx * d, 0.003, q[1] + ny * d];
      geo.setAttribute("position", new THREE.Float32BufferAttribute([...p(a, in_), ...p(b, in_), ...p(b, out), ...p(a, in_), ...p(b, out), ...p(a, out)], 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute([0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0], 2));
      g.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: this.keep(shadowTexture("edge")), transparent: true, depthWrite: false, side: THREE.DoubleSide })));
    });
  }

  // Gemeinsam genutzte Texturen dürfen beim Neuaufbau nicht gelöscht werden
  keep(texture) { texture.userData.shared = true; return texture; }

  walls(g, floor, st, H, base, mats, outdoor) {
    const top = this.mat(0x5b6270);
    const walled = { ...floor, rooms: floor.rooms.filter(hasWalls) };
    const used = new Set();
    for (const w of wallsOf(walled)) {
      const grp = new THREE.Group();
      grp.position.set(w.a[0], 0, w.a[1]);
      grp.rotation.y = -Math.atan2(w.b[1] - w.a[1], w.b[0] - w.a[0]);
      g.add(grp);
      const ux = (w.b[0] - w.a[0]) / w.len, uy = (w.b[1] - w.a[1]) / w.len;
      // An allen Raumecken teilen, damit jede Wandseite das Licht ihres Raums bekommt
      const cuts = walled.rooms.flatMap((r) => r.points)
        .filter((p) => projectOnSegment(p, w.a, w.b).dist < 0.1)
        .map((p) => (p[0] - w.a[0]) * ux + (p[1] - w.a[1]) * uy);
      const side = (at, n) => {
        const room = roomAt(walled, [w.a[0] + ux * at - uy * n, w.a[1] + uy * at + ux * n]);
        return room ? mats.get(room)(room.wall || "#f3eee4") : outdoor(floor.facade || "#dcd3c4");
      };
      const heightAt = (at) => {
        const probe = (n) => roomAt(walled, [w.a[0] + ux * at - uy * n, w.a[1] + uy * at + ux * n]);
        const plus = probe(0.15), minus = probe(-0.15);
        if (plus && minus) return H * 0.5;
        const out = plus ? -1 : 1;
        return (-uy + ux) * out > 0.1 ? 0.22 : H;
      };
      const seg = (from, to, y0, y1) => {
        if (to - from <= 0.01) return;
        const stops = [from, ...cuts.filter((c) => c > from + 0.06 && c < to - 0.06).sort((a, b) => a - b), to];
        for (let i = 1; i < stops.length; i++) {
          const a = stops[i - 1], b = stops[i], mid = (a + b) / 2;
          const high = Math.min(y1, heightAt(mid));
          if (high - y0 <= 0.01) continue;
          const front = side(mid, 0.15), back = side(mid, -0.15);
          this.box(grp, b - a, high - y0, WALL_T, [front, back, top, top.clone(), front.clone(), back.clone()], mid, (y0 + high) / 2, 0);
        }
      };
      const open = floor.openings
        .filter((o) => !used.has(o.id))
        .map((o) => ({ o, p: projectOnSegment([o.x, o.y], w.a, w.b) }))
        .filter(({ p }) => p.dist < 0.15)
        .sort((a, b) => a.p.t - b.p.t);
      let pos = -WALL_T / 2;
      for (const { o, p } of open) {
        used.add(o.id);
        const width = Math.min(o.width, w.len);
        const s = Math.max(0, Math.min(w.len - width, p.t * w.len - width / 2)), e = s + width;
        const local = heightAt((s + e) / 2);
        seg(pos, s, 0, H);
        if (o.type === "window") seg(s, e, 0, Math.min(SILL, local * 0.45));
        seg(s, e, HEAD, H);
        this.opening(grp, o, s, width, st, local, base);
        pos = e;
      }
      seg(pos, w.len + WALL_T / 2, 0, H);
    }
    // Öffnungen ohne Wand (z. B. Gartentor) trotzdem anzeigen
    for (const o of floor.openings.filter((o) => !used.has(o.id))) {
      const grp = new THREE.Group();
      grp.position.set(o.x, 0, o.y);
      g.add(grp);
      this.opening(grp, o, -o.width / 2, o.width, st, H, base);
    }
  }

  opening(grp, o, s, width, st, H, base) {
    const sensor = st(o.entity), shutter = st(o.cover);
    const open = isOpen(sensor), tilted = isTilted(sensor);
    const isWin = o.type === "window";
    const y0 = isWin ? Math.min(SILL, H * 0.45) : 0;
    // Höhe an die dargestellte Wandhöhe anpassen, damit Fenster auch bei niedrigen Wänden sichtbar sind
    const h = Math.max(0.12, Math.min(HEAD, H) - y0);
    const garage = o.type === "garage";
    const windy = open && !garage && this.effect("wind");
    const color = open ? (windy ? 0x3f97f0 : 0xff5a36) : isWin ? 0x7cc4ff : garage ? 0x9ca3af : 0xa0785a;
    const side = o.flip ? -1 : 1;
    const hinge = new THREE.Group();
    hinge.position.set(s, y0, 0);
    hinge.userData.item = o.id;
    grp.add(hinge);
    const leaf = this.box(hinge, width, h, 0.05, this.mat(color, isWin ? { transparent: true, opacity: open ? 0.75 : 0.45 } : {}), width / 2, h / 2, 0);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(leaf.geometry), new THREE.LineBasicMaterial({ color: open ? (windy ? 0x1668c4 : 0xff2d00) : 0x52606d }));
    leaf.add(edges);
    const frame = this.mat(open ? color : isWin ? 0xffffff : 0x8a6244);
    if (isWin) {
      // Flügelrahmen mit Mittelsprosse
      for (const y of [-h / 2 + 0.025, h / 2 - 0.025]) this.box(leaf, width, 0.05, 0.08, frame, 0, y, 0);
      for (const x of [-width / 2 + 0.025, 0, width / 2 - 0.025]) this.box(leaf, 0.05, h, 0.08, frame.clone(), x, 0, 0);
      this.box(grp, width + 0.12, 0.04, WALL_T + 0.12, this.mat(0xe7e2d8), s + width / 2, y0 - 0.01, 0);
    } else if (!garage) {
      for (const z of [-0.04, 0.04]) {
        this.box(leaf, width * 0.68, h * 0.74, 0.012, frame.clone(), 0, 0, z * 0.75);
        this.box(leaf, 0.12, 0.03, 0.04, this.mat(0xd7dbe0), width * 0.36, 0, z * 1.4);
      }
    } else {
      for (let i = 1; i < 5; i++) this.box(leaf, width, 0.012, 0.062, this.mat(0x6b7280), 0, -h / 2 + (i * h) / 5, 0);
    }
    // Türzarge bzw. Fensterlaibung
    for (const x of [s + 0.02, s + width - 0.02]) this.box(grp, 0.04, h, WALL_T + 0.02, this.mat(isWin ? 0xffffff : 0xcbbba5), x, y0 + h / 2, 0);
    if (garage) {
      // Garagentor schiebt sich nach oben
      const pos = shutter?.attributes.current_position ?? (open ? 100 : 0);
      leaf.scale.y = Math.max(0.08, 1 - pos / 100);
      leaf.position.y = h - (h * leaf.scale.y) / 2;
    } else if (tilted) hinge.rotation.x = 0.35 * side;
    else if (open) hinge.rotation.y = -1.1 * side;
    if (windy) {
      grp.updateWorldMatrix(true, false);
      const inside = (n) => { const p = grp.localToWorld(new THREE.Vector3(s + width / 2, 0, n)); const room = roomAt(this.floor, [p.x - this.off, p.z]); return !!room && hasWalls(room); };
      const plus = inside(0.35), minus = inside(-0.35);
      // Innentüren zwischen zwei Zimmern ziehen nicht
      if (isWin || plus !== minus) wind(grp, this.anim, s + width / 2, width, plus ? 1 : -1);
    }
    if (open && !windy) {
      this.box(grp, width, 0.04, WALL_T + 0.08, new THREE.MeshBasicMaterial({ color: 0xff3b1f }), s + width / 2, y0 + 0.02, 0);
      grp.updateWorldMatrix(true, false);
      const pos = grp.localToWorld(new THREE.Vector3(s + width / 2, y0 + h + 0.35, 0));
      this.addLabel(`${isWin ? "Fenster" : garage ? "Garagentor" : "Tür"} ${tilted ? "gekippt" : "offen"}`, "alert", pos, () => this.h.entity(o.entity, true));
    }
    if (shutter && !garage) {
      const position = shutter.attributes.current_position ?? (shutter.state === "closed" ? 0 : 100);
      const drop = h * (1 - position / 100);
      if (drop > 0.02) this.box(grp, width, drop, 0.04, this.mat(0x6b7280), s + width / 2, y0 + h - drop / 2, 0.08 * side);
    }
    if (o.lock) {
      const s2 = st(o.lock), cls = lockClass(s2), moving = cls.startsWith("moving");
      const tone = moving ? 0x3b82f6 : { locked: 0x22c55e, unlocked: 0xff8a1f, open: 0xff8a1f, jammed: 0xef4444 }[cls] || 0x9ca3af;
      if (h > 0.5) for (const z of [-1, 1]) {
        // Schlossgehäuse mit leuchtendem Ring auf beiden Seiten der Tür
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.05, 28), this.mat(0x1f2328));
        body.rotation.x = Math.PI / 2;
        body.position.set(width * 0.36, 0.2, z * 0.05);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.016, 10, 36, moving ? 4.4 : Math.PI * 2), new THREE.MeshBasicMaterial({ color: tone, transparent: true }));
        ring.position.set(width * 0.36, 0.2, z * 0.078);
        const knob = this.box(leaf, 0.022, 0.1, 0.03, this.mat(0xd7dbe0), width * 0.36, 0.2, z * 0.085);
        knob.rotation.z = cls === "locked" ? Math.PI / 2 : 0;
        leaf.add(body, ring);
        if (moving) this.anim.push((t) => (ring.rotation.z = -t * 5));
        else if (cls !== "offline") this.anim.push((t) => (ring.material.opacity = 0.7 + 0.3 * Math.sin(t * (cls === "jammed" ? 9 : 2.2))));
      }
      grp.updateWorldMatrix(true, false);
      const at = grp.localToWorld(new THREE.Vector3(s + width / 2, y0 + h + 0.12, 0));
      const pin = this.addLabel(`<ha-icon icon="mdi:${LOCK_STATES[s2?.state]?.[1] || "lock-question"}"></ha-icon>`, `lockpin ${cls}`, at, () => this.h.entity(o.lock, true));
      pin.title = `${s2?.attributes.friendly_name || o.lock}: ${LOCK_STATES[s2?.state]?.[0] || "nicht erreichbar"}`;
      pin.dataset.lock = o.lock;
    }
    if (o.cover) {
      grp.updateWorldMatrix(true, false);
      this.addMarker(o.cover, shutter, grp.localToWorld(new THREE.Vector3(s + width / 2, y0 + h / 2, 0)));
    }
  }

  device(g, d, base, s) {
    const domain = domainOf(d.entity);
    const look = autoLook(d.entity, s);
    if (look) return this.furniture(g, { id: d.id, type: look, x: d.x, y: d.y, w: FURNITURE[look][1], d: FURNITURE[look][2], rot: d.rot || 0, entity: d.entity }, base, s);
    const on = s && ACTIVE.includes(s.state);
    const pos = new THREE.Vector3(d.x, Math.min(d.h, 2.4), d.y);
    const node = new THREE.Group();
    node.position.copy(pos);
    node.rotation.y = -((d.rot || 0) * Math.PI) / 180;
    node.userData.entity = d.entity;
    node.userData.item = d.id;
    this.entityMeshes.push(node);
    g.add(node);
    
    if (domain === "light" || d.lamp) {
      const [r, gg, b] = on ? lightColor(s) : [120, 128, 140];
      const c = new THREE.Color().setRGB(r / 255, gg / 255, b / 255, THREE.SRGBColorSpace);
      node.add(new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), new THREE.MeshBasicMaterial({ color: c })));
      if (on) {
        const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowTexture(), color: c, transparent: true, depthWrite: false, opacity: 0.4 + 0.6 * brightness(s) }));
        sprite.scale.setScalar(1.0 + brightness(s));
        node.add(sprite);
      }
    } else if (domain === "media_player") {
      this.box(node, 0.22, 0.34, 0.2, this.mat(on ? 0x8b5cf6 : 0x374151), 0, 0, 0);
      if (s?.state === "playing" && this.effect("music")) {
        notes(node, this.anim);
        [0, 0.5].forEach((offset) => {
          const ring = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.28, 40), new THREE.MeshBasicMaterial({ color: 0x8b5cf6, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
          ring.rotation.x = -Math.PI / 2;
          node.add(ring);
          this.anim.push((t) => { const p = (t * 0.7 + offset) % 1; ring.scale.setScalar(1 + p * 2.5); ring.material.opacity = 0.8 * (1 - p); });
        });
      }
    } else if (domain === "climate") {
      const action = s?.attributes.hvac_action;
      const color = action === "heating" ? 0xff8a3d : action === "cooling" ? 0x2f9bff : 0xeef0f3;
      // Heizkörper mit Rippen, unabhängig von der eingestellten Höhe am Boden
      node.position.y = 0;
      for (let i = 0; i < 7; i++) this.box(node, 0.065, 0.5, 0.1, this.mat(color, { emissive: action === "heating" ? 0x551d00 : 0x000000 }), (i - 3) * 0.085, 0.38, 0);
      this.box(node, 0.62, 0.035, 0.11, this.mat(0xcfd3d9), 0, 0.65, 0);
      if (action === "heating" && this.effect("heat")) heat(node, this.anim, 0);
    } else if (domain === "fan") {
      const rotor = new THREE.Group();
      node.add(rotor);
      for (let i = 0; i < 3; i++) {
        const blade = this.box(rotor, 0.34, 0.02, 0.09, this.mat(on ? 0x22c55e : 0x6b7280), 0, 0, 0);
        blade.geometry.translate(0.18, 0, 0);
        blade.rotation.y = (i * Math.PI * 2) / 3;
      }
      if (on) this.anim.push((t) => (rotor.rotation.y = t * 6));
    } else {
      const alarm = domain === "binary_sensor" && s?.state === "on";
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10), this.mat(alarm ? 0xff5a36 : on ? 0x22c55e : 0x6b7280));
      node.add(ball);
      if (alarm) this.anim.push((t) => ball.scale.setScalar(1.2 + 0.5 * Math.sin(t * 5)));
    }
    this.addMarker(d.entity, s, new THREE.Vector3(d.x + this.off, base + pos.y + 0.28, d.y));
  }

  furniture(g, f, base, s) {
    if (!FURNITURE[f.type]) return;
    const isAc = AC_TYPES.includes(f.type), action = climateAction(s, f.type), on = isAc && domainOf(f.entity) === "climate" ? !!action : itemOn(s);
    const [r, gg, b] = lightColor(s);
    const color = new THREE.Color().setRGB(r / 255, gg / 255, b / 255, THREE.SRGBColorSpace);
    const level = brightness(s);
    const glow = () => new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowTexture(), color: f.type === "xmastree" ? 0xffd27a : f.type === "fireplace" ? 0xff8a2a : color, transparent: true, depthWrite: false, opacity: 0.55 }));
    const z = elevation(f, this.floor), h = FURNITURE[f.type][3];
    const late = [];
    const node = buildFurniture(f, {
      on, color, level, anim: this.anim, glow, mat: this.matAt(f.x, f.y), heating: action === "heating", screen: () => this.screen(s),
      glowAt: (c, x, y, pz, size) => late.push((n) => { const sp = glow(); sp.material.color.set(c); sp.position.set(x, y, pz); sp.scale.setScalar(size); n.add(sp); }),
      puff: (y, c, scale, pz) => late.push((n) => puff(n, this.anim, { y, color: c, scale, z: pz })),
      rain: (x, y, pz, r0) => late.push((n) => water(n, this.anim, 60, (k, p) => [x + Math.cos(k * 2.4) * r0 * Math.sqrt((k % 9) / 9), y * (1 - p * p) + 0.06, pz + Math.sin(k * 2.4) * r0 * Math.sqrt((k % 9) / 9)])),
      spray: (y) => late.push((n) => water(n, this.anim, 90, (k, p, t) => { const a = Math.sin(t * 0.8) * 1.1 + (k % 6) * 0.1, d0 = p * 1.9; return [Math.sin(a) * d0, y + p * 1.5 - p * p * 1.72, Math.cos(a) * d0]; })),
    });
    late.forEach((fn) => fn(node));
    node.position.set(f.x, base + z, f.y);
    node.rotation.y = -((f.rot || 0) * Math.PI) / 180;
    g.add(node);
    if (!z && !["rug", "stairs", "pool", "fence", "parasol", "stringlights", "trampoline", "shower", "vacuum", "underfloor"].includes(f.type)) {
      const round = ["xmastree", "plant", "tree", "floorlamp", "gardenlamp"].includes(f.type) ? 0.9 : 1.3;
      const shadow = new THREE.Mesh(new THREE.PlaneGeometry(f.w * round, f.d * round), new THREE.MeshBasicMaterial({ map: this.keep(shadowTexture("blob")), transparent: true, depthWrite: false }));
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.y = 0.006;
      node.add(shadow);
    }
    // Bewegte Effekte passend zum Gerät
    if (on && MUSIC_TYPES.includes(f.type) && s.state === "playing" && this.effect("music")) { const top = new THREE.Group(); top.position.y = h * 0.8; node.add(top); notes(top, this.anim); }
    if (on && isAc && this.effect("heat")) airflow(node, this.anim, { y: f.type === "ac" ? 0.05 : h * 0.8, width: f.w, floorY: -z, action: action || "cooling" });
    if (on && ["radiator", "fanheater"].includes(f.type) && this.effect("heat")) heat(node, this.anim, 0);
    if (f.type === "underfloor") this.underfloor(g, f, on, action === "cooling");
    node.userData.item = f.id;
    if (!f.entity) return;
    // Möbel selbst ist antippbar
    node.userData.entity = f.entity;
    this.entityMeshes.push(node);
    const at = new THREE.Vector3(f.x + this.off, base + z + h + 0.25, f.y);
    this.addMarker(f.entity, s, at, iconOf(f.type));
    if (on && node.userData.robot) this.roam(g, f, node.userData.robot, at);
  }

  // Fußbodenheizung: Heizschlangen über die ganze Raumfläche, im Betrieb glühend
  underfloor(g, f, on, cooling) {
    const room = roomAt(this.floor, [f.x, f.y]);
    if (!room) return;
    const color = on ? (cooling ? 0x2f9bff : 0xff6a2b) : 0x8b919b, show = on && this.effect("heat");
    const ys = room.points.map((p) => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), gap = Math.max(0.28, (y1 - y0) / 40), rows = [];
    for (let y = y0 + 0.22; y < y1 - 0.15; y += gap) {
      // Schnittpunkte der Zeile mit den Raumkanten ergeben die Abschnitte im Raum
      const hits = room.points.flatMap(([ax, ay], i) => { const [bx, by] = room.points[(i + 1) % room.points.length]; return ay > y !== by > y ? [ax + ((y - ay) * (bx - ax)) / (by - ay)] : []; }).sort((a, b) => a - b);
      for (let i = 0; i + 1 < hits.length; i += 2) {
        const a = hits[i] + 0.2, b = hits[i + 1] - 0.2;
        if (b - a > 0.2) rows.push([a, b, y]);
      }
    }
    const strip = (w, d, x, y, n) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: on ? 0.55 : 0.22, depthWrite: false }));
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, 0.009, y);
      g.add(m);
      if (show) this.anim.push((t) => (m.material.opacity = 0.42 + 0.3 * Math.sin(t * 2.4 - n * 0.55)));
    };
    rows.forEach(([a, b, y], n) => {
      strip(b - a, 0.05, (a + b) / 2, y, n);
      const next = rows[n + 1];
      if (next && Math.abs(next[2] - y - gap) < 0.01) { const x = n % 2 ? Math.max(a, next[0]) + 0.025 : Math.min(b, next[1]) - 0.025; if (x > a && x < b) strip(0.05, gap - 0.05, x, y + gap / 2, n); }
    });
    if (!show) return;
    const shape = new THREE.Shape(room.points.map(([x, y]) => new THREE.Vector2(x, -y)));
    const warm = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color, transparent: true, depthWrite: false }));
    warm.rotation.x = -Math.PI / 2;
    warm.position.y = 0.007;
    g.add(warm);
    this.anim.push((t) => (warm.material.opacity = 0.14 + 0.06 * Math.sin(t * 1.6)));
    for (const k of [0.25, 0.75]) { const r = rows[Math.floor(rows.length * k)]; if (!r) continue; const n = new THREE.Group(); n.position.set(r[0] + (r[1] - r[0]) * (k < 0.5 ? 0.3 : 0.7), 0, r[2]); g.add(n); if (!cooling) puff(n, this.anim, { y: 0.05, color: 0xf2621d, scale: 1.2 }); }
  }

  // --- Auswählen und Ziehen im Editor ---
  ray(e) {
    const r = this.renderer.domElement.getBoundingClientRect(), ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), this.camera);
    return ray;
  }
  pickItem(e) {
    for (const hit of this.ray(e).intersectObjects(this.group.children, true)) {
      let o = hit.object;
      if (o.isSprite || o.isLine || o.isPoints || o === this.marked) continue;
      while (o && !o.userData.item) o = o.parent;
      if (o) return o.userData.item;
      if (!hit.object.material?.transparent) return null;
    }
    return null;
  }
  groundPoint(e, height = 0) {
    const p = this.ray(e).ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -height), new THREE.Vector3());
    return p && [p.x, p.z];
  }
  mark(id) {
    let found = null;
    this.group.traverse((o) => { if (!found && o.userData.item === id) found = o; });
    if (!found) return;
    this.group.updateMatrixWorld(true);
    this.marked = new THREE.BoxHelper(found, 0x03a9f4);
    this.marked.material.depthTest = false;
    this.group.add(this.marked);
    this.dirty = true;
  }

  // Saug-/Mähroboter fährt den freien Boden seines Raums ab. Der Weg ist nachgestellt:
  // Home Assistant kennt die echte Position in der Regel nicht.
  roam(g, f, robot, marker) {
    const floor = this.floor, room = roomAt(floor, [f.x, f.y]);
    if (!room) return;
    const size = f.type === "mower" ? 0.3 : 0.18;
    const solid = floor.furniture.filter((m) => m !== f && m.id !== f.id && !PASSABLE.includes(m.type) && elevation(m, floor) < 0.3);
    const clear = (x, y) => [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => roomAt(floor, [x + a * (size + 0.08), y + b * (size + 0.08)]) === room) && !solid.some((m) => onItem(m, [x, y], size));
    const xs = room.points.map((p) => p[0]), ys = room.points.map((p) => p[1]);
    const x0 = Math.min(...xs), y0 = Math.min(...ys), W = Math.max(...xs) - x0, D = Math.max(...ys) - y0;
    const step = Math.max(0.34, Math.sqrt((W * D) / 260)), cells = new Map();
    for (let i = 0; i * step < W; i++) for (let k = 0; k * step < D; k++) { const x = x0 + (i + 0.5) * step, y = y0 + (k + 0.5) * step; if (clear(x, y)) cells.set(`${i},${k}`, { i, k, x, y }); }
    const start = [...cells.values()].sort((a, b) => Math.hypot(a.x - f.x, a.y - f.y) - Math.hypot(b.x - f.x, b.y - f.y))[0];
    if (!start) return;
    // Tiefensuche mit Zurückfahren: jeder Schritt führt auf ein freies Nachbarfeld
    const path = [start], stack = [{ c: start, dir: 0 }], seen = new Set([start]), DIRS = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    while (stack.length) {
      const { c, dir } = stack[stack.length - 1];
      const next = [0, 1, 3, 2].map((o) => (dir + o) % 4).map((n) => ({ c: cells.get(`${c.i + DIRS[n][0]},${c.k + DIRS[n][1]}`), dir: n })).find((n) => n.c && !seen.has(n.c));
      if (next) { seen.add(next.c); stack.push(next); path.push(next.c); } else { stack.pop(); if (stack.length) path.push(stack[stack.length - 1].c); }
    }
    if (path.length < 2) return;
    path.pop();
    g.add(robot);
    robot.userData.entity = f.entity;
    robot.userData.item = f.id;
    this.entityMeshes.push(robot);
    const n = path.length, heading = (i) => { const a = path[(i + n) % n], b = path[(i + 1) % n]; return Math.atan2(b.x - a.x, b.y - a.y); };
    this.anim.push((t) => {
      const p = ((t * 0.45) / step) % n, i = Math.floor(p), q = p - i, a = path[i], b = path[(i + 1) % n];
      const from = heading(i - 1), turn = Math.atan2(Math.sin(heading(i) - from), Math.cos(heading(i) - from));
      robot.position.set(a.x + (b.x - a.x) * q, 0, a.y + (b.y - a.y) * q);
      robot.rotation.y = from + turn * Math.min(1, q * 2.5);
      marker.set(robot.position.x + this.off, 0.45, robot.position.z);
    });
  }

  // Titelbild des laufenden Mediums, sonst das eingebaute Landschaftsbild
  screen(s) {
    const url = s?.attributes.entity_picture;
    return this.keep((url && coverTexture(url, () => this.h.refresh())) || screenTexture());
  }

  addLabel(html, cls, pos, onClick) {
    const el = document.createElement("button");
    el.className = cls;
    el.innerHTML = html;
    el.addEventListener("click", onClick);
    this.overlay.append(el);
    this.markers.push({ el, pos });
    return el;
  }

  addMarker(entity, s, pos, icon) {
    if (!this.detail) return;
    const domain = domainOf(entity);
    let text = "";
    if (domain === "light" && s?.state === "on" && s.attributes.brightness != null) text = `${Math.round(s.attributes.brightness / 2.55)} %`;
    else     if (domain === "climate" && s?.attributes.temperature != null) text = `${s.attributes.temperature}°`;
    else if (domain === "sensor" && s) text = `${s.state} ${s.attributes.unit_of_measurement || ""}`;
    const cls = ["marker", domain, s && ACTIVE.includes(s.state) ? "on" : "", !s || s.state === "unavailable" ? "missing" : ""].join(" ");
    const el = this.addLabel(`<ha-icon icon="${esc(icon || iconFor(entity, s))}"></ha-icon>${text ? `<span>${esc(text)}</span>` : ""}`, cls, pos, () => {});
    el.title = s?.attributes.friendly_name || entity;
    el.dataset.entity = entity;
    let timer, held = false;
    el.addEventListener("pointerdown", () => { held = false; timer = setTimeout(() => { held = true; this.h.entity(entity, true); }, 500); });
    ["pointerleave", "pointercancel"].forEach((n) => el.addEventListener(n, () => clearTimeout(timer)));
    el.addEventListener("pointerup", () => clearTimeout(timer));
    el.addEventListener("click", () => { if (!held) this.h.entity(entity, false); });
    el.addEventListener("contextmenu", (e) => { e.preventDefault(); clearTimeout(timer); held = true; this.h.entity(entity, true); });
  }

  render() {
    this.dirty = false;
    this.renderer.render(this.scene, this.camera);
    const w = this.host.clientWidth, h = this.host.clientHeight, v = new THREE.Vector3();
    const placed = [];
    const items = this.markers.map((m) => { v.copy(m.pos).project(this.camera); return { m, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h, z: v.z }; }).sort((a, b) => a.y - b.y);
    for (const it of items) {
      const el = it.m.el;
      el.style.display = it.z > 1 ? "none" : "";
      if (it.m.pill) {
        const bw = el.offsetWidth, bh = el.offsetHeight;
        it.x = Math.max(bw / 2 + 4, Math.min(w - bw / 2 - 4, it.x));
        for (const p of placed) if (Math.abs(p.x - it.x) < (p.w + bw) / 2 && Math.abs(p.y - it.y) < bh + 4) it.y = p.y + bh + 4;
        placed.push({ x: it.x, y: it.y, w: bw });
      }
      el.style.transform = `translate(-50%,-50%) translate(${it.x}px,${it.y}px)`;
    }
  }

  dispose() { this.stop(); this.ro.disconnect(); this.clear(); this.controls.dispose(); this.renderer.dispose(); this.renderer.forceContextLoss(); }
}
