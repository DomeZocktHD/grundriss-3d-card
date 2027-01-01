// Ansicht für Smartlocks: animierter Riegel, Schieberegler zum Entriegeln
import { esc, isOpen } from "./model.js";
import { mdi } from "./dashboard.js";

export const LOCK_STATES = {
  locked: ["Verriegelt", "lock"], unlocked: ["Entriegelt", "lock-open-variant"], locking: ["Wird verriegelt", "lock-clock"], unlocking: ["Wird entriegelt", "lock-clock"],
  opening: ["Wird geöffnet", "lock-clock"], open: ["Falle geöffnet", "lock-open-variant"], jammed: ["Klemmt", "lock-alert"],
};
export const lockClass = (s) => (!s || ["unavailable", "unknown"].includes(s.state) ? "offline" : ["locking", "unlocking", "opening"].includes(s.state) ? `moving ${s.state}` : s.state);

// Viele Geräte melden Bediensperre oder Kindersicherung ebenfalls als "lock".
const CHILD_LOCK = /bedien(ungs)?sperre|tasten(feld)?sperre|ger(ä|ae|a)tesperre|display ?sperre|kinder(sicherung|sperre|schutz)|child[ _-]?(lock|protection|safety)|(^|[ ._-])(key|button|panel|control|operation|device|screen|ui)[ _-]?lock(?!ed)/i;
const APPLIANCE = ["climate", "humidifier", "fan", "vacuum", "lawn_mower", "water_heater", "media_player"];
export function isDoorLock(id, hass, plan, hide = {}) {
  if (!id.startsWith("lock.") || hide[id]) return false;
  // Im Editor einer Tür zugeordnet: auf jeden Fall ein Türschloss
  if (doorOf(id, plan)) return true;
  const entry = hass.entities?.[id];
  if (entry?.entity_category || entry?.hidden || CHILD_LOCK.test(`${id} ${hass.states[id]?.attributes.friendly_name || ""}`)) return false;
  // Gehört die Sperre zu einem Thermostat, Lüfter usw., ist es ebenfalls keine Tür
  return !(entry?.device_id && Object.values(hass.entities).some((e) => e.device_id === entry.device_id && APPLIANCE.includes(e.entity_id.split(".")[0])));
}

const doorOf = (id, plan) => plan?.floors.flatMap((f) => f.openings).find((o) => o.lock === id);
function battery(id, hass) {
  const direct = hass.states[id]?.attributes.battery_level;
  if (direct != null) return Number(direct);
  const device = hass.entities?.[id]?.device_id;
  const sensor = device && Object.values(hass.entities).find((e) => e.device_id === device && hass.states[e.entity_id]?.attributes.device_class === "battery" && e.entity_id.startsWith("sensor."));
  const n = sensor ? Number(hass.states[sensor.entity_id].state) : NaN;
  return Number.isNaN(n) ? null : n;
}

export function lockInfo(id, hass, plan) {
  const s = hass.states[id], door = doorOf(id, plan), contact = door?.entity && hass.states[door.entity], level = battery(id, hass);
  const since = s?.last_changed && new Date(s.last_changed);
  const today = since && since.toDateString() === new Date().toDateString();
  return {
    cls: lockClass(s), open: isOpen(contact), label: LOCK_STATES[s?.state]?.[0] || "Nicht erreichbar",
    sub: since && !Number.isNaN(+since) ? `seit ${today ? "" : `${since.toLocaleDateString("de-DE", { day: "numeric", month: "numeric" })} `}${since.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}` : "",
    chips: [contact && !["unavailable", "unknown"].includes(contact.state) ? `<span class="${isOpen(contact) ? "bad" : ""}">${mdi(isOpen(contact) ? "door-open" : "door-closed")} Tür ${isOpen(contact) ? "offen" : "zu"}</span>` : "", level != null ? `<span class="${level < 20 ? "bad" : ""}">${mdi(level < 20 ? "battery-alert-variant-outline" : "battery")} ${Math.round(level)} %</span>` : ""].join(""),
  };
}

export function lockView(id, hass, plan) {
  const s = hass.states[id], i = lockInfo(id, hass, plan), e = esc(id);
  return `<div class="lockhero ${i.cls}" data-lockid="${e}">
    <svg viewBox="0 0 320 250" aria-hidden="true">
      <rect class="door" x="18" y="14" width="214" height="222" rx="10"/><rect class="inset" x="38" y="34" width="174" height="76" rx="6"/><rect class="inset" x="38" y="172" width="174" height="46" rx="6"/>
      <rect class="frame" x="250" y="0" width="52" height="250" rx="6"/>
      ${[62, 141, 196].map((y) => `<rect class="hole" x="250" y="${y - 11}" width="34" height="22" rx="4"/><rect class="bolt" x="196" y="${y - 8}" width="52" height="16" rx="5"/>`).join("")}
      <rect class="cover" x="176" y="44" width="56" height="176" rx="0"/>
      <circle class="wave" cx="125" cy="141" r="58"/><circle class="wave w2" cx="125" cy="141" r="58"/>
      <circle class="body" cx="125" cy="141" r="58"/><circle class="track" cx="125" cy="141" r="48"/><circle class="arc" cx="125" cy="141" r="48" pathLength="100"/>
      <g class="knob"><circle cx="125" cy="141" r="33"/><rect x="118" y="112" width="14" height="58" rx="7"/></g>
    </svg>
    <div class="lstate"><b>${i.label}</b><small>${i.sub}</small></div><div class="lchips">${i.chips}</div>
    ${s?.attributes.code_format ? `<input class="lcode" type="password" inputmode="${s.attributes.code_format === "number" || /\\d/.test(s.attributes.code_format) ? "numeric" : "text"}" autocomplete="off" placeholder="Code" aria-label="Code">` : ""}
    <label class="slide"><span>Zum Entriegeln schieben</span><i>${mdi("chevron-double-right")}</i><input type="range" min="0" max="100" value="0" data-unlock="${e}" aria-label="Zum Entriegeln ganz nach rechts schieben"></label>
    <button class="lockbtn" data-lockact="lock" data-id="${e}">${mdi("lock")} Verriegeln</button>
    ${(s?.attributes.supported_features || 0) & 1 ? `<label class="slide latch"><span>Tür öffnen (Falle ziehen)</span><i>${mdi("door-open")}</i><input type="range" min="0" max="100" value="0" data-unlock="${e}" data-open="1" aria-label="Tür öffnen, ganz nach rechts schieben"></label>` : ""}
    <button class="lockmore" data-more="${e}">Alle Details</button>
  </div>`;
}

// Vorhandene Ansicht nur anpassen, damit sich der Riegel sichtbar bewegt
export function updateLock(el, id, hass, plan) {
  const i = lockInfo(id, hass, plan);
  el.className = `lockhero ${i.cls}${el.classList.contains("busy") && !i.cls.startsWith("moving") ? " busy" : ""}`;
  el.querySelector(".lstate b").textContent = i.label;
  el.querySelector(".lstate small").textContent = i.sub;
  const chips = el.querySelector(".lchips");
  if (chips.innerHTML !== i.chips) chips.innerHTML = i.chips;
}
