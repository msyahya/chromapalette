// Dependency-free unit tests for the core color engine (PRD §15.2).
// Runs in Node: `node tests/color.test.mjs`

import {
  parseHex, isValidHex, toHex, rgbToHsl, hslToRgb,
  parseRgbString, parseHslString, relativeLuminance, contrastRatio,
  readableTextColor, mix, rgbToLab, deltaE76, colorDistance,
} from "../assets/js/core/color.js";

let pass = 0, fail = 0;
const failures = [];

function check(name, actual, expected) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a === e) {
    pass++;
  } else {
    fail++;
    failures.push(`${name}: got ${a}, expected ${e}`);
  }
}

function approx(name, actual, expected, eps = 0.001) {
  if (Math.abs(actual - expected) <= eps) {
    pass++;
  } else {
    fail++;
    failures.push(`${name}: got ${actual}, expected ${expected}`);
  }
}

// --- HEX parsing ---
check("parseHex #abc", parseHex("#abc"), { r: 170, g: 187, b: 204 });
check("parseHex no #", parseHex("264653"), { r: 38, g: 70, b: 83 });
check("parseHex case-insensitive", parseHex("a1B2C3"), { r: 161, g: 178, b: 195 });
check("parseHex invalid", parseHex("zzz"), null);
check("parseHex short invalid", parseHex("12"), null);
check("parseHex empty", parseHex(""), null);
check("isValidHex true", isValidHex("#fff"), true);
check("isValidHex false", isValidHex("notacolor"), false);

// --- toHex ---
check("toHex basic", toHex({ r: 38, g: 70, b: 83 }), "#264653");
check("toHex clamps", toHex({ r: 300, g: -5, b: 128 }), "#FF0080");

// --- RGB <-> HSL round trips ---
const samples = [
  { r: 0, g: 0, b: 0 },       // black
  { r: 255, g: 255, b: 255 }, // white
  { r: 128, g: 128, b: 128 }, // gray
  { r: 255, g: 0, b: 0 },     // red
  { r: 38, g: 70, b: 83 },    // #264653
];
for (const c of samples) {
  const hsl = rgbToHsl(c);
  const back = hslToRgb(hsl);
  const ok = Math.abs(back.r - c.r) <= 1 && Math.abs(back.g - c.g) <= 1 && Math.abs(back.b - c.b) <= 1;
  check(`round-trip ${toHex(c)}`, ok, true);
}
check("rgbToHsl red", rgbToHsl({ r: 255, g: 0, b: 0 }), { h: 0, s: 100, l: 50 });
// 128/255 = 0.50196, so l ≈ 50.2 (true mid-gray 127.5 is not representable as an integer channel)
check("rgbToHsl gray s=0", rgbToHsl({ r: 128, g: 128, b: 128 }).s, 0);

// --- String parsing ---
check("parseRgbString rgb()", parseRgbString("rgb(38, 70, 83)"), { r: 38, g: 70, b: 83 });
check("parseRgbString spaces", parseRgbString("38 70 83"), { r: 38, g: 70, b: 83 });
check("parseRgbString commas", parseRgbString("38,70,83"), { r: 38, g: 70, b: 83 });
check("parseRgbString rgba()", parseRgbString("rgba(38,70,83,1)"), { r: 38, g: 70, b: 83 });
check("parseRgbString out of range", parseRgbString("300,0,0"), null);
check("parseRgbString invalid", parseRgbString("hello"), null);
check("parseHslString hsl()", parseHslString("hsl(193, 37%, 24%)"), { h: 193, s: 37, l: 24 });
check("parseHslString invalid", parseHslString("hsl(foo)"), null);

// --- WCAG contrast (reference pairs from §8.5) ---
approx("contrast black/white", contrastRatio({ r: 0, g: 0, b: 0 }, { r: 255, g: 255, b: 255 }), 21, 0.01);
approx("contrast #767676/white", contrastRatio({ r: 118, g: 118, b: 118 }, { r: 255, g: 255, b: 255 }), 4.54, 0.01);
check("contrast NaN -> null", contrastRatio(null, { r: 255, g: 255, b: 255 }), null);
check("contrast equal -> 1", contrastRatio({ r: 0, g: 0, b: 0 }, { r: 0, g: 0, b: 0 }), 1);

// --- readableTextColor ---
check("readableTextColor on white -> black", readableTextColor({ r: 255, g: 255, b: 255 }), "#000000");
check("readableTextColor on black -> white", readableTextColor({ r: 0, g: 0, b: 0 }), "#FFFFFF");

// --- mix ---
check("mix 50%", mix({ r: 0, g: 0, b: 0 }, { r: 255, g: 255, b: 255 }, 0.5), { r: 128, g: 128, b: 128 });

// --- ΔE76 (duplicate detection) ---
check("colorDistance identical -> 0", Math.round(colorDistance({ r: 0, g: 0, b: 0 }, { r: 0, g: 0, b: 0 })), 0);
check("colorDistance black/white large", colorDistance({ r: 0, g: 0, b: 0 }, { r: 255, g: 255, b: 255 }) > 80, true);

console.log(`\n${pass} passed, ${fail} failed`);
if (failures.length) {
  console.log("\nFailures:");
  for (const f of failures) console.log("  - " + f);
  process.exit(1);
} else {
  console.log("All color engine tests passed.\n");
}
