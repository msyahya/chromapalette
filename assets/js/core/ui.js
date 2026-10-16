// Shared UI utilities (no color math here — see core/color.js).
// Loaded by every page. All functions are side-effect helpers for the DOM.

// Mobile nav disclosure toggle.
export function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

// Copy text to clipboard with a two-stage fallback chain + toast feedback.
// Returns a Promise<boolean> indicating success.
export async function copyText(text, buttonEl, { toast = true } = {}) {
  let ok = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch {
    ok = false;
  }

  if (!ok) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand("copy");
      ta.remove();
    } catch {
      ok = false;
    }
  }

  if (ok) {
    if (buttonEl) {
      const original = buttonEl.textContent;
      buttonEl.textContent = "Copied";
      announce("Copied to clipboard");
      setTimeout(() => {
        buttonEl.textContent = original;
      }, 1500);
    }
    if (toast) showToast("Copied to clipboard");
  } else {
    announce("Copy failed — please copy manually");
    if (toast) showToast("Copy failed", "error");
  }
  return ok;
}

// Announce a message through the shared polite live region.
export function announce(message) {
  let region = document.getElementById("live-region");
  if (!region) {
    region = document.createElement("div");
    region.id = "live-region";
    region.className = "live-region";
    region.setAttribute("aria-live", "polite");
    region.setAttribute("role", "status");
    document.body.appendChild(region);
  }
  // Clear then set so repeated identical messages still announce.
  region.textContent = "";
  requestAnimationFrame(() => {
    region.textContent = message;
  });
}

// Debounce a function (used for text inputs, ~150 ms).
export function debounce(fn, ms = 150) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

// URL-state helpers (see PRD §8.6 for the contract).
// readState returns URLSearchParams; validation is the caller's job.
export function readState() {
  return new URLSearchParams(window.location.search);
}

export function writeState(params) {
  const url = new URL(window.location.href);
  const qs = new URLSearchParams(params);
  url.search = qs.toString();
  window.history.replaceState(null, "", url);
}

// Shared page bootstrapping: set the active nav link and wire the nav toggle.
export function initPage(currentPath) {
  initNav();
  document.querySelectorAll('.nav a[href]').forEach((a) => {
    if (a.getAttribute("href") === currentPath) {
      a.setAttribute("aria-current", "page");
    }
  });
}

/* --------------------------------------------------------------------------
   Toast notification (bottom-right, auto-dismiss)
   -------------------------------------------------------------------------- */
let toastTimer = null;

export function showToast(message, type = "success") {
  let toast = document.getElementById("copy-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "copy-toast";
    toast.setAttribute("role", "status");
    toast.innerHTML =
      '<span class="material-symbols-outlined" id="toast-icon" aria-hidden="true">check_circle</span>' +
      '<span id="toast-text"></span>';
    document.body.appendChild(toast);
  }
  const icon = toast.querySelector("#toast-icon");
  const text = toast.querySelector("#toast-text");
  if (icon) icon.textContent = type === "error" ? "error" : "check_circle";
  if (icon) icon.style.color = type === "error" ? "#ff8a80" : "#66d19e";
  if (text) text.textContent = message;

  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 1800);
}

/* --------------------------------------------------------------------------
   Command palette (⌘K / Ctrl+K) — global tool switcher
   -------------------------------------------------------------------------- */
const CMD_ITEMS = [
  { label: "Contrast Checker", path: "/color-contrast-checker/", icon: "contrast", hint: "WCAG AA/AAA" },
  { label: "HEX / RGB / HSL Converter", path: "/hex-to-rgb/", icon: "swap_horiz", hint: "Convert formats" },
  { label: "Shades Generator", path: "/color-shades-generator/", icon: "gradient", hint: "Tint & shade ramp" },
  { label: "Palette Generator", path: "/color-palette-generator/", icon: "palette", hint: "Harmonious colors" },
  { label: "Gradient Generator", path: "/gradient-generator/", icon: "linear_scale", hint: "CSS gradients" },
  { label: "Browse Palettes", path: "/color-palettes/", icon: "grid_view", hint: "Curated 4-color" },
];

function buildCommandPalette() {
  if (document.getElementById("cmd-modal")) return;

  const modal = document.createElement("div");
  modal.id = "cmd-modal";
  modal.className = "cmd-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", "Command palette");
  modal.innerHTML = `
    <div class="cmd-box">
      <div class="cmd-box__search">
        <span class="material-symbols-outlined" aria-hidden="true">search</span>
        <input id="cmd-input" type="text" placeholder="Search tools…" autocomplete="off" aria-label="Search tools">
        <kbd>esc</kbd>
      </div>
      <div class="cmd-box__results" id="cmd-results"></div>
      <div class="cmd-box__foot">
        <span><kbd>↑</kbd><kbd>↓</kbd> navigate · <kbd>↵</kbd> open</span>
        <span id="cmd-count"></span>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const input = modal.querySelector("#cmd-input");
  const results = modal.querySelector("#cmd-results");
  const count = modal.querySelector("#cmd-count");
  let active = 0;
  let filtered = [...CMD_ITEMS];

  function render() {
    results.innerHTML = "";
    filtered.forEach((item, i) => {
      const el = document.createElement("a");
      el.className = "cmd-item" + (i === active ? " is-active" : "");
      el.href = item.path;
      el.innerHTML = `
        <span class="cmd-item__label">
          <span class="cmd-item__icon"><span class="material-symbols-outlined">${item.icon}</span></span>
          ${item.label}
        </span>
        <kbd>${item.hint}</kbd>
      `;
      el.addEventListener("mouseenter", () => { active = i; render(); });
      results.appendChild(el);
    });
    count.textContent = filtered.length ? `${filtered.length} tools` : "No matches";
  }

  function filter(q) {
    const needle = q.trim().toLowerCase();
    filtered = needle
      ? CMD_ITEMS.filter((it) =>
          (it.label + " " + it.hint).toLowerCase().includes(needle)
        )
      : [...CMD_ITEMS];
    active = 0;
    render();
  }

  input.addEventListener("input", () => filter(input.value));

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); active = (active + 1) % filtered.length; render(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); active = (active - 1 + filtered.length) % filtered.length; render(); }
    else if (e.key === "Enter" && filtered[active]) { e.preventDefault(); window.location.href = filtered[active].path; }
    else if (e.key === "Escape") { close(); }
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });

  function open() {
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    filter("");
    setTimeout(() => input.focus(), 10);
  }
  function close() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  // Global keyboard shortcut
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      modal.classList.contains("is-open") ? close() : open();
    }
  });

  render();
}

// Call once on any page to enable the ⌘K palette.
export function initCommandPalette() {
  buildCommandPalette();
}
