# Chroma Palette

Free, client-side color utilities for designers. No accounts, no server processing — everything runs in your browser.

Live site: **https://chromapalette.com**

## Tools

- **Color Contrast Checker** — WCAG 2.2 contrast ratios (`/color-contrast-checker/`)
- **HEX / RGB / HSL Converter** — instant format conversion (`/hex-to-rgb/`)
- **Color Shades Generator** — tint/shade ramps (`/color-shades-generator/`)
- **Color Palette Generator** — harmonious palettes (`/color-palette-generator/`)
- **Gradient Generator** — copy-ready CSS gradients (`/gradient-generator/`)

## Stack

HTML5 + CSS3 + vanilla JavaScript (ES modules). No build step, no frameworks, no third-party runtime dependencies.

## Local development

Open any `index.html` directly, or serve the folder:

```bash
# Python
python -m http.server 8000

# or Node
npx serve .
```

Then visit `http://localhost:8000/`.

## Tests

The shared color engine has a dependency-free test page. Open `tests/color.test.html` in a browser (it prints pass/fail to the page and the console), or run the same assertions via Node:

```bash
node tests/color.test.mjs
```

## Deployment

Static deploy from a Git repository to Vercel. See `vercel.json` for headers and `PRD-Color-Tools-v2.md` (in the parent folder) for the full specification.

## License

Source code is provided as-is. See the site's Terms of Use and Privacy Policy for usage of the tools themselves.
