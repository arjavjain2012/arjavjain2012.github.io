/* Gear-train section navigator.
   Eight meshing gears, one per section, sized by how much each section holds.
   Scrolling turns the train; the gear for the section being read lights up.
   Geometry comes from data/gear-layouts.js (generated, see EDITING_GUIDE.md).
   Three placements share one drawing routine: the inline strip under the hero,
   and the desktop / phone versions inside the full-screen menu opened by the
   hamburger button. Plain inline SVG, no libraries. */
(function () {
  "use strict";
  var LAY = window.GEAR_LAYOUTS;
  var stripHost = document.getElementById("gearStrip");
  var menu = document.getElementById("gearMenu");
  var toggle = document.getElementById("navToggle");
  if (!LAY || !stripHost || !menu || !toggle) return;

  var N_REF = 24;          // reference tooth count: keeps the N_REF / teeth ratio
  var DEG_PER_PX = 0.15;   // degrees the reference gear turns per scrolled pixel
  var reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  var SECTION_IDS = LAY.strip.gears.map(function (g) { return g.href.slice(1); });

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function f(x) { return (Math.round(x * 100) / 100).toString(); }

  /* Trapezoid-tooth outline: root r-1.25m to tip r+m, teeth span +-0.25 of the
     pitch at the root and +-0.12 at the tip (reference: gear_path() in the
     generator script). */
  function gearPath(n, r, m) {
    var ro = r + m, rr = r - 1.25 * m, a = 2 * Math.PI / n, pts = [];
    for (var k = 0; k < n; k++) {
      var c = k * a, set = [[rr, -0.25], [ro, -0.12], [ro, 0.12], [rr, 0.25]];
      for (var j = 0; j < 4; j++) {
        var t = c + set[j][1] * a;
        pts.push((set[j][0] * Math.cos(t)).toFixed(1) + " " + (set[j][0] * Math.sin(t)).toFixed(1));
      }
    }
    return "M" + pts.join(" L") + " Z";
  }

  function gearSVG(g, m) {
    var r = g.pitch_radius, i = g.index - 1, holes = "";
    for (var h = 0; h < 5; h++) {
      var ang = 2 * Math.PI * h / 5;
      holes += '<circle class="gn-hole" cx="' + (0.6 * r * Math.cos(ang)).toFixed(1) + '" cy="' +
        (0.6 * r * Math.sin(ang)).toFixed(1) + '" r="' + (0.14 * r).toFixed(1) + '"/>';
    }
    return '<g class="gn-gear" data-i="' + i + '" transform="translate(' + g.cx + " " + g.cy + ')">' +
      '<circle class="gn-hit" r="' + (r + m) + '"/>' +
      '<circle class="gn-pitch" r="' + r + '"/>' +
      '<g class="gn-rot" data-t="' + g.teeth + '" data-ph="' + g.phase_deg + '" data-spin="' + g.spin +
        '" transform="rotate(' + g.phase_deg + ')">' +
        '<path class="gn-body" d="' + gearPath(g.teeth, r, m) + '"/>' + holes +
        '<circle class="gn-hub" r="' + (0.2 * r).toFixed(1) + '"/>' +
      "</g>" +
      '<line class="gn-cross" x1="' + (-0.3 * r).toFixed(1) + '" y1="0" x2="' + (0.3 * r).toFixed(1) + '" y2="0"/>' +
      '<line class="gn-cross" x1="0" y1="' + (-0.3 * r).toFixed(1) + '" x2="0" y2="' + (0.3 * r).toFixed(1) + '"/>' +
    "</g>";
  }

  function balloon(i, x, y, R, fs) {
    return '<g class="gn-bal" data-i="' + i + '"><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + R + '"/>' +
      '<text x="' + f(x) + '" y="' + f(y + fs * 0.36) + '" text-anchor="middle" font-size="' + fs + '">' + (i + 1) + "</text></g>";
  }

  function labelHTML(g, style) {
    return '<a class="gn-label" href="' + esc(g.href) + '" data-i="' + (g.index - 1) + '" style="' + style + '">' +
      '<span class="gn-name">' + esc(g.label) + "</span>" +
      '<span class="gn-meta">Z=' + g.teeth + " · " + g.items + " ITEMS</span>" +
      '<span class="gn-tag"></span></a>';
  }

  /* One drawing. Strip and menu: a vertical leader from the rim ends in a
     balloon (above the train for gears above its mean y, otherwise below),
     the label sits to the right of the balloon. Mobile: the train is
     vertical, a horizontal leader runs to a balloon, label in a column at x=200. */
  function drawing(name, lay, opt) {
    var W = lay.width, H = lay.height, m = lay.module, gs = lay.gears, parts = [], labels = [];
    var pts = gs.map(function (g) { return g.cx + " " + g.cy; }).join(" L");
    parts.push('<path class="gn-line" d="M' + pts + '"/>');
    var meanY = gs.reduce(function (s, g) { return s + g.cy; }, 0) / gs.length;
    gs.forEach(function (g) { parts.push(gearSVG(g, m)); });
    gs.forEach(function (g) {
      var i = g.index - 1, r = g.pitch_radius + m, x, y, style;
      if (opt.vertical) {
        var bx = opt.balloonX;
        parts.push('<g class="gn-call" data-i="' + i + '"><line class="gn-lead" x1="' + f(g.cx + r) + '" y1="' + f(g.cy) +
          '" x2="' + f(bx - opt.R) + '" y2="' + f(g.cy) + '"/></g>');
        parts.push(balloon(i, bx, g.cy, opt.R, opt.fs));
        style = "top:" + f(g.cy) + "px";
      } else {
        var dir = g.cy < meanY ? -1 : 1;
        var ry = g.cy + dir * r;               // rim point
        y = ry + dir * (opt.L + opt.R);        // balloon centre
        x = g.cx;
        parts.push('<g class="gn-call" data-i="' + i + '"><line class="gn-lead" x1="' + f(x) + '" y1="' + f(ry) +
          '" x2="' + f(x) + '" y2="' + f(y - dir * opt.R) + '"/></g>');
        parts.push(balloon(i, x, y, opt.R, opt.fs));
        style = "left:" + f((x + opt.R + 8) / W * 100) + "%;top:" + f(y / H * 100) + "%";
      }
      labels.push(labelHTML(g, style));
    });
    var svgAttrs = opt.vertical
      ? 'width="' + W + '" height="' + H + '"'
      : "";
    return '<div class="gn-draw gn-d-' + name + '" style="' +
      (opt.vertical ? "height:" + H + "px" : "max-width:" + W + "px;aspect-ratio:" + W + "/" + H) + '">' +
      '<svg viewBox="0 0 ' + W + " " + H + '" ' + svgAttrs + ' aria-hidden="true" focusable="false">' + parts.join("") + "</svg>" +
      labels.join("") + "</div>";
  }

  /* ---------------- Build the three placements ---------------- */
  stripHost.innerHTML =
    '<div class="gn-strip-box">' +
      '<div class="gn-strip-head"><span class="gn-kicker">SECTION INDEX · DWG AJ-002</span>' +
      '<span class="gn-note">SCROLL TURNS THE TRAIN · GEAR SIZE = SECTION CONTENT</span></div>' +
      drawing("strip", LAY.strip, { L: 28, R: 11, fs: 10 }) +
    "</div>";

  function socialLink(sel, text) {
    var a = document.querySelector("#navSocial " + sel);
    if (!a) return "";
    var extra = a.getAttribute("target") ? ' target="' + esc(a.getAttribute("target")) + '" rel="noopener"' : "";
    return '<li><a href="' + esc(a.getAttribute("href")) + '"' + extra + ">" + text + "</a></li>";
  }
  menu.innerHTML =
    '<div class="gn-menu-inner">' +
      '<div class="gn-menu-head"><span class="gn-kicker">SECTION INDEX · DWG AJ-002</span>' +
      '<button class="gn-close" type="button" aria-label="Close menu">✕</button></div>' +
      '<nav class="gn-nav" aria-label="Sections">' +
        drawing("menu", LAY.menu, { L: 30, R: 13, fs: 12 }) +
        drawing("mobile", LAY.mobile, { vertical: true, R: 10, fs: 10, balloonX: 188 }) +
      "</nav>" +
      '<ul class="gn-links">' +
        '<li><a href="#top" data-top="1">↑ BACK TO TOP</a></li>' +
        '<li><a href="#about">ABOUT</a></li>' +
        socialLink('a[href^="mailto:"]', "EMAIL") +
        socialLink('a[href*="linkedin.com"]', "LINKEDIN") +
      "</ul>" +
    "</div>";

  /* ---------------- Scroll drives rotation ---------------- */
  var rots = Array.prototype.slice.call(document.querySelectorAll(".gn-rot")).map(function (el) {
    return {
      el: el,
      ph: parseFloat(el.getAttribute("data-ph")),
      spin: parseFloat(el.getAttribute("data-spin")),
      t: parseFloat(el.getAttribute("data-t"))
    };
  });
  var ticking = false;
  function paintRotation() {
    ticking = false;
    var y = window.pageYOffset || 0;
    var still = reduceMQ.matches;
    for (var k = 0; k < rots.length; k++) {
      var q = rots[k];
      // N_REF / teeth keeps neighbouring gears meshed: fewer teeth turn faster, the other way
      var a = q.ph + (still ? 0 : q.spin * y * DEG_PER_PX * N_REF / q.t);
      q.el.setAttribute("transform", "rotate(" + a.toFixed(2) + ")");
    }
  }
  function requestPaint() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(paintRotation); }
  }
  window.addEventListener("scroll", requestPaint, { passive: true });
  reduceMQ.addEventListener && reduceMQ.addEventListener("change", requestPaint);
  paintRotation();

  /* ---------------- Active section ---------------- */
  var active = 0, mode = "next";
  var inView = {};
  function paintActive() {
    var tag = mode === "next" ? "NEXT UP" : "YOU ARE HERE";
    Array.prototype.forEach.call(document.querySelectorAll(".gn-gear, .gn-bal, .gn-call, .gn-label"), function (el) {
      var on = parseInt(el.getAttribute("data-i"), 10) === active;
      el.classList.toggle("active", on);
      if (el.classList.contains("gn-label")) {
        if (on) el.setAttribute("aria-current", "location"); else el.removeAttribute("aria-current");
        el.querySelector(".gn-tag").textContent = on ? tag : "";
      }
    });
  }
  function pickActive() {
    var best = -1;
    SECTION_IDS.forEach(function (id, i) { if (inView[id]) best = i; });
    if (best >= 0) { active = best; mode = "here"; }
    else {
      var first = document.getElementById(SECTION_IDS[0]);
      if (first && first.getBoundingClientRect().top > 0) { active = 0; mode = "next"; }
    }
    paintActive();
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { inView[e.target.id] = e.isIntersecting; });
      pickActive();
    }, { rootMargin: "-35% 0px -35% 0px", threshold: 0 });
    SECTION_IDS.forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }
  paintActive();

  /* ---------------- Navigation ---------------- */
  function goTo(href) {
    var behavior = reduceMQ.matches ? "auto" : "smooth";
    if (href === "#top") { window.scrollTo({ top: 0, behavior: behavior }); return; }
    var t = document.getElementById(href.slice(1));
    if (t) t.scrollIntoView({ behavior: behavior, block: "start" });
    try { history.replaceState(null, "", href); } catch (e) {}
  }

  // Gears themselves are clickable too (the SVG is hidden from assistive tech;
  // the labels are the keyboard-reachable links).
  document.addEventListener("click", function (e) {
    var gear = e.target.closest && e.target.closest(".gn-gear, .gn-bal");
    if (!gear || !gear.closest(".gn-draw")) return;
    var g = LAY.strip.gears[parseInt(gear.getAttribute("data-i"), 10)];
    if (!g) return;
    if (!menu.hidden) closeMenu();
    goTo(g.href);
  });
  stripHost.addEventListener("click", function (e) {
    var a = e.target.closest("a.gn-label");
    if (a) { e.preventDefault(); goTo(a.getAttribute("href")); }
  });

  /* ---------------- The menu overlay ---------------- */
  var closeBtn = menu.querySelector(".gn-close");
  var covered = [document.querySelector("header.nav"), document.querySelector("main"), document.querySelector("footer")];
  function setInert(on) {
    covered.forEach(function (n) {
      if (!n) return;
      if (on) n.setAttribute("inert", ""); else n.removeAttribute("inert");
    });
  }
  menu.setAttribute("aria-label", "Section index");
  toggle.setAttribute("aria-haspopup", "dialog");
  toggle.setAttribute("aria-expanded", "false");

  function openMenu() {
    menu.hidden = false;
    document.documentElement.classList.add("gn-lock");
    setInert(true);
    toggle.setAttribute("aria-expanded", "true");
    paintRotation();
    closeBtn.focus();
  }
  function closeMenu() {
    menu.hidden = true;
    document.documentElement.classList.remove("gn-lock");
    setInert(false);
    toggle.setAttribute("aria-expanded", "false");
    toggle.focus({ preventScroll: true });
  }
  toggle.addEventListener("click", function () { menu.hidden ? openMenu() : closeMenu(); });
  closeBtn.addEventListener("click", function () { closeMenu(); });

  menu.addEventListener("click", function (e) {
    var a = e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href");
    if (href.charAt(0) === "#") {
      e.preventDefault();
      closeMenu();
      goTo(href);
    } else {
      closeMenu(); // mailto / LinkedIn: let the browser follow the link
    }
  });

  document.addEventListener("keydown", function (e) {
    if (menu.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeMenu(); return; }
    if (e.key !== "Tab") return;
    var list = Array.prototype.filter.call(
      menu.querySelectorAll("a[href], button:not([disabled])"),
      function (n) { return n.getClientRects().length > 0; }
    );
    if (!list.length) return;
    var first = list[0], last = list[list.length - 1];
    if (!menu.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
})();
