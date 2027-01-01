// Auswahlliste mit Suchfeld. Das <select> bleibt als Datenquelle erhalten, daher funktionieren
// alle vorhandenen change-Handler unverändert.
import { esc } from "./model.js";

const MAX = 120;
const clean = (o) => { const end = ` (${o.value})`; const t = o.textContent; return t.endsWith(end) ? t.slice(0, -end.length) : t; };

export function searchable(select) {
  if (select.dataset.combo) return;
  select.dataset.combo = "1";
  const host = select.closest("label") || select, title = host.querySelector?.("span")?.textContent || "Auswahl";
  const el = document.createElement("div");
  el.className = "combo";
  el.innerHTML = `<button type="button" class="cbtn" aria-haspopup="listbox" aria-expanded="false" aria-label="${esc(title)}"></button><div class="cbox" hidden><input type="search" placeholder="Suchen…" aria-label="${esc(title)} suchen" autocomplete="off"><div class="clist" role="listbox" aria-label="${esc(title)}"></div></div>`;
  host.after(el);
  select.hidden = true;
  const [btn, box] = el.children, input = box.querySelector("input"), list = box.querySelector(".clist");
  const label = () => { const o = select.selectedOptions[0]; btn.innerHTML = `<span>${esc(o ? clean(o) : "– keiner –")}</span><i></i>`; btn.title = select.value; };
  const fill = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    let html = "", group = null, hits = 0;
    for (const o of select.options) {
      if (words.length && !o.value) continue;
      const name = clean(o);
      if (!words.every((w) => `${name} ${o.value} ${o.parentElement.label || ""}`.toLowerCase().includes(w))) continue;
      if (++hits > MAX) continue;
      const g = o.parentElement.label || "";
      if (g !== group) { group = g; if (g) html += `<h6>${esc(g)}</h6>`; }
      html += `<button type="button" role="option" aria-selected="${o.selected}" class="${o.selected ? "active" : ""}" data-value="${esc(o.value)}"><b>${esc(name)}</b>${/^(entity:)?[a-z_]+\./.test(o.value) ? `<small>${esc(o.value.replace("entity:", ""))}</small>` : ""}</button>`;
    }
    list.innerHTML = html + (hits > MAX ? `<p>${hits - MAX} weitere, bitte genauer suchen.</p>` : "") || "<p>Nichts gefunden.</p>";
  };
  const open = (on) => {
    // Immer nur eine Liste offen
    if (on) el.getRootNode().querySelectorAll?.(".combo.open").forEach((c) => c !== el && c.querySelector(".cbtn").click());
    el.classList.toggle("open", on);
    box.hidden = !on;
    btn.setAttribute("aria-expanded", on);
    if (!on) return;
    input.value = "";
    fill();
    list.scrollTop = Math.max(0, (list.querySelector(".active")?.offsetTop || 0) - list.offsetTop - 60);
    input.focus({ preventScroll: true });
    box.scrollIntoView({ block: "nearest" });
  };
  const pick = (value) => {
    open(false);
    btn.focus({ preventScroll: true });
    if (value === select.value) return;
    select.value = value;
    label();
    select.dispatchEvent(new Event("change", { bubbles: true }));
  };
  btn.addEventListener("click", () => open(box.hidden));
  input.addEventListener("input", (e) => { e.stopPropagation(); fill(); });
  list.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) pick(b.dataset.value); });
  el.addEventListener("click", (e) => e.stopPropagation());
  el.addEventListener("change", (e) => e.stopPropagation());
  el.addEventListener("keydown", (e) => {
    const items = [...list.querySelectorAll("button")], at = items.indexOf(el.getRootNode().activeElement);
    if (e.key === "Escape" && !box.hidden) { open(false); btn.focus(); }
    else if (e.key === "ArrowDown" && !box.hidden) items[Math.min(items.length - 1, at + 1)]?.focus();
    else if (e.key === "ArrowUp" && !box.hidden) (at > 0 ? items[at - 1] : input).focus();
    else if (e.key === "Enter" && e.target === input) { if (input.value && items[0]) pick(items[0].dataset.value); }
    else return;
    e.preventDefault();
    e.stopPropagation();
  });
  label();
}
