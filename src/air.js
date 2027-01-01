// Anzeige von Temperatur und Luftfeuchtigkeit: farbige Symbole und Ring-Anzeigen
import { hasWalls } from "./model.js";

const num = (v, digits) => v.toLocaleString("de-DE", { maximumFractionDigits: digits });

// Einstufung: drinnen nach üblichem Wohlfühlbereich, draußen nur grob nach Temperatur
export function rateTemp(v, room, hass) {
  const f = hass.config?.unit_system?.temperature === "°F", c = f ? (v - 32) / 1.8 : v;
  const inside = hasWalls(room) && room.kind !== "garage";
  const [cold, cool, warm, hot] = inside ? [16, 19, 24.5, 27] : [0, 8, 25, 31];
  return c < cold ? ["cold", inside ? "Kalt" : "Frostig"] : c < cool ? ["cool", "Kühl"] : c <= warm ? ["good", "Angenehm"] : c <= hot ? ["warm", "Warm"] : ["hot", "Heiß"];
}
export function rateHum(v, room) {
  if (!hasWalls(room)) return ["wet0", "Luftfeuchte"];
  return v < 30 ? ["dry", "Sehr trocken"] : v < 40 ? ["dryish", "Trocken"] : v <= 60 ? ["fresh", "Ideal"] : v <= 70 ? ["humid", "Feucht"] : ["wet", "Zu feucht"];
}
const thermo = (v) => `mdi:thermometer${v === "cold" ? "-low" : v === "hot" || v === "warm" ? "-high" : ""}`;

// Kompakt für die Raumschilder im Haus
export function airChips(air, room, hass) {
  const out = [];
  if (air.temp != null) { const [cls, text] = rateTemp(air.temp, room, hass); out.push(`<em class="air ${cls}" title="Temperatur: ${text}"><ha-icon icon="${thermo(cls)}"></ha-icon>${num(Math.round(air.temp), 0)}°</em>`); }
  if (air.hum != null) { const [cls, text] = rateHum(air.hum, room); out.push(`<em class="air ${cls}" title="Luftfeuchtigkeit: ${text}"><ha-icon icon="mdi:water-percent"></ha-icon>${num(Math.round(air.hum), 0)}%</em>`); }
  return out.join("");
}

// Ring-Anzeigen für die Raumseite
// edit: mit Augen-Knöpfen; ausgeblendete Ringe bleiben dann blass sichtbar
export function airGauges(air, room, hass, edit = false) {
  const off = (k) => room.ents?.[`@${k}`] === false;
  const eye = (k, name) => (edit ? `<button class="eye" data-vis="@${k}" aria-pressed="${!off(k)}" aria-label="${name} ${off(k) ? "einblenden" : "ausblenden"}"><ha-icon icon="mdi:eye${off(k) ? "-off" : ""}"></ha-icon></button>` : "");
  const f = hass.config?.unit_system?.temperature === "°F", outside = !hasWalls(room);
  const ring = (k, name, cls, part, icon, value, unit, text) => `<div class="gauge ${cls} ${off(k) ? "hid" : ""}"><svg viewBox="0 0 60 60" aria-hidden="true"><circle class="gt" cx="30" cy="30" r="25" pathLength="100"/><circle class="gv" cx="30" cy="30" r="25" pathLength="100" style="stroke-dasharray:${(Math.max(0.02, Math.min(1, part)) * 75).toFixed(1)} 100"/></svg><ha-icon icon="${icon}"></ha-icon><span><b>${value}<i>${unit}</i></b><small>${text}</small></span>${eye(k, name)}</div>`;
  let html = "";
  if (air.temp != null && (edit || !off("temp"))) {
    const [cls, text] = rateTemp(air.temp, room, hass), c = f ? (air.temp - 32) / 1.8 : air.temp, [lo, hi] = outside ? [-15, 40] : [10, 32];
    html += ring("temp", "Temperatur", cls, (c - lo) / (hi - lo), thermo(cls), num(air.temp, 1), f ? " °F" : " °C", text);
  }
  if (air.hum != null && (edit || !off("hum"))) { const [cls, text] = rateHum(air.hum, room); html += ring("hum", "Luftfeuchtigkeit", cls, air.hum / 100, "mdi:water-percent", num(air.hum, 0), " %", text); }
  return html;
}
