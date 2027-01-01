import { searchable } from "./combo.js";
// Custom Card: grundriss-3d-card
import { View3D } from "./view3d.js";
import { airGauges } from "./air.js";
import { styleKey, isExterior, fillDirections } from "./doors.js";
import { Editor } from "./editor.js";
import { roomItems, setRoomItem, cleanIcon, iconFor, setOwnIcons, roomClimate, areaEntities, entityShown, placedEntities, normalize, KINDS, kindOf, lampsOf, roomAt, emptyPlan, esc, domainOf, isOpen, ACTIVE, pointInPoly, projectOnSegment } from "./model.js";
import { Dashboard, mdi, time, dayLabel } from "./dashboard.js";
import { ELEMENTS, NAV, iconList, iconPicker, showPage, tilesPage, tileForm, readForm, tileName } from "./customize.js";
import { isDoorLock, lockView, updateLock, lockInfo, lockClass } from "./lock.js";
import css from "./style.css";

const TOGGLE = ["light", "switch", "fan", "input_boolean", "humidifier", "siren"];

class Grundriss3DCard extends HTMLElement {
  static getStubConfig() { return {}; }
  setConfig(config) { this.config = config || {}; this.key = this.config.storage_key || "grundriss_3d"; }
  getCardSize() { return 10; }
  getGridOptions() { return { columns: "full", rows: 10, min_rows: 6 }; }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (!this.root) this.init();
    this.dash.update(hass);
    this.wrap.classList.toggle("dark", !!hass.themes?.darkMode);
    if (this.target?.nav && !this.sliding) this.renderPanel();
    if (this.editor) { this.editor.hass = hass; return; }
    if (!this.plan) return;
    const dark = !!hass.themes?.darkMode;
    if (!old || dark !== this.dark || this.ids.some((id) => old.states[id] !== hass.states[id])) this.update();
  }

  connectedCallback() {
    // Ohne sun.sun richtet sich Tag/Nacht nach der Uhrzeit
    this.clock = setInterval(() => { if (!this.editor && this._hass && !this._hass.states["sun.sun"]) this.update(); }, 600000);
    this.view?.start(); if (this.dash && !this.dash.running) this.dash.start(); if (this._hass && this.root) this.subscribe();
  }
  disconnectedCallback() { clearInterval(this.clock); this.view?.stop(); this.dash?.stop(); this.unsubscribe(); }

  init() {
    this.root = this.attachShadow({ mode: "open" });
    const nav = [["home", "home-variant-outline", "Übersicht"], ["media", "music-note", "Musik"], ["light", "lightbulb-outline", "Licht"], ["security", "shield-check-outline", "Sicherheit"], ["cover", "window-shutter", "Rollläden"], ["calendar", "calendar-blank-outline", "Termine"], ["climate", "thermometer", "Klima"], ["settings", "cog-outline", "Einstellungen"]];
    this.root.innerHTML = `<style>${css}</style>
      <ha-card><div class="wrap">
        <nav class="rail">${nav.map(([k, i, n]) => `<button data-nav="${k}" title="${n}" aria-label="${n}">${mdi(i)}</button>`).join("")}</nav>
        <div class="content">
          <header class="greeting"><h1 class="greet-title"></h1><div class="greet-sub"></div><div class="presence"></div></header>
          <div class="tiles"><button class="tile tile-event" data-nav="calendar" hidden></button><button class="tile tile-safe" data-nav="security"></button></div>
          <aside class="clockbox"><div class="time"></div><div class="weather"></div></aside>
          <div class="roombar" hidden><button data-a="back">${mdi("arrow-left")} Übersicht</button><h2></h2><span class="rclimate"></span><span class="actions"></span></div>
          <div class="stage"><div class="view"></div><div class="floors"></div><div class="empty" hidden></div></div>
          <div class="roomlist" hidden></div>
          <div class="quick"></div>
          <div class="panel" hidden></div><div class="toast" hidden></div>
        </div>
      </div></ha-card>`;
    this.wrap = this.root.querySelector(".wrap");
    if (this.config.height) this.wrap.style.height = typeof this.config.height === "number" ? `${this.config.height}px` : this.config.height;
    this.panel = this.root.querySelector(".panel");
    this.dash = new Dashboard(this.root.querySelector(".content"), this.config, () => { if (this.target?.nav === "calendar") this.renderPanel(); });
    this.dash.isDoorLock = (id) => isDoorLock(id, this._hass, this.plan, this.ui?.hide);
    this.dash.start();
    this.floorIndex = 0;
    try {
      this.view = new View3D(this.root.querySelector(".view"), { entity: (id, hold) => this.tapEntity(id, hold), refresh: () => { if (!this.editor) this.update(); }, room: (r) => (r ? this.openRoom(r) : this.openPanel(null)) });
      this.view.rays = !!this.config.rays;
      // Effekt-Einstellungen gelten je Gerät/Browser
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) this.view.fx.animated = false;
      try { Object.assign(this.view.fx, JSON.parse(localStorage.getItem("grundriss-3d-fx")) || {}); } catch {}
      this.view.start();
    } catch (e) {
      this.root.querySelector(".view").textContent = "Dieser Browser unterstützt kein WebGL – die 3D-Ansicht kann nicht angezeigt werden.";
    }
    this.root.addEventListener("click", (e) => this.click(e));
    this.list = this.root.querySelector(".roomlist");
    this.panel.addEventListener("input", (e) => {
      const key = e.target.dataset.filter;
      if (key) {
        // Filtern ohne Neuzeichnen, damit der Cursor im Suchfeld bleibt
        const words = e.target.value.toLowerCase().split(/\s+/).filter(Boolean), list = this.panel.querySelector(`[data-filterlist="${key}"]`);
        let hits = 0;
        for (const el of list.querySelectorAll("[data-find]")) { const ok = words.every((w) => el.dataset.find.includes(w)); el.hidden = !ok; hits += ok; }
        for (const g of list.querySelectorAll(".icongroup")) g.hidden = !g.querySelector("[data-find]:not([hidden])");
        this.panel.querySelector(".nohit").hidden = hits > 0;
      } if (e.target.dataset.unlock) e.target.parentElement.style.setProperty("--p", e.target.value / 100); });
    this.panel.addEventListener("keydown", (e) => { if (e.target.matches("input,select")) e.stopPropagation(); });
    const release = () => setTimeout(() => { if (this.sliding) { this.sliding = false; this.renderPanel(); this.renderRoom(); } }, 300);
    for (const area of [this.panel, this.list]) {
      area.addEventListener("change", (e) => this.change(e));
      area.addEventListener("pointerdown", (e) => { if (e.target.type === "range") this.sliding = true; });
      area.addEventListener("pointerup", release);
      area.addEventListener("pointercancel", release);
    }
    this.load();
  }

  // --- Speicher ---
  async read(key) {
    let value = null, failed = 0;
    for (const type of ["frontend/get_system_data", "frontend/get_user_data"]) {
      try { value = (await this._hass.callWS({ type, key }))?.value; } catch { failed++; }
      if (value) break;
    }
    return { value, failed: !value && failed === 2 };
  }

  async load() {
    const [plan, ui] = await Promise.all([this.read(this.key), this.read(`${this.key}_ui`)]);
    this.loadFailed = plan.failed;
    this.uiFailed = ui.failed;
    if (this.loadFailed) this.toast("Der gespeicherte Grundriss konnte nicht geladen werden. Bitte Seite neu laden.");
    this.plan = plan.value?.floors ? fillDirections(normalize(plan.value)) : emptyPlan();
    this.setUi(ui.value);
    this.update(true);
    this.subscribe();
  }

  async subscribe() {
    if (this.unsubs || !this.plan) return;
    const listen = (key, fn) => this._hass.connection.subscribeMessage((msg) => fn(msg.value), { type: "frontend/subscribe_system_data", key });
    this.unsubs = [
      listen(this.key, (v) => { if (v?.floors && !this.editor && !this.planSaving && JSON.stringify(v) !== JSON.stringify(this.plan)) { this.plan = fillDirections(normalize(v)); this.update(true); } }),
      listen(`${this.key}_ui`, (v) => { if (v && !this.uiSaving && JSON.stringify(v) !== JSON.stringify(this.ui)) { this.setUi(v); this.update(); this.renderPanel(this.target?.sub !== "form"); } }),
    ];
    // Ältere HA-Versionen kennen das Abo nicht; dann eben ohne Live-Abgleich
    this.unsubs.forEach((u) => Promise.resolve(u).catch(() => {}));
  }
  unsubscribe() { const list = this.unsubs; this.unsubs = null; list?.forEach((u) => Promise.resolve(u).then((fn) => fn()).catch(() => {})); }

  async save(value, key = this.key) {
    const msg = { key, value };
    try { await this._hass.callWS({ type: "frontend/set_system_data", ...msg }); return "Gespeichert"; }
    catch (err) {
      // Nur bei alten HA-Versionen ausweichen, sonst Fehler anzeigen
      if (err?.code !== "unknown_command") throw err;
      await this._hass.callWS({ type: "frontend/set_user_data", ...msg });
      return "Gespeichert – nur für deinen Benutzer (ältere HA-Version)";
    }
  }

  // --- Anpassungen (Kacheln, sichtbare Elemente) ---
  setUi(value) {
    this.ui = { hide: value?.hide || {}, actions: Array.isArray(value?.actions) ? value.actions : null, icons: value?.icons || {} };
    setOwnIcons(this.ui.icons);
    this.dash.ui = this.ui;
    for (const [key, , selector] of ELEMENTS) {
      this.wrap.classList.toggle(`no-${key}`, !!this.ui.hide[key]);
      if (selector) this.root.querySelector(selector).classList.toggle("gone", !!this.ui.hide[key]);
    }
    for (const [key] of NAV) this.root.querySelector(`.rail [data-nav="${key}"]`).classList.toggle("gone", !!this.ui.hide[`nav_${key}`]);
  }

  async changeUi(change) {
    const before = this.ui, next = structuredClone(this.ui);
    change(next);
    this.setUi(next);
    const applied = this.ui;
    this.dash.update(this._hass);
    this.uiSaving = (this.uiSaving || 0) + 1;
    try { await this.save(next, `${this.key}_ui`); }
    catch (err) { if (this.ui === applied) { this.setUi(before); this.dash.update(this._hass); this.update(); this.renderPanel(true); } this.toast(`Nicht gespeichert: ${err.message || err}`); }
    finally { this.uiSaving--; }
  }

  setIcon(id, icon) {
    this.changeUi((ui) => {
      if (id === "*") ui.icons = {};
      else if (icon) ui.icons[id] = icon;
      else delete ui.icons[id];
    });
    this.update();
    if (this.target?.picker) this.openPanel(this.target.back);
    else this.renderPanel(true);
  }
  // Alle Entitäten, die irgendwo im Dashboard auftauchen
  shownIds() {
    return [...this.allIds(), ...this.plan.floors.flatMap((f) => f.rooms.flatMap((r) => areaEntities(r, this._hass).filter((id) => entityShown(id, r, this._hass)))), ...Object.keys(this._hass.states).filter((id) => ["light", "media_player", "climate", "cover"].includes(domainOf(id)))].filter((id) => this._hass.states[id] && !["weather", "sun"].includes(domainOf(id)));
  }

  get canCustomize() { return this._hass.user?.is_admin !== false && !this.uiFailed; }

  tileClick(what, i) {
    const list = () => structuredClone(this.dash.actionList());
    if (what === "new" || what === "edit") return this.openPanel({ nav: "settings", sub: "form", index: what === "new" ? -1 : i });
    if (what === "save") {
      const tiles = list(), { index } = this.target, old = tiles[index] || {};
      let tile;
      try { tile = readForm(this.panel, old, this._hass.states); }
      catch (err) { const el = this.panel.querySelector(".ferr"); el.textContent = err.message; el.hidden = false; return; }
      if (tiles[index]) tiles[index] = tile; else tiles.push(tile);
      this.changeUi((ui) => (ui.actions = tiles));
      return this.openPanel({ nav: "settings", sub: "tiles" });
    }
    if (what === "reset") {
      if (!confirm("Alle eigenen Kacheln verwerfen und den Standard wiederherstellen?")) return;
      this.changeUi((ui) => (ui.actions = null));
    } else {
      const tiles = list();
      if (what === "del") { if (!confirm(`Kachel "${tileName(tiles[i], this._hass.states)}" löschen?`)) return; tiles.splice(i, 1); }
      else if (what === "off") { if (tiles[i].off) delete tiles[i].off; else tiles[i].off = true; }
      else { const j = i + (what === "up" ? -1 : 1); if (!tiles[j]) return; [tiles[i], tiles[j]] = [tiles[j], tiles[i]]; }
      this.changeUi((ui) => (ui.actions = tiles));
    }
    this.renderPanel(true);
  }

  // --- Darstellung ---
  allIds() {
    const area = this.currentRoom()?.room;
    return [...areaEntities(area, this._hass), ...this.plan.floors.flatMap((f) => [...f.rooms.flatMap((r) => [r.temp, r.hum, this._hass.areas?.[r.area]?.temperature_entity_id, this._hass.areas?.[r.area]?.humidity_entity_id]), ...f.devices.map((d) => d.entity), ...f.openings.flatMap((o) => [o.entity, o.cover, o.lock]), ...f.furniture.map((m) => m.entity)])].filter(Boolean);
  }

  update(reframe = false) {
    if (!this.plan) return;
    this.ids = [...new Set([...this.allIds(), "sun.sun"])];
    this.dark = !!this._hass.themes?.darkMode;
    if (this.floorIndex >= this.plan.floors.length) this.floorIndex = 0;
    const floors = this.plan.floors;
    this.root.querySelector(".floors").innerHTML = floors.length > 1 ? floors.map((f, i) => `<button data-floor="${i}" class="${i === this.floorIndex ? "active" : ""}">${esc(f.name)}</button>`).join("") + `<button data-floor="-1" class="${this.floorIndex < 0 ? "active" : ""}">Alle</button>` : "";
    const s = this._hass.states;
    this.lightsOn = this.ids.filter((id) => domainOf(id) === "light" && s[id]?.state === "on");
    this.openList = [...new Set(floors.flatMap((f) => f.openings.filter((o) => isOpen(s[o.entity])).map((o) => o.entity)))];
    // Für die Kopfzeile: in wie vielen Zimmern brennt Licht?
    const rooms = floors.flatMap((f) => f.rooms.filter((r) => kindOf(r) === "room").map((r) => lampsOf(f, s).some((l) => l.strength > 0.5 && !l.noRays && roomAt(f, [l.x, l.y]) === r)));
    this.dash.update(this._hass, { rooms: rooms.length, lit: rooms.filter(Boolean).length, open: this.openList.length });

    const empty = this.root.querySelector(".empty");
    empty.hidden = floors.some((f) => f.rooms.length);
    empty.innerHTML = this._hass.user?.is_admin === false ? "<p>Noch kein Grundriss angelegt. Ein Administrator kann ihn erstellen.</p>" : `<p><b>Noch kein Grundriss.</b><br>Zeichne deine Räume und setze deine Geräte hinein.</p><button data-a="edit" class="primary">Grundriss zeichnen</button>`;

    const current = this.currentRoom();
    if (this.roomView && !current) this.roomView = null;
    this.wrap.classList.toggle("inroom", !!current);
    this.root.querySelector(".roombar").hidden = this.list.hidden = !current;
    if (this.view) this.view.detail = !!current;
    if (current) this.view?.build({ floors: [this.roomFloor(current)] }, 0, this._hass, this.dark);
    else this.view?.build(this.plan, this.floorIndex, this._hass, this.dark);
    if (reframe) this.view?.frame();
    if (!this.sliding) { this.renderPanel(); this.renderRoom(); }
  }

  // --- Raumseite ---
  currentRoom() {
    const floor = this.plan?.floors.find((f) => f.id === this.roomView?.floor);
    const room = floor?.rooms.find((r) => r.id === this.roomView?.id);
    return room ? { floor, room } : null;
  }

  // Etage, die nur diesen Raum und seinen Inhalt enthält
  roomFloor({ floor, room }) {
    const mine = (p) => roomAt(floor, [p.x, p.y]) === room;
    const pts = room.points;
    const onEdge = (o) => pts.some((v, i) => projectOnSegment([o.x, o.y], v, pts[(i + 1) % pts.length]).dist < 0.15);
    return { ...floor, rooms: [room], devices: floor.devices.filter(mine), furniture: floor.furniture.filter(mine), openings: floor.openings.filter(onEdge).map((o) => (o.type === "garage" ? o : { ...o, style: styleKey(o, floor), ext: isExterior(o, floor) })) };
  }

  get canEditPlan() { return this._hass.user?.is_admin !== false && !this.loadFailed; }

  // Kleine Änderung am Plan direkt aus dem Dashboard: sofort anzeigen, speichern, bei Fehler zurück
  async changePlan(change) {
    const before = this.plan, next = structuredClone(before);
    change(next);
    this.plan = next;
    this.update();
    this.planSaving = (this.planSaving || 0) + 1;
    try { await this.save(next); }
    catch (err) { if (this.plan === next) { this.plan = before; this.update(); } this.toast(`Nicht gespeichert: ${err.message || err}`); }
    finally { this.planSaving--; }
  }
  toggleVisible(key) {
    const { floor, room } = this.currentRoom(), item = roomItems(floor, room, this._hass).find((i) => i.id === key);
    const gauge = key.startsWith("@"), on = gauge ? room.ents?.[key] !== false : item?.on;
    this.changePlan((plan) => {
      const target = plan.floors.find((f) => f.id === floor.id).rooms.find((r) => r.id === room.id);
      setRoomItem(target, key, !on, gauge ? true : item.standard);
    });
  }

  openRoom(r) {
    this.roomEdit = false;
    this.roomView = r;
    this.target = null;
    this.update(true);
    this.list.scrollTop = 0;
  }

  closeRoom() {
    this.roomEdit = false;
    this.roomView = null;
    this.target = null;
    this.update(true);
  }

  renderRoom() {
    const current = this.currentRoom();
    if (!current) return;
    const { floor, room } = current, s = this._hass.states;
    const air = roomClimate(floor, room, this._hass), box = this.root.querySelector(".rclimate"), gauges = airGauges(air, room, this._hass, this.roomEdit && this.canEditPlan);
    if (box.dataset.html !== gauges) { box.innerHTML = gauges; box.dataset.html = gauges; }
    const edit = this.roomEdit && this.canEditPlan, items = roomItems(floor, room, this._hass), vis = new Map(items.map((i) => [i.id, i]));
    this.wrap.classList.toggle("roomedit", !!edit);
    const ids = items.filter((i) => i.on || edit).map((i) => i.id);
    const lit = ids.filter((id) => domainOf(id) === "light" && s[id]?.state === "on");
    this.root.querySelector(".roombar h2").textContent = room.name;
    this.root.querySelector(".roombar .actions").innerHTML = (lit.length && !edit ? `<button data-alloff="${lit.map(esc).join(",")}">Licht im Raum aus</button>` : "") + (this.canEditPlan ? `<button data-a="roomedit" class="${edit ? "primary" : ""}">${edit ? `${mdi("check")} Fertig` : `${mdi("eye-outline")} Anpassen`}</button>` : "");
    const groups = [["Licht", ["light"]], ["Schalter und Geräte", ["switch", "input_boolean", "fan", "humidifier", "vacuum", "lawn_mower", "siren", "valve"]], ["Türschloss", ["lock"]], ["Klima", ["climate"]], ["Medien", ["media_player"]], ["Rollläden", ["cover"]], ["Sensoren", ["binary_sensor", "sensor", "camera"]]];
    const known = groups.flatMap((g) => g[1]);
    groups.push(["Weitere", [...new Set(ids.map(domainOf))].filter((d) => !known.includes(d))]);
    const scroll = this.list.scrollTop;
    const card = (id) => { const i = vis.get(id), name = esc(s[id].attributes.friendly_name || id); return edit ? `<div class="vis ${i.on ? "" : "hid"}">${this.controls(id)}<button class="eye" data-vis="${esc(id)}" aria-pressed="${i.on}" aria-label="${name} ${i.on ? "ausblenden" : "einblenden"}">${mdi(i.on ? "eye" : "eye-off")}<span>${i.on ? "Sichtbar" : i.above ? "Aus – steht schon oben" : "Ausgeblendet"}</span></button></div>` : this.controls(id); };
    this.list.innerHTML = (edit ? `<p class="edithint">Tippe auf eine Karte oder einen Ring oben, um sie ein- oder auszublenden. Im 3D-Bild bleiben platzierte Geräte sichtbar.</p>` : "") + groups.map(([title, domains]) => {
      const own = ids.filter((id) => domains.includes(domainOf(id)));
      return own.length ? `<section><h3>${title}</h3>${own.map(card).join("")}</section>` : "";
    }).join("");
    if (!ids.length) this.list.innerHTML = `<p>${items.length ? "Alle Entitäten dieses Raums sind ausgeblendet. Über „Anpassen“ kannst du sie wieder einblenden." : "Noch keine Entitäten in diesem Raum. Setze im Editor Geräte hinein oder weise dem Raum einen Home-Assistant-Bereich zu."}</p>`;
    this.list.scrollTop = scroll;
  }

  toast(text) {
    const t = this.root.querySelector(".toast");
    t.textContent = text;
    t.hidden = false;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => (t.hidden = true), 4000);
  }

  // --- Aktionskacheln ---
  runAction(a) {
    if (!a) return;
    if (a.snapshot) {
      return this._hass.callService("scene", "apply", { entities: a.snapshot }).then(() => this.toast(`${a.name} ausgeführt`), (e) => this.toast(`Fehler: ${e.message || e}`));
    }
    if (a.entity) {
      const d = domainOf(a.entity);
      if (["scene", "script"].includes(d)) this.call(d, "turn_on", a.entity);
      else if (d === "automation") this.call(d, "trigger", a.entity);
      else if (["button", "input_button"].includes(d)) this.call(d, "press", a.entity);
      else this.toggle(a.entity);
      return this.toast(`${a.name || this._hass.states[a.entity]?.attributes.friendly_name || a.entity} ausgeführt`);
    }
    const lights = this.ids.filter((id) => domainOf(id) === "light");
    const media = this.ids.filter((id) => domainOf(id) === "media_player");
    if (!confirm(`${a.name}?`)) return;
    if (lights.length) this.call("light", a.builtin === "allon" ? "turn_on" : "turn_off", lights);
    if (a.builtin === "alloff" && media.length) this.call("media_player", "turn_off", media);
  }

  // Inhalt der Seiten aus der Leiste links
  navContent(key) {
    const s = this._hass.states;
    const all = (...domains) => Object.keys(s).filter((id) => domains.includes(domainOf(id)));
    if (key === "calendar") {
      const events = this.dash.events.slice(0, 20);
      return ["Termine", events.map((e) => `<div class="device"><b>${esc(e.title)}</b><small>${dayLabel(e.start)}${e.allDay ? "" : ` ${time(e.start)}`}</small></div>`).join("") || "<p>Keine Termine in den nächsten 7 Tagen.</p>"];
    }
    if (key === "settings") {
      const sub = this.canCustomize && this.target.sub;
      const page = (title, html) => [title, `<div class="settings">${html}</div>`];
      if (sub === "icons") return page("Symbole ändern", iconList(this.shownIds(), s, this.ui.icons));
      if (sub === "show") return page("Anzeige anpassen", showPage(this.ui, this.config.persons?.filter((id) => s[id]) || all("person"), s, all("lock").filter((id) => isDoorLock(id, this._hass, this.plan))));
      if (sub === "tiles") return page("Kacheln unten", tilesPage(this.dash.actionList(), s));
      if (sub === "form") return page(this.target.index < 0 ? "Neue Kachel" : "Kachel ändern", tileForm(this.dash.actionList()[this.target.index] || {}, s, this.ids));
      const mode = { auto: "Automatisch", day: "Tag", night: "Nacht" }[this.view?.mode || "auto"];
      const admin = this._hass.user?.is_admin !== false && !this.loadFailed;
      const fx = this.view?.fx || {};
      const toggle = (key, label, cls = "") => `<button data-fx="${key}" class="fx ${cls} ${fx[key] ? "on" : ""}" aria-pressed="${!!fx[key]}">${label}</button>`;
      const effects = `<h4>Effekte im Grundriss</h4>${toggle("on", fx.on ? "Effekte: an" : "Effekte: aus")}<div class="row">${toggle("wind", "Wind", "wind")}${toggle("music", "Musik", "music")}${toggle("heat", "Heizung", "heat")}</div>${toggle("animated", fx.animated ? "Darstellung: animiert" : "Darstellung: statisch")}<h4>Ansicht</h4>`;
      return ["Einstellungen", `<div class="settings">${this.canCustomize ? `<h4>Dashboard</h4><button data-sub="tiles" class="primary">Kacheln unten bearbeiten</button><button data-sub="show" class="primary">Anzeige anpassen</button><button data-sub="icons" class="primary">Symbole ändern</button>` : ""}${effects}${admin ? `<button data-a="edit" class="primary">Grundriss bearbeiten</button>` : ""}<button data-a="mode">Tag/Nacht: ${mode}</button><button data-a="walls">Wände hoch/flach</button><button data-a="top">Ansicht von oben</button><button data-a="reset">Ansicht schräg</button><p>3D-Grundriss Version ${__VERSION__}</p></div>`];
    }
    const security = [...new Set([...all("lock").filter((id) => isDoorLock(id, this._hass, this.plan, this.ui.hide)), ...all("alarm_control_panel"), ...this.plan.floors.flatMap((f) => f.openings.map((o) => o.entity))])].filter(Boolean);
    const [title, ids] = { media: ["Musik und Medien", all("media_player")], light: ["Licht", all("light")], security: ["Sicherheit", security], cover: ["Rollläden", all("cover")], climate: ["Klima", all("climate")] }[key];
    const off = key === "light" ? ids.filter((id) => s[id].state === "on") : [];
    return [title, (off.length ? `<button data-alloff="${off.map(esc).join(",")}">Alle ausschalten</button>` : "") + (ids.map((id) => this.controls(id)).join("") || "<p>Nichts vorhanden.</p>")];
  }

  // --- Steuerung ---
  async call(domain, service, id, data = {}) {
    try { await this._hass.callService(domain, service, { entity_id: id, ...data }); }
    catch (e) { this.toast(`Fehler: ${e.message || service}`); }
  }

  toggle(id) {
    const s = this._hass.states[id];
    if (s) this.call("homeassistant", "toggle", id);
  }

  tapEntity(id, hold) {
    if (!id) return;
    if (!hold && TOGGLE.includes(domainOf(id))) this.toggle(id);
    else this.openPanel({ entity: id });
  }

  openPanel(target) { this.target = target; this.renderPanel(true); this.panel.scrollTop = 0; }

  controls(id) {
    const s = this._hass.states[id];
    if (!s) return `<div class="device"><b>${esc(id)}</b><small>nicht gefunden</small></div>`;
    const a = s.attributes, d = domainOf(id), e = esc(id);
    const btn = (svc, label, cls = "", value) => `<button data-svc="${svc}" data-id="${e}" ${value != null ? `data-value="${esc(value)}"` : ""} class="${cls}">${label}</button>`;
    const slider = (label, svc, param, min, max, val, extra = "") => `<label class="slider ${extra}"><span>${label}</span><input type="range" min="${min}" max="${max}" value="${val ?? min}" data-svc="${svc}" data-param="${param}" data-id="${e}" aria-label="${label}"></label>`;
    const on = ACTIVE.includes(s.state);
    let body = "", state = ({ on: "An", off: "Aus", open: "Offen", closed: "Geschlossen", playing: "Spielt", paused: "Pause", idle: "Bereit", locked: "Verriegelt", unlocked: "Entriegelt", unavailable: "Nicht erreichbar", heat: "Heizen", cool: "Kühlen", auto: "Automatik", dry: "Entfeuchten", fan_only: "Lüften", cleaning: "Saugt", mowing: "Mäht", docked: "An der Station", returning: "Fährt zurück", error: "Störung", standby: "Standby", home: "Zuhause", not_home: "Unterwegs" })[s.state] || s.state;

    if (TOGGLE.includes(d)) body += btn("homeassistant.toggle", on ? "Ausschalten" : "Einschalten", on ? "active" : "");
    if (d === "light" && on) {
      const modes = a.supported_color_modes || [];
      if (modes.some((m) => m !== "onoff")) body += slider("Helligkeit", "light.turn_on", "brightness_pct", 1, 100, Math.round((a.brightness ?? 255) / 2.55));
      if (modes.includes("color_temp")) body += slider("Farbtemperatur", "light.turn_on", "color_temp_kelvin", a.min_color_temp_kelvin || 2200, a.max_color_temp_kelvin || 6500, a.color_temp_kelvin, "kelvin");
      if (modes.some((m) => ["hs", "rgb", "rgbw", "rgbww", "xy"].includes(m))) {
        const hex = "#" + (a.rgb_color || [255, 200, 110]).map((v) => v.toString(16).padStart(2, "0")).join("");
        body += `<label class="slider"><span>Farbe</span><input type="color" value="${hex}" data-svc="light.turn_on" data-param="rgb_color" data-id="${e}"></label>`;
      }
    }
    if (d === "fan" && on && a.percentage != null) body += slider("Stufe", "fan.set_percentage", "percentage", 0, 100, a.percentage);
    if (d === "climate") {
      state += a.current_temperature != null ? ` · ist ${a.current_temperature} °C` : "";
      const step = a.target_temp_step || 0.5;
      if (a.temperature != null) body += `<div class="row temp">${btn("climate.set_temperature", "−", "", Math.max(a.min_temp ?? 7, a.temperature - step))}<b>${esc(a.temperature)} °C</b>${btn("climate.set_temperature", "+", "", Math.min(a.max_temp ?? 30, a.temperature + step))}</div>`;
      body += `<div class="row">${(a.hvac_modes || []).map((m) => btn("climate.set_hvac_mode", esc(({ off: "Aus", heat: "Heizen", cool: "Kühlen", auto: "Auto", heat_cool: "Heizen/Kühlen", dry: "Trocknen", fan_only: "Lüften" })[m] || m), m === s.state ? "active" : "", m)).join("")}</div>`;
    }
    if (d === "media_player") {
      if (a.media_title) state += ` · ${a.media_artist ? a.media_artist + " – " : ""}${a.media_title}`;
      body += `<div class="row">${btn("media_player.media_previous_track", "⏮")}${btn("media_player.media_play_pause", s.state === "playing" ? "⏸" : "▶", "active")}${btn("media_player.media_next_track", "⏭")}${btn("media_player.toggle", "⏻")}</div>`;
      if (a.volume_level != null) body += slider("Lautstärke", "media_player.volume_set", "volume_level", 0, 100, Math.round(a.volume_level * 100));
      if (a.source_list?.length) body += `<label class="slider"><span>Quelle</span><select data-svc="media_player.select_source" data-param="source" data-id="${e}">${a.source_list.map((x) => `<option ${x === a.source ? "selected" : ""}>${esc(x)}</option>`).join("")}</select></label>`;
    }
    if (d === "cover") {
      body += `<div class="row">${btn("cover.open_cover", "▲ Auf")}${btn("cover.stop_cover", "■ Stopp")}${btn("cover.close_cover", "▼ Zu")}</div>`;
      if (a.current_position != null) body += slider("Position", "cover.set_cover_position", "position", 0, 100, a.current_position);
    }
    if (d === "lock") {
      const info = lockInfo(id, this._hass, this.plan);
      state = info.label + (info.open ? " · Tür offen" : "");
      body += `<button class="lockmini ${lockClass(s)}" data-lock="${e}"><i></i><span>${s.state === "locked" ? "Schloss öffnen" : "Schloss anzeigen"}</span></button>`;
    }
    if (d === "vacuum") body += `<div class="row">${btn("vacuum.start", "Start")}${btn("vacuum.pause", "Pause")}${btn("vacuum.return_to_base", "Zur Station")}</div>`;
    if (d === "lawn_mower") body += `<div class="row">${btn("lawn_mower.start_mowing", "Mähen")}${btn("lawn_mower.pause", "Pause")}${btn("lawn_mower.dock", "Zur Station")}</div>`;
    if (d === "button") body += btn("button.press", "Auslösen", "active");
    if (d === "scene" || d === "script") body += btn(`${d}.turn_on`, "Ausführen", "active");
    if (d === "valve") body += `<div class="row">${btn("valve.open_valve", "Öffnen")}${btn("valve.close_valve", "Schließen")}</div>`;
    if (d === "sensor") state = `${s.state} ${a.unit_of_measurement || ""}`;
    if (d === "binary_sensor") state = ["window", "door", "opening", "garage_door"].includes(a.device_class) ? (on ? "Offen" : "Geschlossen") : state;
    const sign = `<ha-icon icon="${esc(iconFor(id, s))}"></ha-icon>`, tone = on ? "on" : "";
    const badge = this.canCustomize ? `<button class="eicon ${tone}" data-iconfor="${e}" title="Symbol ändern" aria-label="Symbol von ${esc(a.friendly_name || id)} ändern">${sign}</button>` : `<span class="eicon ${tone}">${sign}</span>`;
    return `<div class="device"><div class="head">${badge}<div class="ename"><b>${esc(a.friendly_name || id)}</b><small>${esc(state)}</small></div><button class="more" data-more="${e}" title="Alle Details">⋯</button></div>${body}</div>`;
  }

  renderPanel(force = false) {
    const t = this.target;
    // Einstellungen nur auf Anforderung neu zeichnen, sonst gehen Eingaben verloren
    if ((t?.nav === "settings" || t?.picker) && !force) return;
    this.panel.hidden = !t;
    if (!t) this.root.querySelectorAll(".rail [data-nav]").forEach((b) => b.classList.toggle("active", b.dataset.nav === "home"));
    if (!t || !this.plan) return;
    const isLock = domainOf(t.entity) === "lock" && this._hass.states[t.entity];
    const shown = isLock && this.panel.querySelector(".lockhero");
    if (!force && shown && shown.dataset.lockid === t.entity) return updateLock(shown, t.entity, this._hass, this.plan);
    const [title, body] = t.picker ? ["Symbol wählen", iconPicker(t.picker, this._hass.states, this.ui.icons)] : t.nav ? this.navContent(t.nav) : isLock ? [isLock.attributes.friendly_name || "Türschloss", lockView(t.entity, this._hass, this.plan)] : ["Gerät", this.controls(t.entity)];
    this.root.querySelectorAll(".rail [data-nav]").forEach((b) => b.classList.toggle("active", b.dataset.nav === (t.nav || t.back?.nav || "home")));
    const scroll = this.panel.scrollTop;
    this.panel.innerHTML = `<div class="head title"><h3>${esc(title)}</h3>${t.picker && t.back ? `<button data-a="iconback" aria-label="Zurück">${mdi("arrow-left")}</button>` : ""}<button data-a="close" aria-label="Schließen">✕</button></div>${body}`;
    this.panel.querySelectorAll('select[data-f="what"]').forEach(searchable);
    this.panel.scrollTop = scroll;
  }

  click(e) {
    const b = e.target.closest("button");
    if (!b || e.target.closest(".editor") || e.target.closest(".overlay")) return;
    const { vis, iconfor, seticon, iconsave, lock, lockact, sub, hide, tile, icon, i, a, floor, nav, act, fx, svc, id, value, more, alloff } = b.dataset;
    if (vis) this.toggleVisible(vis);
    else if (a === "roomedit") { this.roomEdit = !this.roomEdit; this.openPanel(null); this.renderRoom(); }
    else if (iconfor) this.openPanel({ picker: iconfor, back: this.target });
    else if (seticon != null) { if (id !== "*" || confirm("Alle selbst gewählten Symbole zurücksetzen?")) this.setIcon(id, seticon); }
    else if (iconsave) {
      const icon = cleanIcon(this.panel.querySelector("[data-iconname]").value), err = this.panel.querySelector(".ferr");
      if (icon) this.setIcon(iconsave, icon);
      else { err.textContent = "Bitte einen gültigen Namen eintragen, z. B. mdi:flower-tulip."; err.hidden = false; }
    }
    else if (lock) this.openPanel({ entity: lock });
    else if (lockact) this.lockAction(id, lockact);
    else if (sub != null) this.openPanel({ nav: "settings", sub });
    else if (hide) { this.changeUi((ui) => { if (ui.hide[hide]) delete ui.hide[hide]; else ui.hide[hide] = true; }); this.renderPanel(true); }
    else if (tile) this.tileClick(tile, +i);
    else if (icon) {
      this.panel.querySelector('[data-f="icon"]').value = icon;
      this.panel.querySelectorAll("[data-icon]").forEach((x) => x.classList.toggle("active", x === b));
    }
    else if (a === "back") this.closeRoom();
    else if (nav === "home") { this.openPanel(null); if (this.roomView) this.closeRoom(); else this.view?.frame(false); }
    else if (nav) this.openPanel({ nav });
    else if (fx && this.view) {
      this.view.fx[fx] = !this.view.fx[fx];
      try { localStorage.setItem("grundriss-3d-fx", JSON.stringify(this.view.fx)); } catch {}
      this.update();
      this.renderPanel(true);
    }
    else if (act != null) this.runAction(this.dash.actions[+act]);
    else if (floor != null) { this.floorIndex = +floor; this.target = null; this.update(true); }
    else if (more) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: more } }));
    else if (alloff) this.call("light", "turn_off", alloff.split(","));
    else if (svc) {
      const [d, s] = svc.split(".");
      const data = value == null ? {} : s === "set_temperature" ? { temperature: +value } : { hvac_mode: value };
      this.call(d, s, id, data);
    } else if (a === "iconback") this.openPanel(this.target.back);
    else if (a === "close") this.openPanel(null);
    else if (a === "mode" && this.view) {
      const next = { auto: "day", day: "night", night: "auto" }[this.view.mode];
      this.view.mode = next;
      this.update();
      this.renderPanel(true);
    } else if (a === "reset") this.view?.frame(false);
    else if (a === "top") this.view?.frame(true);
    else if (a === "walls" && this.view) { this.view.wallHeight = this.view.wallHeight > 2 ? 1.4 : 2.5; this.update(); }
    else if (a === "edit") this.edit();
  }

  async lockAction(id, service) {
    const hero = this.panel.querySelector(".lockhero");
    if (service === "lock" && lockInfo(id, this._hass, this.plan).open && !confirm("Die Tür steht offen. Trotzdem verriegeln?")) return;
    const field = hero?.querySelector(".lcode"), code = field?.value;
    if (field && !code) { field.focus(); return this.toast("Bitte zuerst den Code eingeben."); }
    hero?.classList.add("busy");
    await this.call("lock", service, id, code ? { code } : {});
    if (field) field.value = "";
    hero?.classList.remove("busy");
  }

  change(e) {
    if (e.target.dataset.unlock) {
      // Nur ganz durchgeschoben zählt
      const full = +e.target.value >= 95;
      e.target.value = 0;
      e.target.parentElement.style.setProperty("--p", 0);
      if (full) this.lockAction(e.target.dataset.unlock, e.target.dataset.open ? "open" : "unlock");
      return;
    }
    if (e.target.dataset.f === "what") { this.panel.querySelector(".snap").hidden = e.target.value !== "snapshot"; return; }
    const { svc, param, id } = e.target.dataset;
    if (!svc) return;
    const [d, s] = svc.split(".");
    let v = e.target.value;
    if (param === "rgb_color") v = [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16));
    else if (param === "volume_level") v = v / 100;
    else if (param !== "source") v = +v;
    this.call(d, s, id, { [param]: v });
  }

  edit() {
    if (this.editor || !this.plan) return;
    this.roomView = null;
    this.openPanel(null);
    this.view?.stop();
    const close = () => { this.editor.destroy(); this.editor = null; this.view?.start(); this.update(true); };
    this.editor = new Editor(this.wrap, {
      plan: this.plan, floor: this.floorIndex, hass: this._hass, onCancel: close,
      onSave: async (plan, floor) => {
        try {
          const msg = await this.save(plan);
          this.plan = plan; this.floorIndex = floor; close(); this.toast(msg);
        } catch (err) { alert(`Speichern fehlgeschlagen: ${err.message || err}\nDein Entwurf bleibt offen – mit "Export" kannst du ihn sichern.`); }
      },
    });
  }
}

if (!customElements.get("grundriss-3d-card")) customElements.define("grundriss-3d-card", Grundriss3DCard);
window.customCards = window.customCards || [];
window.customCards.push({ type: "grundriss-3d-card", name: "3D-Grundriss", description: "Wohnung als 3D-Modell mit Steuerung aller Geräte" });
