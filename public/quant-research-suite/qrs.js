/* QRS Dash platform: browser-only behaviour (no data, no calculation, no server round trip).
   - theme switch (light/dark; remembered in localStorage, default from the operating system)
   - sidebar collapse (wide screens, remembered) and slide-over menu (narrow screens)
   - chart tools: full screen, and CSV of the data drawn in that chart (what is plotted, as plotted)
   - after navigation: scroll to the top and move keyboard focus to the page heading */
(function () {
  "use strict";
  var root = document.documentElement;
  var narrow = function () { return window.matchMedia("(max-width: 900px)").matches; };

  function setExpanded() {
    var b = document.getElementById("nav-toggle");
    if (!b) { return; }
    var open = narrow() ? root.getAttribute("data-nav") === "open" : root.getAttribute("data-nav") !== "collapsed";
    b.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function toggleNav() {
    if (narrow()) {
      root.setAttribute("data-nav", root.getAttribute("data-nav") === "open" ? "" : "open");
    } else {
      var c = root.getAttribute("data-nav") === "collapsed";
      root.setAttribute("data-nav", c ? "" : "collapsed");
      try { localStorage.setItem("qrs-nav", c ? "expanded" : "collapsed"); } catch (e) { /* storage unavailable */ }
    }
    setExpanded();
  }

  function toggleTheme() {
    var t = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", t);
    try { localStorage.setItem("qrs-theme", t); } catch (e) { /* storage unavailable */ }
  }

  function csvCell(v) {
    if (v === null || v === undefined) { return ""; }
    var s = String(v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function isDateAxis(gd, axis) {
    var lay = gd.layout || {};
    var a = lay[axis] || {};
    return a.type === "date";
  }

  function chartCsv(fig, filename) {
    var gd = fig.querySelector(".js-plotly-plot");
    if (!gd || !gd.data) { return; }
    var rows = [["series", "x", "y", "z"]];
    gd.data.forEach(function (tr, i) {
      var name = tr.name || ("series " + (i + 1));
      var dx = isDateAxis(gd, "xaxis");
      if (tr.z && tr.z.length && tr.z[0] && tr.z[0].length !== undefined) {
        tr.z.forEach(function (row, r) {
          row.forEach(function (z, c) {
            rows.push([name, tr.x ? tr.x[c] : c, tr.y ? tr.y[r] : r, z]);
          });
        });
        return;
      }
      var n = Math.max((tr.x || []).length, (tr.y || []).length);
      for (var k = 0; k < n; k++) {
        var x = tr.x ? tr.x[k] : k;
        if (dx && typeof x === "number") { x = new Date(x).toISOString().slice(0, 10); }
        rows.push([name, x, tr.y ? tr.y[k] : "", tr.z ? tr.z[k] : ""]);
      }
    });
    var text = rows.map(function (r) { return r.map(csvCell).join(","); }).join("\n") + "\n";
    var mode = "";
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/csv" }));
    a.download = mode + filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 0);
  }

  function fullscreen(fig) {
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (fig.requestFullscreen) {
      fig.requestFullscreen().then(function () {
        var gd = fig.querySelector(".js-plotly-plot");
        if (gd && window.Plotly) { setTimeout(function () { window.Plotly.Plots.resize(gd); }, 60); }
      });
    }
  }

  document.addEventListener("fullscreenchange", function () {
    if (window.Plotly) {
      document.querySelectorAll(".qrs-chart .js-plotly-plot").forEach(function (g) {
        setTimeout(function () { window.Plotly.Plots.resize(g); }, 60);
      });
    }
  });

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-qrs-action]");
    if (el) {
      var act = el.getAttribute("data-qrs-action");
      var fig = el.closest(".qrs-chart");
      if (act === "nav") { toggleNav(); }
      else if (act === "theme") { toggleTheme(); }
      else if (act === "fullscreen" && fig) { fullscreen(fig); }
      else if (act === "csv" && fig) { chartCsv(fig, el.getAttribute("data-filename") || "chart.csv"); }
      return;
    }
    if (narrow() && ev.target.closest(".qrs-sidebar a")) {
      root.setAttribute("data-nav", "");
      setExpanded();
    }
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && narrow() && root.getAttribute("data-nav") === "open") {
      root.setAttribute("data-nav", "");
      setExpanded();
      var b = document.getElementById("nav-toggle");
      if (b) { b.focus(); }
    }
  });

  window.addEventListener("resize", setExpanded);
  var first = true;
  window.qrsAfterNavigate = function () {
    setExpanded();
    if (first) { first = false; return; }
    window.scrollTo(0, 0);
    // focus the new page heading once it is rendered (screen readers announce the new page). React may reuse the
    // old <h1> node for the new page, so a changed text also counts; after 2 s the current heading is focused anyway.
    var tries = 0, old = document.querySelector("main h1"), oldText = old ? old.textContent : null;
    (function focusHeading() {
      var h = document.querySelector("main h1");
      var changed = h && (h !== old || h.textContent !== oldText);
      if (h && (changed || tries >= 40)) {
        h.setAttribute("tabindex", "-1");
        h.focus({ preventScroll: true });
      } else if (tries++ < 40) {
        setTimeout(focusHeading, 50);
      }
    })();
  };
})();
