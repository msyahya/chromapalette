// Shared palette-collection helpers: localStorage-backed likes/saves + filtering.
// Color Hunt-style personal collection, no account required (PRD §12 "privacy":
// everything stays on-device).

const STORE_KEY = "ct.liked-palettes";

// Load liked palette IDs from localStorage. Returns an array of ids.
export function getLikedIds() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function saveLikedIds(ids) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(ids));
  } catch {
    // Storage full/blocked — fail silently; the UI treats likes as best-effort.
  }
}

// Toggle a palette like. Returns the new state (true = now liked).
export function toggleLike(id) {
  const ids = getLikedIds();
  const idx = ids.indexOf(id);
  if (idx >= 0) {
    ids.splice(idx, 1);
    saveLikedIds(ids);
    return false;
  }
  ids.push(id);
  saveLikedIds(ids);
  return true;
}

export function isLiked(id) {
  return getLikedIds().includes(id);
}

// Filter palettes by active tags (AND across selected tags is too strict for a
// browse UI; use OR so selecting "blue" + "minimalist" shows anything with either).
export function filterPalettes(palettes, activeTags) {
  if (!activeTags.length) return palettes;
  const set = new Set(activeTags);
  return palettes.filter((p) => p.tags.some((t) => set.has(t)));
}

// Sort palettes. modes: popular, new, random.
export function sortPalettes(palettes, mode) {
  const arr = [...palettes];
  if (mode === "new") {
    return arr.sort((a, b) => (a.added < b.added ? 1 : a.added > b.added ? -1 : 0));
  }
  if (mode === "random") {
    return arr.sort(() => Math.random() - 0.5);
  }
  // "popular" default: seeded likes desc, tie-break by name.
  return arr.sort((a, b) => (b.likes - a.likes) || a.name.localeCompare(b.name));
}

// Build the shareable URL for a palette detail page.
export function paletteUrl(id) {
  return `/color-palettes/detail.html?p=${encodeURIComponent(id)}`;
}
