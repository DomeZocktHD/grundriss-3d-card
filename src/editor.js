// 2D-Grundriss-Editor
import { roomItems, setRoomItem, canMeasure, measure, measureSource, areaEntities, entityShown, placedEntities, iconFor, KINDS, kindOf, hasWalls, roomAt, areaOf, normalize, uid, esc, emptyPlan, DOMAINS, domainOf, defaultHeight, pointInPoly, centroid, projectOnSegment, wallsOf } from "./model.js";

import { FLOOR_GROUPS, floorType, floorCanvas, TILE_M } from "./textures.js";
import { settle, inWall } from "./snap.js";
import { searchable } from "./combo.js";
import { isDoorLock } from "./lock.js";
import { fillDirections, inward, STYLES, styleKey, styleOf, sidesOf } from "./doors.js";
import { View3D } from "./view3d.js";
import { drawOpening, drawItem, thumb, releasePreview } from "./preview.js";
import { FURNITURE, CATEGORIES, looksFor, autoLook, linksOf, isTop, onItem, elevation } from "./furniture.js";

const WALL_COLORS = ["#f3eee4", "#ffffff", "#d9cbb2", "#b8c9b0", "#aebfd1", "#e3b7a6", "#e8c766", "#8d9299", "#3f5a73", "#7a3b3b"];
const FLOOR_COLORS = ["#c08a55", "#7a5235", "#d8c7a5", "#e6e6e3", "#8b8f94", "#3c3f44", "#5f7794", "#8a9a6b", "#a85d52", "#d9b8c4"];
const DOOR_COLORS = ["#f4f2ec", "#d9b98c", "#c79a63", "#a0785a", "#6b4a32", "#9aa0a8", "#3b424c", "#1d1f23", "#9c3a34", "#3f5f4b", "#35557a"];
const colors = (label, key, value, list, fallback) => `<div class="colors"><span>${label}</span><div>${list.map((c) => `<button data-swatch="${key}:${c}" style="background:${c}" class="${c === value ? "sel" : ""}" title="${c}" aria-label="${label} ${c}"></button>`).join("")}<input type="color" data-k="${key}" value="${value || fallback}" aria-label="${label}: eigene Farbe"></div><button data-swatch="${key}:">Standard</button></div>`;

const TOOLS = [["select", "Auswählen"], ["rect", "Raum (Rechteck)"], ["poly", "Raum (frei)"], ["window", "Fenster"], ["door", "Tür"], ["garage", "Garagentor"], ["device", "Entität"], ["furniture", "Möbel & Geräte"]];
const HINTS = {
  select: "Antippen zum Auswählen, ziehen zum Verschieben, am blauen Griff drehen. Leere Fläche ziehen = Ansicht bewegen.",
  rect: "Von einer Ecke zur gegenüberliegenden ziehen.",
  poly: "Ecke für Ecke antippen. Zum Abschließen den ersten Punkt antippen.",
  window: "Auf eine Wand tippen. Danach Art, Farbe und Öffnungsrichtung wählen.",
  door: "Auf eine Wand tippen. Danach Türart, Farbe und Öffnungsrichtung wählen.",
  garage: "Auf eine Wand der Garage tippen.",
  device: "Links eine Entität wählen und in den Plan tippen. Danach das Aussehen festlegen.",
  furniture: "Möbelstück wählen, dann in den Plan tippen.",
};

export class Editor {
  constructor(host, { plan, floor, hass, onSave, onCancel }) {
    this.plan = normalize(JSON.parse(JSON.stringify(plan)));
    this.fi = Math.max(0, floor);
    this.hass = hass;
    this.onSave = onSave;
    this.tool = "select";
    this.snapOn = true;
    try { this.snapOn = localStorage.getItem("grundriss-3d-snap") !== "0"; } catch {}
    this.sel = null;
    this.draft = null;
    this.history = [];
    this.scale = 60;
    this.off = [40, 40];
    this.filter = "";
    this.pick = null;
    this.pointers = new Map();
    this.el = document.createElement("div");
    this.el.className = "editor";
    this.el.innerHTML = `
      <div class="bar">
        <span class="floors"></span><button data-a="addfloor">+ Etage</button>
        <span class="grow"></span>
        <button data-a="undo">Rückgängig</button><button data-a="bg">Vorlage laden</button>
        <button data-a="export">Export</button><button data-a="import">Import</button>
        <button data-a="cancel">Abbrechen</button><button data-a="save" class="primary">Speichern</button>
      </div>
      <div class="bar tools">${TOOLS.map(([k, n]) => `<button data-tool="${k}">${n}</button>`).join("")}<span class="grow"></span><button data-a="snap" title="Möbel und Geräte rasten an Wänden ein">Einrasten</button><span class="modes"><button data-mode="plan">Draufsicht</button><button data-mode="both">Beides</button><button data-mode="d3">3D / Seite</button></span></div>
      <div class="main"><div class="side"><p class="hint"></p><div class="props"></div></div><div class="work"><div class="canvaswrap"><canvas></canvas></div><div class="pane3d"><div class="view"></div><span class="tip3d">Ziehen dreht · Gegenstand ziehen verschiebt</span><div class="rot3d" hidden><button data-a="rotl" aria-label="Nach links drehen">↺ 45°</button><button data-a="rotr" aria-label="Nach rechts drehen">↻ 45°</button></div></div></div></div>
      <input type="file" class="bgfile" accept="image/*" hidden><input type="file" class="jsonfile" accept="application/json,.json" hidden>`;
    host.append(this.el);
    this.canvas = this.el.querySelector("canvas");
    this.el.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.ent) this.toggleEntity(b.dataset.ent);
      else if (b.dataset.entall) this.toggleAll(b.dataset.entall === "on");
      else if (b.dataset.mode) this.setMode(b.dataset.mode);
      else if (b.dataset.angle) { this.angle = b.dataset.angle; this.drawPreview(); }
      else if (b.dataset.tool) { this.tool = b.dataset.tool; this.draft = null; this.sel = null; this.refresh(); }
      else if (b.dataset.floor) { this.fi = +b.dataset.floor; this.sel = null; this.draft = null; this.refresh(); }
      else if (b.dataset.style) this.setProp("style", b.dataset.style);
      else if (b.dataset.dir) this.setDirection(b.dataset.dir[0] === "1", b.dataset.dir[1] === "1");
      else if (b.dataset.swatch) { const [k, v] = b.dataset.swatch.split(":"); this.setProp(k, v); }
      else if (b.dataset.furn) { this.furnPick = b.dataset.furn; this.el.querySelectorAll("[data-furn]").forEach((x) => x.classList.toggle("active", x === b)); }
      else if (b.dataset.pick) { this.pick = b.dataset.pick; this.renderList(); }
      else if (b.dataset.a) this.action(b.dataset.a, onCancel);
    });
    this.el.querySelector(".bgfile").addEventListener("change", (e) => this.loadBackground(e.target));
    this.el.querySelector(".jsonfile").addEventListener("change", (e) => this.importJson(e.target));
    this.el.tabIndex = -1;
    this.el.addEventListener("keydown", (e) => {
      e.stopPropagation();
      if (e.target.matches("input,select")) return;
      if ((e.key === "Delete" || e.key === "Backspace") && this.sel) { e.preventDefault(); this.remove(); }
      if (e.key.toLowerCase() === "r" && !e.ctrlKey && !e.metaKey && this.canRotate) { e.preventDefault(); this.rotateBy(e.shiftKey ? -45 : 45); }
    });
    const c = this.canvas;
    c.addEventListener("pointerdown", (e) => this.down(e));
    c.addEventListener("pointermove", (e) => this.move(e));
    c.addEventListener("pointerup", (e) => this.up(e));
    c.addEventListener("pointercancel", (e) => this.up(e));
    c.addEventListener("wheel", (e) => { e.preventDefault(); this.zoom(e.deltaY < 0 ? 1.12 : 1 / 1.12, this.local(e)); }, { passive: false });
    this.ro = new ResizeObserver(() => this.draw());
    this.ro.observe(c.parentElement);
    this.start3d();
    this.setMode(this.el.clientWidth > 900 ? "both" : "plan");
    this.refresh();
    requestAnimationFrame(() => this.fit());
  }

  get floor() { return this.plan.floors[this.fi]; }
  snapshot() { this.history.push(JSON.stringify(this.plan)); if (this.history.length > 50) this.history.shift(); this.changed = true; }
  destroy() { this.closed = true; this.ro.disconnect(); this.view?.dispose(); releasePreview(); this.el.remove(); }

  // --- 3D-Ansicht neben dem Plan ---
  setMode(mode) {
    this.mode = mode;
    this.el.querySelector(".work").dataset.mode = mode;
    this.el.querySelectorAll("[data-mode]").forEach((b) => b.tagName === "BUTTON" && b.classList.toggle("active", b.dataset.mode === mode));
    if (mode === "plan") this.view?.stop(); else this.view?.start();
    this.key3d = null;
    requestAnimationFrame(() => { if (!this.closed) { this.fit(); this.sync3d(); } });
  }

  start3d() {
    const host = this.el.querySelector(".pane3d .view");
    try { this.view = new View3D(host, { entity() {}, room() {}, refresh: () => { this.key3d = null; this.sync3d(); } }); }
    catch { host.textContent = "3D wird von diesem Browser nicht unterstützt."; return; }
    this.view.wallHeight = 1.1;
    this.view.mode = "day";
    let drag = null;
    // In der Capture-Phase, damit beim Ziehen eines Gegenstands nicht die Kamera dreht
    host.addEventListener("pointerdown", (e) => {
      if (!e.isPrimary) { drag = null; return; }
      const id = this.view.pickItem(e);
      const type = id && ["furniture", "devices", "openings"].find((t) => this.floor[t].some((o) => o.id === id));
      if (!type) return;
      this.tool = "select";
      this.sel = { type, id };
      const o = this.selected, height = type === "devices" ? Math.min(o.h, 2.4) : 0, at = this.view.groundPoint(e, height);
      if (at) { drag = { at, x: o.x, y: o.y, height, moved: false }; this.view.controls.enabled = false; }
      this.refresh();
    }, true);
    host.addEventListener("pointermove", (e) => {
      if (!drag || !this.selected) return;
      const p = this.view.groundPoint(e, drag.height);
      if (!p) return;
      const dx = p[0] - drag.at[0], dy = p[1] - drag.at[1];
      if (!drag.moved && Math.hypot(dx, dy) < 0.06) return;
      if (!drag.moved) { this.snapshot(); drag.moved = true; }
      const o = this.selected;
      if (this.sel.type === "openings") { const w = this.nearestWall([drag.x + dx, drag.y + dy]); if (w) Object.assign(o, { x: w.x, y: w.y }); }
      else { o.x = +(drag.x + dx).toFixed(2); o.y = +(drag.y + dy).toFixed(2); if (!e.altKey) this.settle(o); else this.guides = []; }
      this.draw();
    }, true);
    const end = () => { this.guides = []; this.view.controls.enabled = true; if (drag?.moved) this.refresh(); drag = null; };
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    const dispose = this.view.dispose.bind(this.view);
    this.view.dispose = () => { window.removeEventListener("pointerup", end); window.removeEventListener("pointercancel", end); dispose(); };
  }

  sync3d() {
    if (!this.view || this.mode === "plan" || this.pending3d) return;
    this.pending3d = true;
    requestAnimationFrame(() => {
      this.pending3d = false;
      if (this.closed || this.mode === "plan") return;
      const { bg, ...floor } = this.floor, key = JSON.stringify([floor, this.sel?.id]);
      if (key === this.key3d) return;
      this.key3d = key;
      this.view.build({ floors: [this.floor] }, 0, this.hass, false);
      if (this.sel && this.sel.type !== "rooms") this.view.mark(this.sel.id);
      // Nur bei neuer Etage oder geänderten Räumen neu einpassen, sonst bleibt die Kamera stehen
      const frame = JSON.stringify([floor.id, floor.rooms.map((r) => r.points)]);
      if (frame !== this.frame3d) { this.frame3d = frame; this.view.frame(); }
    });
  }

  // --- Vorschau des ausgewählten Geräts ---
  previewHtml() {
    return `<div class="preview"><canvas width="500" height="320"></canvas><div class="row">${[["iso", "Schräg"], ["front", "Vorne"], ["side", "Seite"], ["top", "Oben"]].map(([k, n]) => `<button data-angle="${k}">${n}</button>`).join("")}</div></div>`;
  }
  drawPreview() {
    const canvas = this.el.querySelector(".preview canvas"), o = this.selected;
    if (!canvas || !o) return;
    if (this.sel.type === "openings") {
      try { drawOpening(canvas, o, styleKey(o, this.floor), this.angle || "iso"); } catch { canvas.hidden = true; }
      return this.previewControls(canvas);
    }
    const type = this.sel.type === "furniture" ? o.type : autoLook(o.entity, this.hass.states[o.entity]);
    if (!type) return;
    const size = this.sel.type === "furniture" ? o : { type, w: FURNITURE[type][1], d: FURNITURE[type][2] };
    try { drawItem(canvas, { ...size, type }, this.angle || "iso", true); } catch { canvas.hidden = true; }
    this.previewControls(canvas);
  }
  previewControls(canvas) {
    this.el.querySelectorAll("[data-angle]").forEach((b) => b.classList.toggle("active", b.dataset.angle === (Array.isArray(this.angle) ? "" : this.angle || "iso")));
    if (canvas.dataset.ready) return;
    canvas.dataset.ready = "1";
    const base = { iso: [0.65, 0.5], front: [0, 0.06], side: [Math.PI / 2, 0.06], top: [0, 1.5] };
    let from = null;
    canvas.addEventListener("pointerdown", (e) => { canvas.setPointerCapture(e.pointerId); from = { x: e.clientX, y: e.clientY, a: Array.isArray(this.angle) ? this.angle : base[this.angle || "iso"] }; });
    canvas.addEventListener("pointermove", (e) => { if (from) { this.angle = [from.a[0] - (e.clientX - from.x) * 0.012, Math.max(-0.1, Math.min(1.5, from.a[1] + (e.clientY - from.y) * 0.01))]; this.drawPreview(); } });
    for (const n of ["pointerup", "pointercancel"]) canvas.addEventListener(n, () => (from = null));
  }

  // Vorschaubilder nach und nach erzeugen, damit die Liste sofort bedienbar ist
  loadThumbs() {
    clearTimeout(this.thumbTimer);
    const next = () => {
      const open = [...this.el.querySelectorAll("img[data-thumb]")].slice(0, 4);
      for (const img of open) { const src = thumb(img.dataset.thumb); delete img.dataset.thumb; if (src) img.src = src; else img.remove(); }
      if (open.length) this.thumbTimer = setTimeout(next, 0);
    };
    this.thumbTimer = setTimeout(next, 0);
  }

  // Darstellung einer Entität wechseln: Symbol (devices) oder ein 3D-Gerät (furniture)
  setLook(type) {
    const o = this.selected, isDevice = this.sel.type === "devices";
    if (isDevice && !type) return;
    this.snapshot();
    if (!isDevice && type) {
      Object.assign(o, { type, w: FURNITURE[type][1], d: FURNITURE[type][2] });
      delete o.z;
    } else {
      const f = this.floor, to = isDevice ? "furniture" : "devices";
      f[this.sel.type] = f[this.sel.type].filter((x) => x.id !== o.id);
      f[to].push(isDevice ? { id: o.id, type, x: o.x, y: o.y, w: FURNITURE[type][1], d: FURNITURE[type][2], rot: o.rot || 0, entity: o.entity } : { id: o.id, entity: o.entity, x: o.x, y: o.y, h: defaultHeight(o.entity), rot: o.rot || 0 });
      this.sel = { type: to, id: o.id };
    }
    this.settle(this.selected, "new");
    this.guides = [];
    this.refresh();
  }
  lookField(o, current) {
    if (!o.entity) return "";
    const auto = autoLook(o.entity, this.hass.states[o.entity]), d = domainOf(o.entity);
    const base = auto ? FURNITURE[auto][0] : d === "climate" ? "Heizkörper" : "einfaches Symbol";
    const list = looksFor(d);
    if (current && !list.includes(current)) list.unshift(current);
    const opt = (k) => `<option value="${k}" ${k === current ? "selected" : ""}>${esc(FURNITURE[k][0])}</option>`;
    const groups = Object.entries(CATEGORIES).map(([cat, types]) => [cat, types.filter((k) => list.includes(k))]).filter(([, t]) => t.length);
    return `<label><span>Darstellung: So sieht es im Haus aus</span><select data-k="look"><option value="">Automatisch (${esc(base)})</option>${groups.map(([cat, t]) => `<optgroup label="${cat}">${t.map(opt).join("")}</optgroup>`).join("")}</select></label>`;
  }

  action(a, onCancel) {
    if (a === "save") this.onSave(this.plan, this.fi);
    else if (a === "cancel") { if (!this.changed || confirm("Änderungen verwerfen?")) onCancel(); }
    else if (a === "undo" && this.history.length) { this.plan = JSON.parse(this.history.pop()); this.fi = Math.min(this.fi, this.plan.floors.length - 1); this.sel = null; this.refresh(); }
    else if (a === "addfloor") { this.snapshot(); const f = emptyPlan().floors[0]; f.name = `Etage ${this.plan.floors.length + 1}`; this.plan.floors.push(f); this.fi = this.plan.floors.length - 1; this.sel = null; this.refresh(); }
    else if (a === "floorup" || a === "floordown") {
      const j = this.fi + (a === "floorup" ? 1 : -1), list = this.plan.floors;
      if (j < 0 || j >= list.length) return;
      this.snapshot(); [list[this.fi], list[j]] = [list[j], list[this.fi]]; this.fi = j; this.refresh();
    } else if (a === "copyfloor") {
      this.snapshot();
      this.floor.rooms = this.plan.floors[this.fi - 1].rooms.filter((r) => kindOf(r) === "room").map((r) => ({ id: uid(), name: r.name, points: r.points.map((p) => [...p]) }));
      this.refresh(); this.fit();
    }
    else if (a === "bg") this.el.querySelector(".bgfile").click();
    else if (a === "import") this.el.querySelector(".jsonfile").click();
    else if (a === "export") {
      const url = URL.createObjectURL(new Blob([JSON.stringify(this.plan, null, 2)], { type: "application/json" }));
      const link = Object.assign(document.createElement("a"), { href: url, download: "grundriss.json" });
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } else if (a === "delete") this.remove();
    else if ((a === "rotl" || a === "rotr") && this.canRotate) this.rotateBy(a === "rotl" ? -45 : 45);
    else if (a === "snap") {
      this.snapOn = !this.snapOn;
      try { localStorage.setItem("grundriss-3d-snap", this.snapOn ? "1" : "0"); } catch {}
      this.refresh();
    } else if (a === "freeall") this.freeAll();
    else if (a === "openall") this.styleOpenings();
    else if (a === "styleall") {
      const src = this.selected;
      if (!confirm(`Boden und Wandfarbe von "${src.name}" auf alle Zimmer dieser Etage übertragen?`)) return;
      this.snapshot();
      // Bei "Automatisch" den tatsächlich sichtbaren Belag übernehmen
      const type = floorType(src);
      for (const r of this.floor.rooms) if (kindOf(r) === "room") Object.assign(r, { floor: type, floorColor: src.floorColor || "", wall: src.wall || "" });
      this.refresh();
    } else if (a === "copy") {
      this.snapshot();
      // Kopie ohne Geräteverknüpfung, leicht versetzt
      const copy = { ...this.selected, id: uid(), entity: "", x: this.selected.x + 0.3, y: this.selected.y + 0.3 };
      this.floor.furniture.push(copy);
      this.sel = { type: "furniture", id: copy.id };
      this.refresh();
    }
    else if (a === "auto") this.autoPlace();
    else if (a === "delfloor") { if (this.plan.floors.length > 1 && confirm(`Etage "${this.floor.name}" löschen?`)) { this.snapshot(); this.plan.floors.splice(this.fi, 1); this.fi = 0; this.refresh(); } }
    else if (a === "delbg") { this.snapshot(); delete this.floor.bg; this.refresh(); }
  }

  async loadBackground(input) {
    const file = input.files[0];
    input.value = "";
    if (!file) return;
    const img = await createImageBitmap(file);
    const k = Math.min(1, 1400 / Math.max(img.width, img.height));
    const c = Object.assign(document.createElement("canvas"), { width: img.width * k, height: img.height * k });
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const w = parseFloat(String(prompt("Wie breit ist das gesamte Bild in Metern? (ungefähr reicht)", "12") || "").replace(",", "."));
    if (!(w > 0)) return;
    this.snapshot();
    this.floor.bg = { src: c.toDataURL("image/jpeg", 0.7), w, h: (w * c.height) / c.width };
    this.refresh();
    this.fit();
  }

  async importJson(input) {
    const file = input.files[0];
    input.value = "";
    if (!file) return;
    try {
      const p = JSON.parse(await file.text());
      if (!p.floors?.length || !p.floors.every((f) => f.rooms && f.openings && f.devices)) throw new Error();
      this.snapshot(); this.plan = fillDirections(normalize(p)); this.fi = 0; this.sel = null; this.refresh(); this.fit();
    } catch { alert("Das ist keine gültige Grundriss-Datei."); }
  }

  // --- Koordinaten ---
  local(e) { const r = this.canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  world([px, py]) { return [(px - this.off[0]) / this.scale, (py - this.off[1]) / this.scale]; }
  screen([x, y]) { return [x * this.scale + this.off[0], y * this.scale + this.off[1]]; }
  snap(p) {
    for (const r of this.floor.rooms) for (const v of r.points) if (Math.hypot(v[0] - p[0], v[1] - p[1]) < 10 / this.scale) return [...v];
    return p.map((v) => Math.round(v * 10) / 10);
  }
  zoom(f, at) {
    const w = this.world(at);
    this.scale = Math.min(300, Math.max(12, this.scale * f));
    this.off = [at[0] - w[0] * this.scale, at[1] - w[1] * this.scale];
    this.draw();
  }
  fit() {
    const pts = this.floor.rooms.flatMap((r) => r.points);
    if (this.floor.bg) pts.push([0, 0], [this.floor.bg.w, this.floor.bg.h]);
    const wrap = this.canvas.parentElement, W = wrap.clientWidth, H = wrap.clientHeight;
    if (!W || !H) return;
    if (!pts.length) { this.scale = Math.max(30, Math.min(W / 12, H / 9)); this.off = [30, 30]; }
    else {
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      this.scale = Math.min((W - 60) / (x1 - x0 || 1), (H - 60) / (y1 - y0 || 1), 150);
      this.off = [(W - (x0 + x1) * this.scale) / 2, (H - (y0 + y1) * this.scale) / 2];
    }
    this.draw();
  }

  // --- Eingabe ---
  hit(p) {
    const f = this.floor, tol = 14 / this.scale;
    const near = (o) => Math.hypot(o.x - p[0], o.y - p[1]);
    const dev = f.devices.find((d) => near(d) < tol);
    if (dev) return { type: "devices", id: dev.id };
    // Türen und Fenster nur direkt auf der Wand greifen, sonst verdecken sie Möbel davor
    const op = f.openings.find((o) => {
      const a = this.nearestWall([o.x, o.y])?.angle || 0, dx = p[0] - o.x, dy = p[1] - o.y;
      return Math.abs(dx * Math.cos(a) + dy * Math.sin(a)) < Math.max(o.width / 2, tol) && Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)) < Math.max(0.1, 7 / this.scale);
    });
    if (op) return { type: "openings", id: op.id };
    const inside = (m) => {
      const a = (-(m.rot || 0) * Math.PI) / 180, dx = p[0] - m.x, dy = p[1] - m.y;
      return Math.abs(dx * Math.cos(a) - dy * Math.sin(a)) <= Math.max(m.w / 2, tol) && Math.abs(dx * Math.sin(a) + dy * Math.cos(a)) <= Math.max(m.d / 2, tol);
    };
    const items = [...f.furniture].reverse().sort((a, b) => isTop(b.type) - isTop(a.type));
    const item = items.find((m) => m.type !== "rug" && inside(m)) || items.find(inside);
    if (item) return { type: "furniture", id: item.id };
    const room = roomAt(f, p);
    return room ? { type: "rooms", id: room.id } : null;
  }
  get selected() { return this.sel && this.floor[this.sel.type].find((o) => o.id === this.sel.id); }

  // --- Einrasten an Wänden ---
  settle(o, align) {
    this.guides = this.snapOn && o && ["furniture", "devices"].includes(this.sel?.type) ? settle(o, this.floor, this.hass.states, { align }) : [];
  }
  // Alles, was auf dieser Etage in einer Wand steckt
  stuck() { return [...this.floor.furniture, ...this.floor.devices].filter((o) => inWall(o, this.floor, this.hass.states)); }
  freeAll() {
    this.snapshot();
    for (const o of this.stuck()) settle(o, this.floor, this.hass.states, { snap: false });
    this.refresh();
  }

  // --- Drehen ---
  get canRotate() { return !!this.selected && ["furniture", "devices"].includes(this.sel.type); }
  rotateBy(step) { this.setProp("rot", (this.selected.rot || 0) + step); }
  // Drehgriff vor der Vorderseite des ausgewählten Gegenstands (Bildschirmkoordinaten)
  rotHandle() {
    if (!this.canRotate || this.tool !== "select") return null;
    const o = this.selected, a = ((o.rot || 0) * Math.PI) / 180, [x, y] = this.screen([o.x, o.y]);
    const r = (o.w ? Math.max(o.w, o.d) / 2 : 0.15) * this.scale + 34;
    return { x: x - Math.sin(a) * r, y: y + Math.cos(a) * r, cx: x, cy: y };
  }
  overHandle([x, y]) { const h = this.rotHandle(); return !!h && Math.hypot(h.x - x, h.y - y) < 18; }

  // --- Öffnungsrichtung ---
  // Runde Knöpfe neben der ausgewählten Tür: ⇅ andere Raumseite, ⇄ anderer Anschlag
  openingButtons() {
    const o = this.selected;
    if (this.tool !== "select" || this.sel?.type !== "openings" || !o) return [];
    const st = styleOf(o, this.floor);
    if (!st || st.fixed) return [];
    const ang = this.nearestWall([o.x, o.y])?.angle || 0, [cx, cy] = this.screen([o.x, o.y]), half = (o.width * this.scale) / 2;
    const at = (lx, ly, key, label) => ({ key, label, x: cx + lx * Math.cos(ang) - ly * Math.sin(ang), y: cy + lx * Math.sin(ang) + ly * Math.cos(ang) });
    return [at(0, (o.flip ? 1 : -1) * 26, "flip", "⇅"), at((o.mirror ? -1 : 1) * (half + 24), 0, "mirror", "⇄")];
  }
  setDirection(flip, mirror) {
    this.snapshot();
    Object.assign(this.selected, { flip, mirror });
    this.refresh();
  }
  // Aussehen auf alle gleichartigen Türen/Fenster der Etage übertragen
  styleOpenings() {
    const src = this.selected, key = styleKey(src, this.floor);
    const same = this.floor.openings.filter((o) => o !== src && o.type === src.type && styleKey(o, this.floor) === key);
    if (!same.length) return alert("Es gibt keine weiteren dieser Art auf dieser Etage.");
    if (!confirm(`Farben auf ${same.length} weitere dieser Art übertragen?`)) return;
    this.snapshot();
    for (const o of same) Object.assign(o, { color: src.color || "", frame: src.frame || "" });
    this.refresh();
  }
  // Auswahl der Öffnungsrichtung als kleine Grundriss-Zeichnungen in Lage der Wand
  directionHtml(o) {
    const st = styleOf(o, this.floor);
    if (!st || st.fixed) return "";
    const ang = ((this.nearestWall([o.x, o.y])?.angle || 0) * 180) / Math.PI, sides = sidesOf(o, this.floor);
    const where = (flip) => sides[flip ? 1 : 0]?.name || "draußen";
    const draw = (flip, mirror) => {
      const sy = flip ? -1 : 1, leaf = (x, r, d) => `<path class="sweep" d="M${x} 0L${x} ${sy * r}A${r} ${r} 0 0 ${sy * d > 0 ? 0 : 1} ${x + d * r} 0Z"/><path class="leaf" d="M${x} 0V${sy * r}"/>`;
      const body = st.slide ? `<path class="leaf" d="M${mirror ? 0 : -18} ${sy * 5}h18"/><path class="arrow" d="M${mirror ? -2 : 2} ${sy * 13}h${mirror ? 16 : -16}m0 0l${mirror ? -5 : 5} -4m${mirror ? 5 : -5} 4l${mirror ? -5 : 5} 4"/>` : st.leaves === 2 ? leaf(-18, 18, 1) + leaf(18, 18, -1) : leaf(mirror ? 18 : -18, 36, mirror ? -1 : 1);
      return `<svg viewBox="-42 -42 84 84"><g transform="rotate(${ang.toFixed(1)})"><path class="wall" d="M-42 0H-18M18 0H42"/>${body}</g></svg>`;
    };
    const combos = st.leaves === 2 ? [[0, 0], [1, 0]] : [[0, 0], [0, 1], [1, 0], [1, 1]];
    const on = ([f, m]) => !!f === !!o.flip && (st.leaves === 2 || !!m === !!o.mirror);
    return `<div class="dirs"><span class="flabel">${st.slide ? "Schieberichtung" : "Öffnungsrichtung"} · ${st.slide ? "läuft auf Seite" : "öffnet nach"}: <b>${esc(where(o.flip))}</b></span><div>${combos.map((c) => `<button data-dir="${c[0]}${st.leaves === 2 ? (o.mirror ? 1 : 0) : c[1]}" class="${on(c) ? "active" : ""}" title="Nach: ${esc(where(c[0]))}" aria-label="Öffnet nach ${esc(where(c[0]))}, Anschlag ${c[1] ? "B" : "A"}">${draw(...c)}</button>`).join("")}</div></div>`;
  }

  down(e) {
    this.canvas.setPointerCapture(e.pointerId);
    const s = this.local(e);
    this.pointers.set(e.pointerId, s);
    if (this.pointers.size === 2) { this.drag = null; if (this.draft?.type === "rect") this.draft = null; return; }
    const p = this.world(s);
    if (this.tool === "rect") { const a = this.snap(p); this.draft = { type: "rect", a, b: a }; }
    else if (this.tool === "select") {
      // Eckpunkt des ausgewählten Raums ziehen
      const turn = this.openingButtons().find((b) => Math.hypot(b.x - s[0], b.y - s[1]) < 17);
      if (turn) { const o = this.selected; this.setDirection(turn.key === "flip" ? !o.flip : !!o.flip, turn.key === "mirror" ? !o.mirror : !!o.mirror); return; }
      if (this.overHandle(s)) { const { x, y } = this.selected; this.drag = { kind: "rotate", x, y, moved: false }; return; }
      const o = this.selected;
      const vi = this.sel?.type === "rooms" ? o.points.findIndex((v) => Math.hypot(v[0] - p[0], v[1] - p[1]) < 12 / this.scale) : -1;
      if (vi >= 0) this.drag = { kind: "vertex", vi, start: p, moved: false };
      else {
        this.sel = this.hit(p);
        if (this.sel) {
          const obj = JSON.parse(JSON.stringify(this.selected));
          // Beim Raum ziehen die darin liegenden Geräte und Öffnungen mit
          const inside = this.sel.type === "rooms" ? {
            devices: this.floor.devices.filter((d) => roomAt(this.floor, [d.x, d.y])?.id === obj.id).map((d) => ({ d, x: d.x, y: d.y })),
            furniture: this.floor.furniture.filter((d) => roomAt(this.floor, [d.x, d.y])?.id === obj.id).map((d) => ({ d, x: d.x, y: d.y })),
            openings: this.floor.openings.filter((o2) => hasWalls(obj) && obj.points.some((v, i) => projectOnSegment([o2.x, o2.y], v, obj.points[(i + 1) % obj.points.length]).dist < 0.15)).map((d) => ({ d, x: d.x, y: d.y })),
          } : null;
          this.drag = { kind: "object", start: p, orig: obj, inside, moved: false };
        } else this.drag = { kind: "pan", start: s, off: [...this.off] };
        this.refresh();
      }
    } else this.tap = { s };
  }

  move(e) {
    if (!this.pointers.has(e.pointerId)) {
      this.canvas.style.cursor = this.tool === "select" && this.overHandle(this.local(e)) ? "grab" : this.openingButtons().some((b) => Math.hypot(b.x - this.local(e)[0], b.y - this.local(e)[1]) < 17) ? "pointer" : "";
      if (this.draft?.type === "poly") { this.draft.cursor = this.snap(this.world(this.local(e))); this.draw(); } return; }
    const s = this.local(e);
    if (this.pointers.size === 2) {
      const before = [...this.pointers.values()];
      this.pointers.set(e.pointerId, s);
      const after = [...this.pointers.values()];
      const d = (a) => Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]) || 1;
      this.zoom(d(after) / d(before), [(after[0][0] + after[1][0]) / 2, (after[0][1] + after[1][1]) / 2]);
      this.tap = null;
      return;
    }
    this.pointers.set(e.pointerId, s);
    const p = this.world(s);
    if (this.draft?.type === "rect") this.draft.b = this.snap(p);
    const g = this.drag;
    if (g?.kind === "pan") this.off = [g.off[0] + s[0] - g.start[0], g.off[1] + s[1] - g.start[1]];
    else if (g?.kind === "rotate") {
      const o = this.selected, [cx, cy] = this.screen([o.x, o.y]), step = e.shiftKey ? 1 : 15;
      const deg = (Math.atan2(-(s[0] - cx), s[1] - cy) * 180) / Math.PI, rot = ((Math.round(deg / step) * step) % 360 + 360) % 360;
      if (rot === (o.rot || 0)) return;
      if (!g.moved) { this.snapshot(); g.moved = true; }
      // Vom Startpunkt aus neu einpassen, damit der Gegenstand beim Drehen nicht wandert
      Object.assign(o, { rot, x: g.x, y: g.y });
      this.settle(o, "none");
    } else if (g) {
      const dx = Math.round((p[0] - g.start[0]) * 10) / 10, dy = Math.round((p[1] - g.start[1]) * 10) / 10;
      if (!g.moved && !dx && !dy) return;
      if (!g.moved) { this.snapshot(); g.moved = true; }
      const o = this.selected;
      if (g.kind === "vertex") o.points[g.vi] = this.snap(p);
      else if (this.sel.type === "rooms") {
        o.points = g.orig.points.map(([x, y]) => [+(x + dx).toFixed(2), +(y + dy).toFixed(2)]);
        for (const list of Object.values(g.inside)) for (const it of list) { it.d.x = it.x + dx; it.d.y = it.y + dy; }
      } else if (this.sel.type === "openings") {
        const w = this.nearestWall(p);
        if (w) Object.assign(o, { x: w.x, y: w.y });
      } else { o.x = +(g.orig.x + dx).toFixed(2); o.y = +(g.orig.y + dy).toFixed(2); if (!e.altKey) this.settle(o); else this.guides = []; }
    }
    this.draw();
  }

  up(e) {
    if (!this.pointers.delete(e.pointerId)) return;
    const s = this.local(e);
    if (this.draft?.type === "rect") {
      const { a, b } = this.draft;
      this.draft = null;
      if (Math.abs(a[0] - b[0]) >= 0.5 && Math.abs(a[1] - b[1]) >= 0.5) this.addRoom([[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]]);
    } else if (this.tap && Math.hypot(s[0] - this.tap.s[0], s[1] - this.tap.s[1]) < 8) this.place(this.world(s));
    const moved = this.drag?.moved;
    this.guides = [];
    this.tap = this.drag = null;
    if (moved) this.refresh(); else this.draw();
  }

  addRoom(points) {
    this.snapshot();
    const room = { id: uid(), name: `Raum ${this.floor.rooms.length + 1}`, points };
    this.floor.rooms.push(room);
    this.tool = "select";
    this.sel = { type: "rooms", id: room.id };
    this.refresh();
  }

  nearestWall(p) {
    let best = null;
    for (const w of wallsOf({ rooms: this.floor.rooms.filter(hasWalls) })) { const pr = projectOnSegment(p, w.a, w.b); if (pr.dist < Math.max(0.3, 20 / this.scale) && (!best || pr.dist < best.dist)) best = pr; }
    return best;
  }

  place(p) {
    if (this.tool === "poly") {
      const q = this.snap(p);
      if (!this.draft) this.draft = { type: "poly", points: [q] };
      else {
        const [fx, fy] = this.draft.points[0];
        if (this.draft.points.length > 2 && Math.hypot(q[0] - fx, q[1] - fy) < Math.max(0.15, 12 / this.scale)) { const pts = this.draft.points; this.draft = null; this.addRoom(pts); }
        else this.draft.points.push(q);
      }
      this.draw();
    } else if (["window", "door", "garage"].includes(this.tool)) {
      const w = this.nearestWall(p);
      if (!w) return;
      this.snapshot();
      const o = { id: uid(), type: this.tool, x: w.x, y: w.y, width: { door: 0.9, window: 1.2, garage: 2.5 }[this.tool], entity: "", cover: "" };
      if (o.type !== "garage") o.flip = inward(o, this.floor);
      this.floor.openings.push(o);
      this.sel = { type: "openings", id: o.id };
      this.tool = "select";
      this.refresh();
    } else if (this.tool === "furniture" && this.furnPick) {
      this.snapshot();
      const [, w, d] = FURNITURE[this.furnPick];
      const item = { id: uid(), type: this.furnPick, x: +p[0].toFixed(2), y: +p[1].toFixed(2), w, d, rot: 0, entity: "" };
      this.floor.furniture.push(item);
      this.sel = { type: "furniture", id: item.id };
      this.settle(item, "new");
      this.guides = [];
      this.furnPick = null;
      this.tool = "select";
      this.refresh();
    } else if (this.tool === "device" && this.pick) {
      this.snapshot();
      const item = { id: uid(), entity: this.pick, x: +p[0].toFixed(2), y: +p[1].toFixed(2), h: defaultHeight(this.pick) };
      this.floor.devices.push(item);
      this.sel = { type: "devices", id: item.id };
      this.settle(item, "new");
      this.guides = [];
      this.tool = "select";
      this.pick = null;
      this.refresh();
    }
  }

  remove() {
    if (!this.sel) return;
    this.snapshot();
    this.floor[this.sel.type] = this.floor[this.sel.type].filter((o) => o.id !== this.sel.id);
    this.sel = null;
    this.refresh();
  }

  // --- Entitäten eines Raums ein-/ausblenden ---
  roomEntities(room) { return roomItems(this.floor, room, this.hass); }
  setEntity(room, item, on) { setRoomItem(room, item.id, on, item.standard); }
  toggleEntity(id) {
    const room = this.selected, item = this.roomEntities(room).find((i) => i.id === id);
    if (!item) return;
    this.snapshot();
    this.setEntity(room, item, !item.on);
    this.renderEntities();
  }
  // Gilt für die gerade gefilterten Einträge
  toggleAll(on) {
    const room = this.selected;
    this.snapshot();
    for (const item of this.filteredEntities(room)) this.setEntity(room, item, on);
    this.renderEntities();
  }
  filteredEntities(room) {
    const q = (this.entFilter || "").toLowerCase();
    return this.roomEntities(room).filter((i) => `${this.name(i.id)} ${i.id}`.toLowerCase().includes(q));
  }
  renderEntities() {
    const box = this.el.querySelector(".entlist"), room = this.selected;
    if (!box) return;
    const all = this.roomEntities(room), list = this.filteredEntities(room), top = box.scrollTop;
    this.el.querySelector(".entcount").textContent = `${all.filter((i) => i.on).length} von ${all.length} sichtbar`;
    const groups = [["Licht", ["light"]], ["Schalter und Geräte", ["switch", "input_boolean", "fan", "humidifier", "vacuum", "lawn_mower", "siren", "valve", "button"]], ["Türschloss", ["lock"]], ["Klima", ["climate", "water_heater"]], ["Medien", ["media_player", "remote"]], ["Rollläden", ["cover"]], ["Sensoren", ["sensor", "binary_sensor", "camera"]]];
    const known = groups.flatMap((g) => g[1]);
    groups.push(["Weitere", [...new Set(list.map((i) => domainOf(i.id)))].filter((d) => !known.includes(d))]);
    box.innerHTML = groups.map(([title, domains]) => {
      const own = list.filter((i) => domains.includes(domainOf(i.id))).sort((a, b) => this.name(a.id).localeCompare(this.name(b.id)));
      return own.length ? `<h5>${title}</h5>${own.map((i) => { const s = this.hass.states[i.id], name = esc(this.name(i.id)); return `<div class="srow ${i.on ? "" : "dim"}" title="${esc(i.id)}"><ha-icon icon="${esc(iconFor(i.id, s))}"></ha-icon><span>${name}<small>${esc(s.state)} ${esc(s.attributes.unit_of_measurement || "")}${i.above && !i.on ? " · steht schon oben" : ""}</small></span><button class="sw ${i.on ? "on" : ""}" role="switch" aria-checked="${i.on}" aria-label="${name}" data-ent="${esc(i.id)}"><i></i></button></div>`; }).join("")}` : "";
    }).join("") || "<p>Nichts gefunden.</p>";
    box.scrollTop = top;
  }

  measureSelect(room, kind) {
    const unit = kind === "temp" ? "°" : " %", value = room[kind] || "";
    const show = (id) => { const v = measure(id, this.hass, kind); return v == null ? "kein Wert" : `${v.toLocaleString("de-DE", { maximumFractionDigits: 1 })}${unit}`; };
    const auto = measureSource(this.floor, room, this.hass, kind, true);
    const ids = Object.keys(this.hass.states).filter((id) => canMeasure(id, this.hass, kind));
    if (value && value !== "none" && !ids.includes(value)) ids.unshift(value);
    // Sensoren aus dem Bereich des Raums zuerst
    const area = new Set(areaEntities(room, this.hass));
    ids.sort((a, b) => area.has(b) - area.has(a) || this.name(a).localeCompare(this.name(b)));
    const opt = (v, label) => `<option value="${esc(v)}" ${v === value ? "selected" : ""}>${esc(label)}</option>`;
    return `<select data-k="${kind}">${opt("", `Automatisch (${auto ? `${this.name(auto)}, ${show(auto)}` : "nichts gefunden"})`)}${opt("none", "Nicht anzeigen")}${ids.map((id) => opt(id, `${this.name(id)} – ${show(id)}`)).join("")}</select>`;
  }

  // Alle Geräte eines HA-Bereichs in den Raum setzen
  autoPlace() {
    const room = this.selected;
    if (!room?.area) return alert("Bitte zuerst einen Home-Assistant-Bereich für den Raum wählen.");
    const { entities = {}, devices = {}, states } = this.hass;
    const placed = new Set(this.plan.floors.flatMap((f) => f.devices.map((d) => d.entity)));
    const found = Object.values(entities).filter((e) => (e.area_id || devices[e.device_id]?.area_id) === room.area && !e.hidden && !e.entity_category && states[e.entity_id] && !placed.has(e.entity_id) && room.ents?.[e.entity_id] !== false && ["light", "climate", "media_player", "fan", "switch", "lock", "vacuum"].includes(domainOf(e.entity_id)));
    if (!found.length) return alert("Keine neuen Geräte in diesem Bereich gefunden.");
    this.snapshot();
    const [cx, cy] = centroid(room.points), n = found.length;
    found.forEach((e, i) => {
      const a = (i / n) * Math.PI * 2, r = n > 1 ? 0.8 : 0;
      let x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
      if (!pointInPoly([x, y], room.points)) { x = cx; y = cy; }
      this.floor.devices.push({ id: uid(), entity: e.entity_id, x: +x.toFixed(2), y: +y.toFixed(2), h: defaultHeight(e.entity_id) });
    });
    this.refresh();
  }

  // --- Oberfläche ---
  name(id) { return this.hass.states[id]?.attributes.friendly_name || id; }

  // Kontaktsensoren: Tür- und Fensterkontakte zuerst, zu Fenstern die Fensterkontakte
  contactOptions(filter, o) {
    const wanted = o.type === "window" ? ["window", "opening", "door"] : o.type === "garage" ? ["garage_door", "garage", "opening", "door"] : ["door", "opening", "window", "garage_door"];
    const rank = (id) => { const i = wanted.indexOf(this.hass.states[id]?.attributes.device_class); return i < 0 ? 99 : i; };
    const ids = Object.keys(this.hass.states).filter(filter).sort((a, b) => rank(a) - rank(b) || this.name(a).localeCompare(this.name(b)));
    const opt = (id) => `<option value="${esc(id)}" ${id === o.entity ? "selected" : ""}>${esc(this.name(id))} (${esc(id)})</option>`;
    const first = ids.filter((id) => rank(id) < 99), rest = ids.filter((id) => rank(id) === 99);
    return `<option value="">– keiner –</option>${o.entity && !ids.includes(o.entity) ? opt(o.entity) : ""}${first.length ? `<optgroup label="Tür- und Fensterkontakte">${first.map(opt).join("")}</optgroup>` : ""}${rest.length ? `<optgroup label="Andere Sensoren">${rest.map(opt).join("")}</optgroup>` : ""}`;
  }

  // Auswahl mit passenden Entitäten zuerst
  grouped(fits, other, value) {
    const list = (domains) => Object.keys(this.hass.states).filter((id) => domains.includes(domainOf(id))).sort((a, b) => domains.indexOf(domainOf(a)) - domains.indexOf(domainOf(b)) || this.name(a).localeCompare(this.name(b)));
    const opt = (id) => `<option value="${esc(id)}" ${id === value ? "selected" : ""}>${esc(this.name(id))} (${esc(id)})</option>`;
    const a = list(fits), b = list(other);
    return `<option value="">– keiner –</option>${value && !a.includes(value) && !b.includes(value) ? opt(value) : ""}${a.length ? `<optgroup label="Passend">${a.map(opt).join("")}</optgroup>` : ""}${b.length ? `<optgroup label="Andere">${b.map(opt).join("")}</optgroup>` : ""}`;
  }

  options(filter, value) {
    const ids = Object.keys(this.hass.states).filter(filter).sort((a, b) => this.name(a).localeCompare(this.name(b)));
    if (value && !ids.includes(value)) ids.unshift(value);
    return `<option value="">– keiner –</option>` + ids.map((id) => `<option value="${esc(id)}" ${id === value ? "selected" : ""}>${esc(this.name(id))} (${esc(id)})</option>`).join("");
  }

  refresh() {
    this.el.querySelector(".floors").innerHTML = this.plan.floors.map((f, i) => `<button data-floor="${i}" class="${i === this.fi ? "active" : ""}">${esc(f.name)}</button>`).join("");
    this.el.querySelectorAll("[data-tool]").forEach((b) => b.classList.toggle("active", b.dataset.tool === this.tool));
    this.el.querySelector(".hint").textContent = HINTS[this.tool];
    this.el.querySelector('[data-a="snap"]').classList.toggle("active", this.snapOn);
    this.el.querySelector(".rot3d").hidden = !this.canRotate;
    this.renderProps();
    this.draw();
    // Fokus im Editor halten, damit die Entf-Taste funktioniert
    if (!this.el.getRootNode().activeElement) this.el.focus({ preventScroll: true });
  }

  renderProps() {
    const box = this.el.querySelector(".props"), o = this.selected;
    const field = (label, html) => `<label><span>${label}</span>${html}</label>`;
    const num = (k, v, step = 0.1) => `<input type="number" step="${step}" data-k="${k}" value="${+(+v).toFixed(2)}">`;
    if (this.tool === "device") {
      box.innerHTML = `<input type="search" class="search" placeholder="Gerät suchen…" value="${esc(this.filter)}"><div class="list"></div>`;
      box.querySelector(".search").addEventListener("input", (e) => { this.filter = e.target.value; this.renderList(); });
      return this.renderList();
    }
    if (this.tool === "furniture") {
      box.innerHTML = `<input type="search" class="search" placeholder="Suchen, z. B. Konsole…" value="${esc(this.furnFilter || "")}"><div class="furnlist"></div>`;
      const fill = () => {
        const q = (this.furnFilter || "").toLowerCase();
        box.querySelector(".furnlist").innerHTML = Object.entries(CATEGORIES).map(([cat, types]) => {
          const hits = types.filter((k) => `${FURNITURE[k][0]} ${cat}`.toLowerCase().includes(q));
          return hits.length ? `<div class="list grid"><h4>${cat}</h4>${hits.map((k) => `<button data-furn="${k}" class="${k === this.furnPick ? "active" : ""}"><img data-thumb="${k}" alt="">${FURNITURE[k][0]}</button>`).join("")}</div>` : "";
        }).join("") || "<p>Nichts gefunden.</p>";
        this.loadThumbs();
      };
      box.querySelector(".search").addEventListener("input", (ev) => { this.furnFilter = ev.target.value; fill(); });
      fill();
      return;
    }
    if (!o) {
      const stuck = this.stuck().length;
      box.innerHTML = (stuck ? `<div class="stuck"><b>${stuck} ${stuck === 1 ? "Gegenstand steckt" : "Gegenstände stecken"} in einer Wand</b><button data-a="freeall" class="primary">Alle herausrücken</button></div>` : "") + field("Name der Etage", `<input data-k="floorname" value="${esc(this.floor.name)}">`)
        + (this.plan.floors.length > 1 ? `<p class="hint">Reihenfolge oben = von unten nach oben.</p><div class="row"><button data-a="floordown">Etage tiefer</button><button data-a="floorup">Etage höher</button></div>` : "")
        + (this.fi > 0 && !this.floor.rooms.length ? `<button data-a="copyfloor">Wände der Etage darunter übernehmen</button>` : "")
        + colors("Außenwände", "facade", this.floor.facade, WALL_COLORS, "#dcd3c4")
        + (this.floor.bg ? field("Breite der Vorlage (m)", num("bgw", this.floor.bg.w)) + `<button data-a="delbg">Vorlage entfernen</button>` : "")
        + (this.plan.floors.length > 1 ? `<button data-a="delfloor" class="danger">Etage löschen</button>` : "");
    } else if (this.sel.type === "rooms") {
      const xs = o.points.map((p) => p[0]), ys = o.points.map((p) => p[1]);
      const isRect = o.points.length === 4 && new Set(xs).size === 2 && new Set(ys).size === 2;
      const areas = Object.values(this.hass.areas || {});
      box.innerHTML = field("Name", `<input data-k="name" value="${esc(o.name)}">`)
        + field("Art", `<select data-k="kind">${Object.entries(KINDS).map(([k, n]) => `<option value="${k}" ${k === kindOf(o) ? "selected" : ""}>${n}</option>`).join("")}</select>`)
        + field("Boden", `<select data-k="floor"><option value="auto">Automatisch</option>${(hasWalls(o) && kindOf(o) === "room" ? ["Innen", "Außen"] : ["Außen", "Innen"]).map((g) => [g, FLOOR_GROUPS[g]]).map(([g, list]) => `<optgroup label="${g}">${Object.entries(list).map(([k, n]) => `<option value="${k}" ${k === (o.floor || "auto") ? "selected" : ""}>${n}</option>`).join("")}</optgroup>`).join("")}</select>`)
        + colors("Bodenfarbe", "floorColor", o.floorColor, FLOOR_COLORS, "#c08a55")
        + (hasWalls(o) ? colors("Wandfarbe", "wall", o.wall, WALL_COLORS, "#f3eee4") : "")
        + `<button data-a="styleall">Boden und Wände für alle Zimmer</button>`
        + (isRect ? field("Breite (m)", num("w", Math.max(...xs) - Math.min(...xs))) + field("Tiefe (m)", num("d", Math.max(...ys) - Math.min(...ys))) : "<p>Ecken direkt im Plan ziehen.</p>")
        + field("Temperatursensor", this.measureSelect(o, "temp")) + field("Luftfeuchtigkeitssensor", this.measureSelect(o, "hum"))
        + (areas.length ? field("HA-Bereich", `<select data-k="area"><option value="">– keiner –</option>${areas.map((a) => `<option value="${esc(a.area_id)}" ${a.area_id === o.area ? "selected" : ""}>${esc(a.name)}</option>`).join("")}</select>`) + `<button data-a="auto">Geräte des Bereichs einfügen</button>` : "")
        + (this.roomEntities(o).length ? `<div class="ents"><h4>Entitäten auf der Raumseite</h4><small class="entcount"></small><input type="search" class="entsearch" placeholder="Suchen…" value="${esc(this.entFilter || "")}"><div class="row"><button data-entall="on">Alle an</button><button data-entall="off">Alle aus</button></div><div class="entlist"></div></div>` : "")
        + `<button data-a="delete" class="danger">Raum löschen</button>`;
    } else if (this.sel.type === "furniture") {
      const [title, , , , linkable] = FURNITURE[o.type];
const fits = linksOf(o.type) || ["light", "switch"];
      const other = ["light", "switch", "input_boolean", "media_player", "fan", "climate", "cover", "sensor", "binary_sensor", "vacuum", "lawn_mower", "humidifier", "camera", "water_heater", "remote", "valve", "button", "device_tracker"].filter((d) => !fits.includes(d));
      const auto = elevation({ ...o, z: undefined }, this.floor);
      box.innerHTML = `<h4>${title}</h4>`
        + this.previewHtml()
        + this.lookField(o, o.type)
        + (linkable ? field(o.type === "xmastree" ? "Lichterkette (Steckdose oder Licht)" : "Verknüpftes Gerät", `<select data-k="entity">${this.grouped(fits, other, o.entity)}</select>`) : "")
        + `<div class="row"><button data-a="rotl">↺ 45°</button><button data-a="rotr">↻ 45°</button></div>`
        + field("Drehung (Grad)", num("rot", o.rot || 0, 5))
        + field("Breite (m)", num("w", o.w)) + field("Tiefe (m)", num("d", o.d))
        + field("Höhe über dem Boden (m)", `<input type="number" step="0.05" min="0" data-k="z" value="${o.z ?? ""}" placeholder="automatisch: ${auto}">`)
        + `<button data-a="copy">Duplizieren</button><button data-a="delete" class="danger">Löschen</button>`;
    } else if (this.sel.type === "openings") {
      const sensors = (id) => ["binary_sensor", "sensor", "input_boolean", "cover"].includes(domainOf(id));
      const key = styleKey(o, this.floor), st = styleOf(o, this.floor);
      box.innerHTML = `<h4>${st?.name || "Garagentor"}</h4>`
        + (st ? this.previewHtml() + this.directionHtml(o)
          + `<span class="flabel">${o.type === "door" ? "Türart" : "Fensterart"}</span><div class="list grid styles">${Object.entries(STYLES[o.type]).map(([k, x]) => `<button data-style="${k}" class="${k === key ? "active" : ""}"><img data-thumb="${o.type}/${k}" alt="">${x.name}</button>`).join("")}</div>` : "")
        + (st?.glazed || st?.fixed ? "" : colors(o.type === "garage" ? "Torfarbe" : "Türfarbe", "color", o.color, DOOR_COLORS, st?.color || "#9ca3af"))
        + colors(st?.glazed ? "Rahmenfarbe" : "Zargenfarbe", "frame", o.frame, DOOR_COLORS, st?.frame || "#cbbba5")
        + (st ? `<button data-a="openall">Farben für alle dieser Art</button>` : "")
        + (key === "passage" ? "" : field("Kontaktsensor", `<select data-k="entity">${this.contactOptions(sensors, o)}</select>`))
        + field(o.type === "garage" ? "Torantrieb" : "Rollladen", `<select data-k="cover">${this.options((id) => domainOf(id) === "cover", o.cover)}</select>`)
        + (o.type === "door" && key !== "passage" ? field("Smartlock / Türschloss", `<select data-k="lock">${this.options((id) => isDoorLock(id, this.hass, this.plan), o.lock)}</select>`) : "")
        + field("Breite (m)", num("width", o.width))
        + `<button data-a="delete" class="danger">Löschen</button>`;
    } else {
      box.innerHTML = `<h4>${esc(this.name(o.entity))}</h4>`
        + (autoLook(o.entity, this.hass.states[o.entity]) ? this.previewHtml() : "")
        + this.lookField(o, "")
        + field("Entität", `<select data-k="entity">${this.options((id) => DOMAINS.includes(domainOf(id)), o.entity)}</select>`)
        + `<div class="row"><button data-a="rotl">↺ 45°</button><button data-a="rotr">↻ 45°</button></div>`
        + field("Drehung (Grad)", num("rot", o.rot || 0, 5))
        + field("Höhe (m)", num("h", o.h))
        + (["switch", "input_boolean"].includes(domainOf(o.entity)) ? `<label class="check"><input type="checkbox" data-k="lamp" ${o.lamp ? "checked" : ""}> Ist eine Lampe (beleuchtet den Raum)</label>` : "")
        + `<button data-a="delete" class="danger">Gerät entfernen</button>`;
    }
    const search = box.querySelector(".entsearch");
    if (search) { search.addEventListener("input", () => { this.entFilter = search.value; this.renderEntities(); }); this.renderEntities(); }
    this.drawPreview();
    box.querySelectorAll('select[data-k="entity"],select[data-k="cover"],select[data-k="lock"],select[data-k="look"],select[data-k="temp"],select[data-k="hum"],select[data-k="area"]').forEach(searchable);
    if (box.querySelector("img[data-thumb]")) this.loadThumbs();
    box.querySelectorAll("[data-k]").forEach((i) => i.addEventListener("change", () => this.setProp(i.dataset.k, i.type === "checkbox" ? i.checked : i.value)));
  }

  setProp(k, v) {
    const o = this.selected, n = parseFloat(String(v).replace(",", "."));
    this.snapshot();
    if (k === "look") { this.history.pop(); return this.setLook(v); }
    if (k === "z") { if (n >= 0) o.z = n; else delete o.z; }
    else if (k === "style") {
      const before = styleOf(o, this.floor);
      o.style = v;
      if (Math.abs(o.width - before.width) < 0.01 || Math.abs(o.width - 0.9) < 0.01) o.width = STYLES[o.type][v].width;
    }
    else if (k === "facade") this.floor.facade = v;
    else if (k === "floorname") this.floor.name = v || "Etage";
    else if (k === "bgw") { if (n > 0) { this.floor.bg.h *= n / this.floor.bg.w; this.floor.bg.w = n; } }
    else if (k === "rot") { if (!Number.isNaN(n)) o.rot = ((n % 360) + 360) % 360; }
    else if ((k === "w" || k === "d") && this.sel.type === "furniture") { if (n > 0.1) o[k] = n; }
    else if (k === "w" || k === "d") {
      const axis = k === "w" ? 0 : 1, min = Math.min(...o.points.map((p) => p[axis]));
      if (n >= 0.5) o.points = o.points.map((p) => { const q = [...p]; if (q[axis] > min) q[axis] = +(min + n).toFixed(2); return q; });
    } else if (k === "width" || k === "h") { if (n > 0) o[k] = n; }
    else o[k] = v;
    if (["rot", "w", "d"].includes(k)) { this.settle(o, "none"); this.guides = []; }
    this.refresh();
  }

  renderList() {
    const list = this.el.querySelector(".list");
    if (!list) return;
    const q = this.filter.toLowerCase();
    const placed = new Set(this.plan.floors.flatMap((f) => f.devices.map((d) => d.entity)));
    const ids = Object.keys(this.hass.states).filter((id) => DOMAINS.includes(domainOf(id)) && !placed.has(id) && (this.name(id) + " " + id).toLowerCase().includes(q));
    ids.sort((a, b) => DOMAINS.indexOf(domainOf(a)) - DOMAINS.indexOf(domainOf(b)) || this.name(a).localeCompare(this.name(b)));
    list.innerHTML = ids.slice(0, 150).map((id) => `<button data-pick="${esc(id)}" class="${id === this.pick ? "active" : ""}"><b>${esc(this.name(id))}</b><small>${esc(id)}</small></button>`).join("") + (ids.length > 150 ? `<p>${ids.length - 150} weitere – bitte suchen.</p>` : "");
  }

  // Tür/Fenster als Grundriss-Symbol mit Öffnungsbogen
  drawOpeningPlan(g, o) {
    const on = this.sel?.id === o.id, st = styleOf(o, this.floor), W = o.width * this.scale, sy = o.flip ? -1 : 1;
    const tone = on ? "#03a9f4" : o.type === "window" ? "#3b8fd0" : o.type === "garage" ? "#6b7280" : "#8a5f3f";
    g.save();
    g.translate(...this.screen([o.x, o.y]));
    g.rotate(this.nearestWall([o.x, o.y])?.angle || 0);
    g.fillStyle = st?.fixed && o.type === "door" ? "#f6f4f0" : on ? "#03a9f4" : o.type === "window" ? "#7cc4ff" : o.color || st?.color || (st ? "#a9d4ee" : "#6b7280");
    g.fillRect(-W / 2, -5, W, 10);
    g.strokeStyle = tone;
    g.lineWidth = 1;
    g.strokeRect(-W / 2, -5, W, 10);
    g.lineWidth = on ? 3 : 2;
    const swing = (x, r, dir) => {
      const closed = dir > 0 ? 0 : Math.PI, open = (sy * Math.PI) / 2, back = sy * dir < 0;
      g.beginPath(); g.moveTo(x, 0); g.arc(x, 0, r, closed, open, back); g.closePath();
      g.globalAlpha = on ? 0.22 : 0.1; g.fillStyle = tone; g.fill(); g.globalAlpha = 1;
      g.save(); g.lineWidth = 1; g.setLineDash([4, 3]); g.beginPath(); g.arc(x, 0, r, closed, open, back); g.stroke(); g.restore();
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, sy * r); g.stroke();
      g.beginPath(); g.arc(x, 0, 3.5, 0, 7); g.fillStyle = tone; g.fill();
    };
    if (st && !st.fixed) {
      const dir = o.mirror ? -1 : 1;
      if (st.slide) {
        const y = sy * 11, lw = W * (st.part || 1), x0 = o.mirror ? W / 2 - lw : -W / 2, tip = x0 + lw / 2 - dir * lw * 0.35;
        g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + lw, y); g.stroke();
        g.beginPath(); g.moveTo(x0 + lw / 2 + dir * lw * 0.3, y + sy * 9); g.lineTo(tip, y + sy * 9); g.lineTo(tip + dir * 6, y + sy * 5); g.moveTo(tip, y + sy * 9); g.lineTo(tip + dir * 6, y + sy * 13); g.lineWidth = 1.5; g.stroke();
      } else if (st.leaves === 2) { swing(-W / 2, W / 2, 1); swing(W / 2, W / 2, -1); }
      else swing(o.mirror ? W / 2 : -W / 2, W * (st.part || 1), dir);
    }
    g.restore();
  }

  draw() {
    this.sync3d();
    const c = this.canvas, wrap = c.parentElement, dpr = window.devicePixelRatio || 1;
    const W = wrap.clientWidth, H = wrap.clientHeight;
    if (c.width !== Math.round(W * dpr) || c.height !== Math.round(H * dpr)) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); }
    const g = c.getContext("2d"), f = this.floor;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    const css = getComputedStyle(this.el);
    const text = css.getPropertyValue("--primary-text-color").trim() || "#1f2933";
    if (f.bg) {
      if (this.bgSrc !== f.bg.src) { this.bgSrc = f.bg.src; this.bgImg = new Image(); this.bgImg.onload = () => this.draw(); this.bgImg.src = f.bg.src; }
      if (this.bgImg.complete) { g.globalAlpha = 0.5; g.drawImage(this.bgImg, ...this.screen([0, 0]), f.bg.w * this.scale, f.bg.h * this.scale); g.globalAlpha = 1; }
    }
    // Raster 0,5 m
    g.strokeStyle = "rgba(128,128,128,.18)";
    g.lineWidth = 1;
    const step = this.scale / 2;
    for (let x = ((this.off[0] % step) + step) % step; x < W; x += step) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = ((this.off[1] % step) + step) % step; y < H; y += step) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    const path = (pts, close) => { g.beginPath(); pts.forEach((p, i) => g[i ? "lineTo" : "moveTo"](...this.screen(p))); if (close) g.closePath(); };
    g.textAlign = "center";
    g.textBaseline = "middle";
    if (this.fi > 0) {
      g.strokeStyle = "rgba(128,128,128,.55)";
      g.setLineDash([5, 5]);
      for (const r of this.plan.floors[this.fi - 1].rooms) { path(r.points, true); g.stroke(); }
      g.setLineDash([]);
    }
    for (const r of [...f.rooms].sort((a, b) => hasWalls(a) - hasWalls(b) || areaOf(b.points) - areaOf(a.points))) {
      const on = this.sel?.id === r.id;
      path(r.points, true);
      g.fillStyle = on ? "rgba(3,169,244,.25)" : { garden: "rgba(76,160,60,.28)", driveway: "rgba(120,113,105,.35)", terrace: "rgba(184,138,94,.35)", carport: "rgba(100,116,139,.3)", garage: "rgba(100,116,139,.22)" }[kindOf(r)] || "rgba(128,140,160,.15)";
      g.fill();
      // Bodenbelag wie in der 3D-Ansicht
      const type = floorType(r), pattern = g.createPattern(floorCanvas(type, r.floorColor), "repeat"), k = (TILE_M[type] * this.scale) / 512;
      pattern.setTransform(new DOMMatrix([k, 0, 0, k, this.off[0], this.off[1]]));
      g.globalAlpha = 0.45;
      g.fillStyle = pattern;
      g.fill();
      g.globalAlpha = 1;
      g.strokeStyle = on ? "#03a9f4" : text;
      g.lineWidth = hasWalls(r) ? Math.max(3, 0.14 * this.scale) : 1.5;
      g.stroke();
      g.fillStyle = text;
      g.font = "600 13px sans-serif";
      const [lx, ly] = this.screen(centroid(r.points));
      g.fillText(r.name, lx, ly - 24);
      if (on) for (const v of r.points) { g.beginPath(); g.arc(...this.screen(v), 6, 0, 7); g.fillStyle = "#03a9f4"; g.fill(); }
    }
    for (const m of [...f.furniture].sort((a, b) => (b.type === "rug") - (a.type === "rug") || isTop(a.type) - isTop(b.type))) {
      const on = this.sel?.id === m.id, W2 = m.w * this.scale, D2 = m.d * this.scale;
      g.save();
      g.translate(...this.screen([m.x, m.y]));
      g.rotate(((m.rot || 0) * Math.PI) / 180);
      g.fillStyle = on ? "rgba(3,169,244,.45)" : m.type === "xmastree" ? "rgba(34,120,60,.65)" : "rgba(176,132,88,.35)";
      g.strokeStyle = on ? "#03a9f4" : "#8a6a48";
      g.lineWidth = 1.5;
      g.beginPath();
      if (m.type === "xmastree" || m.type === "plant") g.ellipse(0, 0, W2 / 2, D2 / 2, 0, 0, 7);
      else g.rect(-W2 / 2, -D2 / 2, W2, D2);
      g.fill();
      g.stroke();
      g.fillStyle = "#8a6a48";
      g.fillRect(-W2 / 4, -D2 / 2, W2 / 2, 3); // Rückseite
      g.restore();
      g.fillStyle = text;
      g.font = "10px sans-serif";
      // Beschriftung nur, wenn sie ins Möbel passt oder es ausgewählt ist
      const label = FURNITURE[m.type]?.[0] || m.type, turned = Math.abs(Math.sin(((m.rot || 0) * Math.PI) / 180)) > 0.7;
      if (on || g.measureText(label).width < (turned ? D2 : W2) + 14) g.fillText(label, ...this.screen([m.x, m.y]));
    }
    for (const o of f.openings) this.drawOpeningPlan(g, o);
    for (const d of f.devices) {
      const p = this.screen([d.x, d.y]);
      g.beginPath();
      g.arc(...p, 11, 0, 7);
      const da = ((d.rot || 0) * Math.PI) / 180, tone = this.sel?.id === d.id ? "#03a9f4" : "#64748b";
      g.fillStyle = this.sel?.id === d.id ? "#03a9f4" : ({ light: "#f5a623", media_player: "#8b5cf6", climate: "#ef6c00" })[domainOf(d.entity)] || "#64748b";
      g.fill();
      // Kleine Spitze zeigt, wohin die Vorderseite schaut
      if (d.rot || this.sel?.id === d.id) {
        g.save();
        g.translate(...p);
        g.rotate(da);
        g.fillStyle = tone;
        g.beginPath(); g.moveTo(-5, 11); g.lineTo(5, 11); g.lineTo(0, 18); g.fill();
        g.restore();
      }
      g.fillStyle = "#fff";
      g.font = "bold 12px sans-serif";
      g.fillText(({ light: "L", media_player: "♪", climate: "T", switch: "S", fan: "V", cover: "R" })[domainOf(d.entity)] || "•", ...p);
      g.fillStyle = text;
      g.font = "11px sans-serif";
      if (this.sel?.id === d.id || this.scale > 55) g.fillText(this.name(d.entity), p[0], p[1] + 20);
    }
    // Wand hervorheben, an der gerade eingerastet ist
    for (const w of this.guides || []) { g.strokeStyle = "#03a9f4"; g.lineWidth = 4; g.beginPath(); g.moveTo(...this.screen(w.a)); g.lineTo(...this.screen(w.b)); g.stroke(); }
    for (const b of this.openingButtons()) {
      g.beginPath(); g.arc(b.x, b.y, 13, 0, 7); g.fillStyle = "#03a9f4"; g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 3; g.stroke();
      g.fillStyle = "#fff"; g.font = "bold 16px sans-serif"; g.fillText(b.label, b.x, b.y + 1);
    }
    const grip = this.rotHandle();
    if (grip) {
      g.strokeStyle = "#03a9f4";
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(grip.cx, grip.cy); g.lineTo(grip.x, grip.y); g.stroke();
      g.beginPath(); g.arc(grip.x, grip.y, 13, 0, 7); g.fillStyle = "#03a9f4"; g.fill();
      g.strokeStyle = "#fff"; g.lineWidth = 3; g.stroke();
      // Gebogener Pfeil als Symbol
      g.lineWidth = 2;
      g.beginPath(); g.arc(grip.x, grip.y, 5.5, -0.4, 4.4); g.stroke();
      g.fillStyle = "#fff"; g.beginPath(); g.moveTo(grip.x + 1.5, grip.y - 3); g.lineTo(grip.x + 9, grip.y - 2); g.lineTo(grip.x + 5, grip.y - 9); g.fill();
      if (this.drag?.kind === "rotate") {
        const label = `${this.selected.rot || 0}°`;
        g.font = "bold 13px sans-serif";
        const lw = g.measureText(label).width + 14;
        g.fillStyle = "#16181d"; g.fillRect(grip.x - lw / 2, grip.y - 42, lw, 22);
        g.fillStyle = "#fff"; g.fillText(label, grip.x, grip.y - 31);
      }
    }
    const dr = this.draft;
    if (dr) {
      g.strokeStyle = "#03a9f4";
      g.lineWidth = 2;
      g.fillStyle = text;
      g.font = "12px sans-serif";
      if (dr.type === "rect") {
        path([dr.a, [dr.b[0], dr.a[1]], dr.b, [dr.a[0], dr.b[1]]], true);
        g.stroke();
        g.fillText(`${Math.abs(dr.b[0] - dr.a[0]).toFixed(1)} × ${Math.abs(dr.b[1] - dr.a[1]).toFixed(1)} m`, ...this.screen([(dr.a[0] + dr.b[0]) / 2, (dr.a[1] + dr.b[1]) / 2]));
      } else {
        path(dr.cursor ? [...dr.points, dr.cursor] : dr.points, false);
        g.stroke();
        for (const v of dr.points) { g.beginPath(); g.arc(...this.screen(v), 5, 0, 7); g.fill(); }
      }
    }
    g.fillStyle = text;
    g.font = "11px sans-serif";
    g.fillRect(12, H - 14, this.scale, 2);
    g.fillText("1 m", 12 + this.scale / 2, H - 24);
  }
}
