# 3D-Grundriss für Home Assistant

Dashboard-Karte (`custom:grundriss-3d-card`), ausgeliefert über den Home-Assistant-Marketplace (früher HACS) als eigenes Repository. Der Nutzer spricht Deutsch und ist kein Entwickler.

## Ablauf bei Änderungen
1. In `src/` ändern, `npm run demo` ausführen, `tests/*.py` laufen lassen, Screenshots ansehen.
2. Dem Nutzer `demo/demo.html` zum Ausprobieren geben. **Erst veröffentlichen, wenn er zugestimmt hat**: Ein Push auf `main` mit neuer Version erscheint als Update in seinem Home Assistant.
3. Version in `package.json` erhöhen, Abschnitt `## <version>` in `CHANGELOG.md` (deutsch, verständlich), `npm run build`, `dist/` mit einchecken, auf `main` pushen. `.github/workflows/release.yml` legt das Release an.

## Wichtig
- Das Repository ist öffentlich: keine echten Grundrisse, Namen, Entitäten oder Zugangsdaten einchecken.
- Grundriss und Einstellungen liegen in Home Assistant (`frontend/*_system_data`, Schlüssel `grundriss_3d` und `grundriss_3d_ui`). Das Format muss zu gespeicherten Plänen kompatibel bleiben (`normalize` in `src/model.js`).
- Bundle-Name und Repository-Name müssen gleich bleiben (`grundriss-3d-card`).
