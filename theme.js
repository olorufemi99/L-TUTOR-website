// L-TUTOR theme picker: Light Theme / Dark Theme / Device Default
(function () {
  const STORAGE_KEY = "theme";
  const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const getSavedTheme = () => localStorage.getItem(STORAGE_KEY) || "light";
  let currentTheme = getSavedTheme();

  function isDark(theme) {
    return theme === "dark" || (theme === "system" && !!(media && media.matches));
  }
  function updateBrowserThemeColor(dark) {
    let meta = document.getElementById("ltThemeColor");
    if (!meta) {
      meta = document.createElement("meta"); meta.id = "ltThemeColor";
      meta.name = "theme-color"; document.head.appendChild(meta);
    }
    meta.setAttribute("content", dark ? "#11131a" : "#ffffff");
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  }
  function apply(theme, persist) {
    currentTheme = ["light", "dark", "system"].includes(theme) ? theme : "light";
    if (persist !== false) localStorage.setItem(STORAGE_KEY, currentTheme);
    const dark = isDark(currentTheme);
    document.documentElement.classList.toggle("dark-mode", dark);
    if (document.body) document.body.classList.toggle("dark-mode", dark);
    updateBrowserThemeColor(dark);
    updateButton();
    updateMenuSelection();
  }
  window.applyTheme = function (value) {
    if (value === true) return apply("dark");
    if (value === false) return apply("light");
    return apply(localStorage.getItem(STORAGE_KEY) || "light", false);
  };
  window.toggleTheme = function () {
    apply(isDark(currentTheme) ? "light" : "dark");
  };
  function createPicker() {
    if (document.getElementById("ltThemePicker")) return;
    const wrap = document.createElement("div");
    wrap.id = "ltThemePicker";
    wrap.className = "lt-theme-picker";
    wrap.innerHTML = `
      <button id="ltThemeToggle" class="lt-theme-toggle" type="button" aria-label="Choose theme" aria-expanded="false" title="Theme options"><i class="fa-solid fa-moon"></i></button>
      <div class="lt-theme-menu" id="ltThemeMenu" role="menu" aria-label="Theme options" hidden>
        <button type="button" role="menuitemradio" data-theme-choice="light"><i class="fa-solid fa-sun"></i><span>Light Theme</span><i class="lt-theme-check fa-solid fa-check"></i></button>
        <button type="button" role="menuitemradio" data-theme-choice="dark"><i class="fa-solid fa-moon"></i><span>Dark Theme</span><i class="lt-theme-check fa-solid fa-check"></i></button>
        <button type="button" role="menuitemradio" data-theme-choice="system"><i class="fa-solid fa-circle-half-stroke"></i><span>Device Default</span><i class="lt-theme-check fa-solid fa-check"></i></button>
      </div>`;
    document.body.appendChild(wrap);
    const toggle = wrap.querySelector("#ltThemeToggle"), menu = wrap.querySelector("#ltThemeMenu");
    toggle.addEventListener("click", function (event) {
      event.stopPropagation();
      const open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("[data-theme-choice]").forEach(button => button.addEventListener("click", function () {
      apply(button.dataset.themeChoice);
      menu.hidden = true; toggle.setAttribute("aria-expanded", "false");
    }));
    document.addEventListener("click", function (event) {
      if (!wrap.contains(event.target)) { menu.hidden = true; toggle.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") { menu.hidden = true; toggle.setAttribute("aria-expanded", "false"); }
    });
    updateButton(); updateMenuSelection();
  }
  function updateButton() {
    const button = document.getElementById("ltThemeToggle"); if (!button) return;
    button.innerHTML = isDark(currentTheme) ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    button.title = "Theme options";
  }
  function updateMenuSelection() {
    document.querySelectorAll("[data-theme-choice]").forEach(button => {
      const active = button.dataset.themeChoice === currentTheme;
      button.setAttribute("aria-checked", String(active));
      const check = button.querySelector(".lt-theme-check"); if (check) check.style.visibility = active ? "visible" : "hidden";
    });
  }
  if (media && media.addEventListener) media.addEventListener("change", () => { if (currentTheme === "system") apply("system", false); });
  document.addEventListener("DOMContentLoaded", function () { apply(currentTheme, false); createPicker(); });
  // Apply early to avoid a flash of the wrong theme.
  const earlyDark = isDark(currentTheme);
  document.documentElement.classList.toggle("dark-mode", earlyDark);
})();
