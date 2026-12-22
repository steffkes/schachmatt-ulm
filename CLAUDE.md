# Schachmatt Ulm – Website

Nuxt 3 + Bulma 1. Gemeinsame Basis ist der [Competitions-Layer](https://github.com/steffkes/competitions-layer),
Anleitung in dessen README (Branch `competitions-template`).
Das Vorschaubild `public/og.jpg` nach den Vorgaben im README des Layers, Abschnitt „Vorschaubild“,
aber ohne Datums-Sticker (auch der Hero zeigt keinen) und mit dem Lobby-Sprint (Foto `540_Z7B_9874`, 2025) statt des Hero-Bilds.
Dev-Server nur über Docker: `docker compose up app` → 7000. Kein npm/node auf dem Host.

Der Wettkampf fand 2025 und 2026 statt, weitere Ausgaben gibt es nicht. Die Seite ist ein Rückblick.

## Grundregeln fürs Bauen

1. **Komponente vor Eigenbau.** Vor neuem Markup nachsehen, was es schon gibt: im Projekt, im Layer und in den
   Schwesterseiten (vor allem Eskalation Frankfurt). Passt etwas fast, um eine Prop erweitern statt kopieren.
2. **Bulma vor eigenem CSS.** Eigenes CSS nur, wo Bulma nichts hat, dann `scoped`. Akzentfarbe über
   `--bulma-primary` (in `app.vue`), nicht als fester Farbwert.
3. **Daten an einer Stelle.** Name, Ort, Datum und Kontakt stehen in `event.js`, Navigation, Hinweis und Partner
   in `app.config.ts`.
4. **Texte** folgen dem Styleguide `../../eskalation-frankfurt/styleguide-kommunikation.md`.

Jede neue Komponente beschreibt sich im Kommentar ganz oben: wofür sie da ist und welche Props sie nimmt.
