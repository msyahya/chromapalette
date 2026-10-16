// Site-wide configuration shared by all pages.
// Keep this small and free of user data — it is loaded by every page.
export const SITE = {
  name: "Chroma Palette",
  domain: "www.chromapalette.com",
  description:
    "Free, client-side color tools for designers: contrast checker, converter, shades, palette, and gradient generators.",
};

export const TOOLS = [
  { path: "/color-contrast-checker/", name: "Contrast Checker", short: "WCAG contrast ratios" },
  { path: "/hex-to-rgb/", name: "HEX / RGB / HSL Converter", short: "Instant conversion" },
  { path: "/color-shades-generator/", name: "Shades Generator", short: "Tint & shade ramps" },
  { path: "/color-palette-generator/", name: "Palette Generator", short: "Harmonious palettes" },
  { path: "/gradient-generator/", name: "Gradient Generator", short: "Copy-ready CSS" },
];
