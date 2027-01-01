// Kopfzeile, Uhr, Wetter, Anwesenheit, Termine, Sicherheit und Aktionskacheln
import { esc, domainOf } from "./model.js";

const WEATHER = {
  "clear-night": ["Klare Nacht", "night"], cloudy: ["Bewölkt", "cloudy"], exceptional: ["Unwetter", "cloudy-alert"], fog: ["Nebel", "fog"],
  hail: ["Hagel", "hail"], lightning: ["Gewitter", "lightning"], "lightning-rainy": ["Gewitterregen", "lightning-rainy"], partlycloudy: ["Teils bewölkt", "partly-cloudy"],
  pouring: ["Starkregen", "pouring"], rainy: ["Regen", "rainy"], snowy: ["Schnee", "snowy"], "snowy-rainy": ["Schneeregen", "snowy-rainy"],
  sunny: ["Sonnig", "sunny"], windy: ["Windig", "windy"], "windy-variant": ["Windig", "windy-variant"],
};
export const mdi = (name) => `<ha-icon icon="${esc(name.includes(":") ? name : `mdi:${name}`)}"></ha-icon>`;
const weatherIcon = (c) => mdi(`weather-${WEATHER[c]?.[1] || "cloudy"}`);
const deg = (v) => (v == null ? "–" : `${Math.round(v)}°`);
export const time = (d) => d.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" });
export const dayLabel = (d) => {
  const diff = Math.round((new Date(d).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 86400000);
  return diff <= 0 ? "Heute" : diff === 1 ? "Morgen" : d.toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "numeric" });
};

export class Dashboard {
  constructor(host, config, onChange) {
    this.el = host;
    this.config = config;
    this.onChange = onChange;
    this.ui = { hide: {}, actions: null };
    this.isDoorLock = () => true;
    this.forecast = [];
    this.events = [];
    this.actions = [];
    this.summary = { rooms: 0, lit: 0, open: 0 };
  }

  set(name, html) {
    const el = this.el.querySelector(`.${name}`);
    if (el.dataset.html !== html) { el.innerHTML = html; el.dataset.html = html; }
    el.hidden = !html;
  }

  start() {
    this.stop();
    this.clock = setInterval(() => this.tick(), 1000);
    this.calendarTimer = setInterval(() => this.loadCalendar(), 900000);
    this.running = true;
    if (this.hass) { this.tick(); this.subscribeForecast(); this.loadCalendar(); }
  }

  stop() {
    this.running = false;
    clearInterval(this.clock);
    clearInterval(this.calendarTimer);
    this.unsub?.then((fn) => fn()).catch(() => {});
    this.unsub = this.forecastFor = null;
  }

  ids(domain) { return Object.keys(this.hass.states).filter((id) => domainOf(id) === domain).sort(); }
  get weatherId() { return this.config.weather_entity || this.ids("weather")[0]; }

  update(hass, summary) {
    const first = !this.hass;
    this.hass = hass;
    if (summary) this.summary = summary;
    this.tick();
    this.renderWeather();
    this.renderPresence();
    this.renderEvent();
    this.renderSafety();
    this.renderActions();
    if (this.running) {
      this.subscribeForecast();
      if (first) this.loadCalendar();
    }
  }

  tick() {
    if (!this.hass) return;
    const now = new Date(), h = now.getHours();
    const greet = h < 5 ? "Gute Nacht" : h < 11 ? "Guten Morgen" : h < 18 ? "Hallo" : "Guten Abend";
    const name = this.hass.user?.name?.split(" ")[0];
    const { rooms, lit } = this.summary;
    const text = (sel, value) => { const el = this.el.querySelector(sel); if (el.textContent !== value) el.textContent = value; };
    text(".time", time(now));
    text(".greet-title", name ? `${greet}, ${name}` : greet);
    text(".greet-sub", `${now.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })}${rooms ? ` · Licht in ${lit} von ${rooms} Räumen` : ""}`);
  }

  async subscribeForecast() {
    const id = this.weatherId, state = id && this.hass.states[id];
    if (!state || this.forecastFor === id || !this.hass.connection?.subscribeMessage) return;
    this.unsub?.then((fn) => fn()).catch(() => {});
    this.forecastFor = id;
    const features = state.attributes.supported_features || 0;
    this.forecastType = features & 1 ? "daily" : features & 4 ? "twice_daily" : "hourly";
    try {
      this.unsub = this.hass.connection.subscribeMessage((msg) => { this.forecast = msg.forecast || []; this.renderWeather(); },
        { type: "weather/subscribe_forecast", forecast_type: this.forecastType, entity_id: id });
      await this.unsub;
    } catch { this.unsub = null; }
  }

  renderWeather() {
    const id = this.weatherId, s = id && this.hass.states[id];
    if (!s) return this.set("weather", "");
    const label = (f) => {
      const d = new Date(f.datetime);
      return this.forecastType === "hourly" ? time(d) : d.toLocaleDateString("de-DE", { weekday: "short" }).replace(".", "");
    };
    const today = new Date().toDateString();
    const days = this.forecast.filter((f) => f.is_daytime !== false && (this.forecastType === "hourly" || new Date(f.datetime).toDateString() !== today)).slice(0, 4);
    this.set("weather", `<button class="now" data-more="${esc(id)}">${weatherIcon(s.state)}<b>${deg(s.attributes.temperature)}</b><small>${esc(WEATHER[s.state]?.[0] || s.state)}</small></button>
      ${days.map((f) => `<div class="day"><span>${esc(label(f))}</span>${weatherIcon(f.condition)}<b>${deg(f.temperature)}</b></div>`).join("")}`);
  }

  renderPresence() {
    const ids = (this.config.persons || this.ids("person")).filter((id) => this.hass.states[id] && !this.ui.hide[id]);
    this.set("presence", ids.map((id) => {
      const s = this.hass.states[id], a = s.attributes, name = a.friendly_name || id, home = s.state === "home";
      const where = home ? "Zuhause" : s.state === "not_home" ? "Unterwegs" : ["unknown", "unavailable"].includes(s.state) ? "Unbekannt" : s.state;
      const face = a.entity_picture ? `<img src="${esc(a.entity_picture)}" alt="">` : `<i>${esc(name[0].toUpperCase())}</i>`;
      return `<button class="person ${home ? "home" : ""}" data-more="${esc(id)}">${face}<span>${esc(name)}<small>${esc(where)}</small></span></button>`;
    }).join(""));
  }

  async loadCalendar() {
    const ids = this.config.calendars || this.ids("calendar");
    if (!ids.length || !this.hass.callApi) return;
    const start = new Date(), end = new Date(Date.now() + 7 * 86400000);
    const results = await Promise.all(ids.map((id) => this.hass.callApi("GET", `calendars/${id}?start=${start.toISOString()}&end=${end.toISOString()}`).catch(() => null)));
    this.calendarError = results.every((r) => r === null);
    this.events = results.flatMap((r) => r || []).map((e) => ({ title: e.summary, allDay: !e.start.dateTime, start: new Date(e.start.dateTime || `${e.start.date}T00:00:00`) })).sort((a, b) => a.start - b.start);
    this.renderEvent();
    this.onChange();
  }

  renderEvent() {
    const has = (this.config.calendars || this.ids("calendar")).length;
    const e = this.events[0];
    const title = e ? e.title : this.calendarError ? "Kalender nicht erreichbar" : "Keine Termine";
    const sub = e ? `${dayLabel(e.start)}${e.allDay ? "" : ` ${time(e.start)}`}${this.events.length > 1 ? `, ${this.events.length - 1} weitere` : ""}` : "Nächste 7 Tage";
    this.set("tile-event", has ? `${mdi("calendar-blank")}<span><b>${esc(title)}</b><small>${esc(sub)}</small></span>` : "");
  }

  renderSafety() {
    const n = this.summary.open, locks = this.ids("lock").filter((id) => this.isDoorLock(id));
    const unlocked = locks.filter((id) => this.hass.states[id].state !== "locked");
    const sub = locks.length ? (unlocked.length === 1 ? `${this.hass.states[unlocked[0]].attributes.friendly_name || "Schloss"} entriegelt` : unlocked.length ? `${unlocked.length} Schlösser entriegelt` : locks.length === 1 ? `${this.hass.states[locks[0]].attributes.friendly_name || "Haustür"} verriegelt` : "Alle Schlösser verriegelt") : n ? "Bitte prüfen" : "Alles in Ordnung";
    const el = this.el.querySelector(".tile-safe");
    el.classList.toggle("warn", n > 0 || unlocked.length > 0);
    this.set("tile-safe", `${mdi(n ? "window-open-variant" : "shield-check-outline")}<span><b>${n ? `${n} Fenster/Tür${n === 1 ? "" : "en"} offen` : "Alles geschlossen"}</b><small>${sub}</small></span>`);
  }

  // Eigene Kacheln, sonst YAML-Konfiguration, sonst Szenen; ohne Szenen zwei eingebaute
  actionList() {
    if (this.ui.actions) return this.ui.actions;
    if (this.config.actions) return this.config.actions;
    const list = (this.config.scenes || this.ids("scene").slice(0, 5)).map((entity) => ({ entity }));
    return list.length ? list : [{ name: "Alles aus", subtitle: "Licht und Musik", icon: "power", builtin: "alloff" }, { name: "Alle Lichter an", subtitle: "Ganzes Haus", icon: "lightbulb-group", builtin: "allon" }];
  }

  renderActions() {
    this.actions = this.actionList().filter((a) => !a.off && (a.builtin || a.snapshot || this.hass.states[a.entity]));
    const guess = (name) => /morgen/i.test(name) ? "white-balance-sunny" : /nacht|schlaf/i.test(name) ? "weather-night" : /film|kino|tv/i.test(name) ? "movie-open-outline" : /gehe|weg|\baus\b/i.test(name) ? "logout" : /home|hause|komme/i.test(name) ? "home-import-outline" : "palette-outline";
    this.set("quick", this.actions.map((a, i) => {
      const name = a.name || this.hass.states[a.entity].attributes.friendly_name || a.entity;
      const sub = a.subtitle || (a.snapshot ? "Eigene Szene" : a.builtin ? "" : { scene: "Szene", script: "Skript", automation: "Automation", button: "Taste", input_button: "Taste" }[domainOf(a.entity)] || "Umschalten");
      return `<button class="action" data-act="${i}">${mdi(a.icon || guess(name))}<span><b>${esc(name)}</b><small>${esc(sub)}</small></span></button>`;
    }).join(""));
  }
}
