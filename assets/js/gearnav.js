/* Gear-train section navigator.
   Eight meshing gears, one per section, sized by how much each section holds.
   The train turns constantly (CSS animation, speed in proportion to 1/teeth so
   neighbouring gears stay meshed). Hovering a gear, its balloon or its label
   lights all three. Two placements share one drawing routine: the inline strip
   under the hero, and a floating window that opens when the cursor rests on the
   hamburger button (tap / Enter on touch and keyboard).
   Geometry comes from data/gear-layouts.js (generated, see EDITING_GUIDE.md).
   Plain inline SVG, no libraries. */
(function () {
  "use strict";
  var LAY = window.GEAR_LAYOUTS;
  var stripHost = document.getElementById("gearStrip");
  var pop = document.getElementById("gearPop");
  var toggle = document.getElementById("navToggle");
  if (!LAY || !stripHost || !pop || !toggle) return;

  var reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function f(x) { return (Math.round(x * 100) / 100).toString(); }

  /* Trapezoid-tooth outline: root r-1.25m to tip r+m, teeth span +-0.25 of the
     pitch at the root and +-0.12 at the tip (reference: gear_path() in
     tools/gear_nav_generate.py). */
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
    // --t / --ph / --dir drive the CSS spin: one turn takes --t seconds, so
    // angular speed is proportional to 1/teeth and neighbours turn opposite ways.
    return '<g class="gn-gear" data-i="' + i + '" transform="translate(' + g.cx + " " + g.cy + ')">' +
      '<circle class="gn-hit" r="' + (r + m) + '"/>' +
      '<circle class="gn-pitch" r="' + r + '"/>' +
      '<g class="gn-rot" style="--t:' + g.teeth + ";--ph:" + g.phase_deg + ";--dir:" + g.spin +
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
      '<span class="gn-name">' + esc(g.label) + "</span></a>";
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
    var svgAttrs = opt.vertical ? 'width="' + W + '" height="' + H + '"' : "";
    return '<div class="gn-draw gn-d-' + name + '" style="' +
      (opt.vertical ? "height:" + H + "px" : "max-width:" + W + "px;aspect-ratio:" + W + "/" + H) + '">' +
      '<svg viewBox="0 0 ' + W + " " + H + '" ' + svgAttrs + ' aria-hidden="true" focusable="false">' + parts.join("") + "</svg>" +
      labels.join("") + "</div>";
  }

  /* ---------------- Build the two placements ---------------- */
  stripHost.innerHTML = drawing("strip", LAY.strip, { L: 28, R: 11, fs: 10 });
  pop.innerHTML =
    '<nav class="gn-nav" aria-label="Sections">' +
      drawing("menu", LAY.menu, { L: 30, R: 13, fs: 12 }) +
      drawing("mobile", LAY.mobile, { vertical: true, R: 10, fs: 10, balloonX: 188 }) +
    "</nav>" +
    '<a class="gn-top" href="#top">\u2191 BACK TO TOP</a>';

  /* ---------------- Hover: gear, balloon, leader and label light together ---------------- */
  function setHover(el, on) {
    var d = el.closest(".gn-draw");
    if (!d) return;
    var i = el.getAttribute("data-i");
    Array.prototype.forEach.call(d.querySelectorAll('[data-i="' + i + '"]'), function (n) {
      n.classList.toggle("hov", on);
    });
  }
  [stripHost, pop].forEach(function (host) {
    host.addEventListener("mouseover", function (e) {
      var n = e.target.closest && e.target.closest("[data-i]"); if (n) setHover(n, true);
    });
    host.addEventListener("mouseout", function (e) {
      var n = e.target.closest && e.target.closest("[data-i]"); if (n) setHover(n, false);
    });
    host.addEventListener("focusin", function (e) {
      var n = e.target.closest && e.target.closest("[data-i]"); if (n) setHover(n, true);
    });
    host.addEventListener("focusout", function (e) {
      var n = e.target.closest && e.target.closest("[data-i]"); if (n) setHover(n, false);
    });
  });

  /* ---------------- Navigation ---------------- */
  function goTo(href) {
    var t = document.getElementById(href.slice(1));
    if (t) t.scrollIntoView({ behavior: reduceMQ.matches ? "auto" : "smooth", block: "start" });
    try { history.replaceState(null, "", href); } catch (e) {}
  }
  // Gears and balloons are clickable too (the SVG is hidden from assistive tech;
  // the labels are the keyboard-reachable links).
  document.addEventListener("click", function (e) {
    var node = e.target.closest && e.target.closest(".gn-gear, .gn-bal");
    if (node && node.closest(".gn-draw")) {
      var g = LAY.strip.gears[parseInt(node.getAttribute("data-i"), 10)];
      if (g) { closePop(); goTo(g.href); }
      return;
    }
    var up = e.target.closest && e.target.closest("a.gn-top");
    if (up) { e.preventDefault(); closePop(); window.scrollTo({ top: 0, behavior: reduceMQ.matches ? "auto" : "smooth" }); return; }
    var a = e.target.closest && e.target.closest("a.gn-label");
    if (a) { e.preventDefault(); closePop(); goTo(a.getAttribute("href")); return; }
    // tap / click outside the floating window dismisses it
    if (!pop.hidden && !pop.contains(e.target) && !toggle.contains(e.target)) closePop();
  });

  /* ---------------- Floating window on the hamburger ---------------- */
  var timer = null, pinned = false;
  toggle.setAttribute("aria-haspopup", "true");
  toggle.setAttribute("aria-controls", "gearPop");
  toggle.setAttribute("aria-expanded", "false");

  function openPop(byHover) {
    clearTimeout(timer);
    if (!pop.hidden) return;
    pop.hidden = false;
    pinned = !byHover;
    toggle.setAttribute("aria-expanded", "true");
  }
  function closePop(returnFocus) {
    clearTimeout(timer);
    if (pop.hidden) return;
    pop.hidden = true;
    pinned = false;
    toggle.setAttribute("aria-expanded", "false");
    if (returnFocus) toggle.focus({ preventScroll: true });
  }
  function scheduleClose() {
    if (pinned) return;
    clearTimeout(timer);
    timer = setTimeout(function () { closePop(); }, 250);
  }

  toggle.addEventListener("mouseenter", function () { openPop(true); });
  toggle.addEventListener("mouseleave", scheduleClose);
  pop.addEventListener("mouseenter", function () { clearTimeout(timer); });
  pop.addEventListener("mouseleave", scheduleClose);
  // A click (or tap, or Enter/Space) pins the window open; a second one closes it.
  toggle.addEventListener("click", function () {
    if (pop.hidden) openPop(false);
    else if (!pinned) pinned = true;
    else closePop();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !pop.hidden) { e.preventDefault(); closePop(true); }
  });
  // Keyboard: leaving the window (and the button) with Tab closes it.
  document.addEventListener("focusin", function (e) {
    if (!pop.hidden && !pop.contains(e.target) && !toggle.contains(e.target)) closePop();
  });
})();
