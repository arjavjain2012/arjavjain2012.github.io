/* Notebook pages (reading/*.html) do not load main.js, which expects the main
   page's sections. This is the small part they need: the theme toggle, with
   the same localStorage key, attribute and icons as main.js, so the choice is
   remembered across the main page and these pages. */
(function () {
  "use strict";
  var SUN_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
  var MOON_ICON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  var toggle = document.getElementById("themeToggle");
  if (toggle) {
    var current = function () {
      return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    };
    var paint = function () {
      var isLight = current() === "light";
      toggle.innerHTML = isLight ? MOON_ICON : SUN_ICON;
      toggle.title = isLight ? "Switch to dark theme" : "Switch to light theme";
    };
    paint();
    toggle.addEventListener("click", function () {
      var next = current() === "light" ? "dark" : "light";
      if (next === "light") document.documentElement.setAttribute("data-theme", "light");
      else document.documentElement.removeAttribute("data-theme");
      try { localStorage.setItem("theme", next); } catch (e) {}
      paint();
    });
  }
  var footer = document.getElementById("footerText");
  if (footer) footer.textContent = "© " + new Date().getFullYear() + " Arjav Jain";
})();
