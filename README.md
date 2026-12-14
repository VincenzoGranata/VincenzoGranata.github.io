# vincenzogranata.github.io

Personal portfolio of **Vincenzo Granata** — Software Engineer focused on IoT platforms, industrial integration and event-driven backends.

🔗 **Live:** https://vincenzogranata.github.io

## Stack

- Plain HTML, CSS and vanilla JavaScript — no build step, no framework
- Animated network background drawn on `<canvas>`
- Responsive layout, `prefers-reduced-motion` support, semantic markup
- Deployed with GitHub Pages via GitHub Actions

## Structure

```
.
├── index.html        # page content
├── styles.css        # design system & layout
├── main.js           # project data, typing effect, canvas background, scroll reveal
├── assets/           # images
└── .github/workflows/pages.yml
```

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

Projects are listed in the `PROJECTS` array in `main.js`.

## License

Code: MIT. Personal images and text: all rights reserved.
