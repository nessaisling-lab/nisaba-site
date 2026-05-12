# nisaba-site

Landing page for **Nisaba Capital Charting** — financial astrology terminal · native Rust desktop.

Static HTML/CSS site. Hosted on GitHub Pages. Mirrors the v13.2 pitch deck design language, adapted for single-page scroll.

## What's here

```
index.html               — single-page landing
assets/
  css/style.css          — all styling (~600 lines)
  screenshots/           — product screenshots from the v98 silent recording
```

## Sections

1. **Hero** — brand, tagline, hedged Morgan quote, primary CTA
2. **Lineage** — Morgan / Gann / McWhirter / Bradley / Crawford verified table
3. **Product walkthrough** — Universe / Overview / Astrology / Notifications screenshots with captions
4. **Proof** — +37.06% ROI paper-trail screenshot + claim detail
5. **Architecture** — Rendering / Astronomy / Data stack cards + numeric stat grid
6. **Download** — links to GitHub Releases on the code repo
7. **Footer** — author, repo link, Nisaba etymology note

## Local preview

```powershell
# Just open index.html in a browser — no build step.
start index.html
```

For a local HTTP server (so OG meta tags etc resolve cleanly):
```powershell
python -m http.server 8080
# then visit http://localhost:8080/
```

## Deploy

GitHub Pages auto-deploys from the `master` branch root on every push. Live URL after Pages is enabled:

- `https://nessaisling-lab.github.io/nisaba-site/`
- (optional custom domain later, e.g. `nisaba.charting` if registered)

## Related repos

- **Code repo**: [`nisaba-capital-charting`](https://github.com/nessaisling-lab/nisaba-capital-charting) — the Rust engine + dashboard binary
- **Installer**: latest release at `nisaba-capital-charting/releases`

## License

Marketing copy and design assets are © 2026 Aisling Leiva. The product itself (Nisaba Engine, Nisaba Terminal) is licensed separately — see the code repo.
