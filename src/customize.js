// Einstellungen: Kacheln unten und sichtbare Elemente
import { ICON_GROUPS } from "./icons.js";
import { iconFor, esc, domainOf, uid } from "./model.js";
import { mdi } from "./dashboard.js";

export const ELEMENTS = [
  ["title", "Begrüßung", ".greet-title"], ["date", "Datum und Licht-Status", ".greet-sub"], ["presence", "Anwesenheit", ".presence"],
  ["event", "Termin-Karte", ".tile-event"], ["safe", "Fenster-Karte", ".tile-safe"], ["clock", "Uhrzeit", ".time"], ["weather", "Wetter", ".weather"],
  ["forecast", "Wettervorhersage", null], ["pills", "Raum-Schilder", null], ["locks", "Türschloss-Symbole im Haus", null], ["quick", "Kacheln unten", ".quick"],
];
export const NAV = [["media", "Musik"], ["light", "Licht"], ["security", "Sicherheit"], ["cover", "Rollläden"], ["calendar", "Termine"], ["climate", "Klima"]];
const ICONS = ["white-balance-sunny", "weather-night", "logout", "home-import-outline", "movie-open-outline", "palette-outline", "power", "lightbulb-group", "music-note", "sofa-outline", "bed-outline", "silverware-fork-knife", "coffee-outline", "party-popper", "briefcase-outline", "fire", "snowflake", "car", "pine-tree", "gamepad-variant-outline", "book-open-variant", "shower", "dog", "bell-outline"];
const SNAP = ["light", "switch", "input_boolean", "fan", "climate", "cover"];
const ATTRS = {
  light: ["brightness", "color_mode", "color_temp_kelvin", "hs_color", "rgb_color", "rgbw_color", "rgbww_color", "xy_color", "effect"],
  fan: ["percentage", "preset_mode", "oscillating", "direction"],
  climate: ["temperature", "target_temp_high", "target_temp_low", "preset_mode", "fan_mode"],
  cover: ["current_position", "current_tilt_position"],
};

// Garagentore und Türen gehören nicht in eine Ein-Tipp-Szene
const canSnap = (id, s) => SNAP.includes(domainOf(id)) && !["unavailable", "unknown"].includes(s.state) && !["garage", "gate", "door"].includes(s.attributes.device_class);

export function snapshot(ids, states) {
  const out = {};
  for (const id of ids) {
    const s = states[id];
    if (!s || !canSnap(id, s)) continue;
    out[id] = { state: s.state };
    for (const k of ATTRS[domainOf(id)] || []) if (s.attributes[k] != null) out[id][k] = s.attributes[k];
  }
  return out;
}

export const tileName = (a, states) => a.name || states[a.entity]?.attributes.friendly_name || a.entity || "Kachel";
const toggle = (attr, on, label) => `<button class="sw ${on ? "on" : ""}" role="switch" aria-checked="${on}" aria-label="${esc(label)}" ${attr}><i></i></button>`;

export function showPage(ui, persons, states, locks = []) {
  const row = (key, label) => `<div class="srow"><span>${esc(label)}</span>${toggle(`data-hide="${esc(key)}"`, !ui.hide[key], label)}</div>`;
  return `<button data-sub="">${mdi("arrow-left")} Einstellungen</button>
    <h4>Auf dem Dashboard</h4>${ELEMENTS.map(([k, n]) => row(k, n)).join("")}
    ${persons.length ? `<h4>Personen</h4>${persons.map((id) => row(id, states[id].attributes.friendly_name || id)).join("")}` : ""}
    ${locks.length ? `<h4>Türschlösser in der Fenster-Karte</h4>${locks.map((id) => row(id, states[id].attributes.friendly_name || id)).join("")}` : ""}
    <h4>Leiste links</h4>${NAV.map(([k, n]) => row(`nav_${k}`, n)).join("")}`;
}

export function tilesPage(list, states) {
  return `<button data-sub="">${mdi("arrow-left")} Einstellungen</button>
    <button data-tile="new" class="primary">${mdi("plus")} Kachel hinzufügen</button>
    ${list.map((a, i) => {
      const name = tileName(a, states), missing = a.entity && !states[a.entity];
      return `<div class="trow ${a.off ? "dim" : ""}"><div class="srow"><span><b>${esc(name)}</b><small>${missing ? "Nicht mehr in Home Assistant vorhanden" : esc(a.subtitle || "")}</small></span>${toggle(`data-tile="off" data-i="${i}"`, !a.off, name)}</div>
        <div class="row"><button data-tile="up" data-i="${i}" ${i ? "" : "disabled"} aria-label="Nach vorne">${mdi("arrow-up")}</button><button data-tile="down" data-i="${i}" ${i < list.length - 1 ? "" : "disabled"} aria-label="Nach hinten">${mdi("arrow-down")}</button><button data-tile="edit" data-i="${i}">Ändern</button><button data-tile="del" data-i="${i}" class="danger">Löschen</button></div></div>`;
    }).join("") || "<p>Keine Kacheln vorhanden.</p>"}
    <button data-tile="reset">Auf Standard zurücksetzen</button>`;
}

export function tileForm(a, states, planIds) {
  const name = (id) => states[id].attributes.friendly_name || id;
  const ids = (...d) => Object.keys(states).filter((id) => d.includes(domainOf(id))).sort((x, y) => name(x).localeCompare(name(y)));
  const current = a.snapshot ? "snapshot" : a.builtin ? `builtin:${a.builtin}` : a.entity ? `entity:${a.entity}` : "snapshot";
  const opt = (v, label) => `<option value="${esc(v)}" ${v === current ? "selected" : ""}>${esc(label)}</option>`;
  const group = (label, list) => (list.length ? `<optgroup label="${label}">${list.map((id) => opt(`entity:${id}`, name(id))).join("")}</optgroup>` : "");
  const gone = a.entity && !states[a.entity] ? opt(`entity:${a.entity}`, `${a.entity} (fehlt)`) : "";
  const devices = ids(...SNAP).filter((id) => canSnap(id, states[id]));
  const checked = (id) => (a.snapshot ? id in a.snapshot : domainOf(id) === "light" && planIds.includes(id));
  return `<button data-sub="tiles">${mdi("arrow-left")} Kacheln</button>
    <label><span>Name</span><input data-f="name" maxlength="40" value="${esc(a.name || (a.entity && states[a.entity] ? name(a.entity) : ""))}" placeholder="z. B. Gemütlich"></label>
    <label><span>Text darunter (optional)</span><input data-f="subtitle" maxlength="60" value="${esc(a.subtitle || "")}" placeholder="z. B. Licht gedimmt"></label>
    <label><span>Was soll passieren?</span><select data-f="what">${opt("snapshot", "Eigene Szene: Geräte wie jetzt einstellen")}${gone}
      <optgroup label="Eingebaut">${opt("builtin:alloff", "Alles aus (Licht und Musik)")}${opt("builtin:allon", "Alle Lichter an")}</optgroup>
      ${group("Szenen", ids("scene"))}${group("Skripte", ids("script"))}${group("Automationen", ids("automation"))}${group("Tasten", ids("button", "input_button"))}${group("Gerät umschalten", ids("light", "switch", "input_boolean", "fan"))}</select></label>
    <div class="snap" ${current === "snapshot" ? "" : "hidden"}>
      <p>Stelle deine Geräte so ein, wie du sie haben willst, und hake an, was dazugehört.</p>
      ${a.snapshot ? `<label class="check"><input type="checkbox" data-f="retake"> Zustand neu aufnehmen (sonst bleibt der gespeicherte)</label>` : ""}
      <div class="checks">${devices.map((id) => `<label class="check"><input type="checkbox" data-snap="${esc(id)}" ${checked(id) ? "checked" : ""}> ${esc(name(id))} <small>${esc({ on: "an", off: "aus", open: "offen", closed: "zu", heat: "heizen" }[states[id].state] || states[id].state)}</small></label>`).join("") || "<small>Keine passenden Geräte gefunden.</small>"}</div></div>
    <span class="flabel">Symbol</span><div class="icons">${ICONS.map((i) => `<button data-icon="${i}" class="${a.icon === i ? "active" : ""}" aria-label="${i}">${mdi(i)}</button>`).join("")}</div>
    <label><span>Anderes Symbol (mdi-Name, optional)</span><input data-f="icon" value="${esc(a.icon || "")}" placeholder="z. B. mdi:heart"></label>
    <p class="ferr" hidden></p><button data-tile="save" class="primary">Speichern</button>`;
}

// Liest das Formular aus; wirft einen Fehler mit verständlichem Text
export function readForm(panel, old, states) {
  const f = (k) => panel.querySelector(`[data-f="${k}"]`);
  const a = { id: old.id || uid(), name: f("name").value.trim(), subtitle: f("subtitle").value.trim(), icon: f("icon").value.trim() };
  if (old.off) a.off = true;
  const what = f("what").value;
  if (!a.name) throw new Error("Bitte einen Namen eingeben.");
  if (what === "snapshot") {
    const ids = [...panel.querySelectorAll("[data-snap]:checked")].map((i) => i.dataset.snap);
    const fresh = snapshot(ids, states);
    a.snapshot = {};
    for (const id of ids) a.snapshot[id] = (!f("retake")?.checked && old.snapshot?.[id]) || fresh[id];
    // Gespeicherte, gerade nicht erreichbare Geräte nicht verlieren
    for (const [id, v] of Object.entries(old.snapshot || {})) if (!panel.querySelector(`[data-snap="${CSS.escape(id)}"]`)) a.snapshot[id] = v;
    for (const id of Object.keys(a.snapshot)) if (!a.snapshot[id]) delete a.snapshot[id];
    if (!Object.keys(a.snapshot).length) throw new Error("Bitte mindestens ein Gerät anhaken.");
  } else {
    const at = what.indexOf(":");
    a[what.slice(0, at)] = what.slice(at + 1);
  }
  return a;
}

// --- Symbole von Entitäten ---
const nameOf = (id, states) => states[id]?.attributes.friendly_name || id;
export function iconList(ids, states, icons) {
  const list = [...new Set(ids)].filter((id) => states[id]).sort((a, b) => nameOf(a, states).localeCompare(nameOf(b, states)));
  return `<button data-sub="">${mdi("arrow-left")} Einstellungen</button>
    <p>Tippe auf eine Entität, um ihr Symbol zu ändern.</p>
    <input type="search" data-filter="icons" placeholder="Entität suchen…" aria-label="Entität suchen">
    <div class="iconrows" data-filterlist="icons">${list.map((id) => `<button data-iconfor="${esc(id)}" data-find="${esc(`${nameOf(id, states)} ${id}`.toLowerCase())}"><ha-icon icon="${esc(iconFor(id, states[id]))}"></ha-icon><span><b>${esc(nameOf(id, states))}</b><small>${esc(id)}</small></span>${icons[id] ? "<em>geändert</em>" : ""}</button>`).join("")}</div><p class="nohit" hidden>Nichts gefunden.</p>
    ${Object.keys(icons).length ? `<button data-seticon="" data-id="*" class="danger">Alle auf Standard zurücksetzen</button>` : ""}`;
}
export function iconPicker(id, states, icons) {
  const now = iconFor(id, states[id]), e = esc(id);
  return `<div class="settings"><div class="iconnow"><ha-icon icon="${esc(now)}"></ha-icon><span><b>${esc(nameOf(id, states))}</b><small>${esc(now)}</small></span></div>
    ${icons[id] ? `<button data-seticon="" data-id="${e}">Standard-Symbol wiederherstellen</button>` : ""}
    <input type="search" data-filter="pick" placeholder="Symbol suchen, z. B. Lampe…" aria-label="Symbol suchen">
    <div data-filterlist="pick">${Object.entries(ICON_GROUPS).map(([title, list]) => `<div class="icongroup"><h4>${title}</h4><div class="icons">${list.map(([n, words]) => `<button data-seticon="mdi:${n}" data-id="${e}" data-find="${esc(`${n} ${words} ${title}`.toLowerCase())}" class="${now === `mdi:${n}` ? "active" : ""}" title="${esc(words.split(" ")[0])}" aria-label="${esc(words.split(" ")[0])}">${mdi(n)}</button>`).join("")}</div></div>`).join("")}</div><p class="nohit" hidden>Nichts gefunden. Versuch es mit dem mdi-Namen unten.</p>
    <label><span>Oder anderes Symbol eintragen (mdi-Name)</span><input data-iconname value="${icons[id] ? esc(icons[id]) : ""}" placeholder="z. B. mdi:flower-tulip"></label>
    <p class="ferr" hidden></p><button data-iconsave="${e}" class="primary">Eingetragenes Symbol übernehmen</button></div>`;
}
