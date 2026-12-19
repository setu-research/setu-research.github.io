/*
 * Network animation for the lab home page, in the style of particles.js:
 * dots drift around, link up when they come close, and the links break as they drift apart.
 * The mouse (or a finger) links to nearby dots, like particles.js's "grab" mode.
 *
 * Settings, as attributes on the element (all optional):
 *   data-density   dots per 10,000 square pixels   (default 1.6)
 *   data-speed     how fast dots move              (default 0.45)
 *   data-distance  how close dots must be to link  (default 120 px)
 *   data-height    height of the animation         (default 320 px)
 * Usage: <div class="network-hero" data-speed="0.6"></div> plus this script. No dependencies.
 * Colours come from al-folio's CSS variables, so it follows light and dark mode.
 */
(function () {
  "use strict";

  function readColor(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
    var c = document.createElement("canvas").getContext("2d");
    c.fillStyle = fallback;
    c.fillStyle = v;
    v = c.fillStyle;
    if (v.charAt(0) === "#") return [parseInt(v.substr(1, 2), 16), parseInt(v.substr(3, 2), 16), parseInt(v.substr(5, 2), 16)];
    var m = v.match(/[\d.]+/g) || [0, 0, 0];
    return [+m[0], +m[1], +m[2]];
  }

  function rgba(c, a) {
    return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")";
  }

  function Network(el) {
    this.el = el;
    this.density = parseFloat(el.dataset.density) || 1.6;
    this.speed = parseFloat(el.dataset.speed) || 0.45;
    this.distance = parseFloat(el.dataset.distance) || 120;
    this.height = parseFloat(el.dataset.height) || 320;
    this.canvas = document.createElement("canvas");
    this.canvas.setAttribute("aria-hidden", "true");
    el.appendChild(this.canvas);
    this.ctx = this.canvas.getContext("2d");
    this.dots = [];
    this.pointer = null;
    this.reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var self = this;
    this.readColors();
    this.resize();
    window.addEventListener("resize", function () {
      self.resize();
      if (!self.running) self.draw();
    });
    new MutationObserver(function () {
      self.readColors();
      if (!self.running) self.draw();
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    function point(e) {
      var r = self.canvas.getBoundingClientRect();
      var t = e.touches ? e.touches[0] : e;
      self.pointer = { x: t.clientX - r.left, y: t.clientY - r.top };
    }
    el.addEventListener("mousemove", point);
    el.addEventListener("touchmove", point, { passive: true });
    el.addEventListener("mouseleave", function () {
      self.pointer = null;
    });
    el.addEventListener("touchend", function () {
      self.pointer = null;
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        self.visible = entries[0].isIntersecting;
        self.toggle();
      }).observe(el);
    } else {
      this.visible = true;
    }
    document.addEventListener("visibilitychange", function () {
      self.toggle();
    });
    this.toggle();
    if (this.reduced) this.draw();
  }

  Network.prototype.readColors = function () {
    this.theme = readColor("--global-theme-color", "#b509ac");
    this.text = readColor("--global-text-color", "#000000");
    var bg = readColor("--global-bg-color", "#ffffff");
    this.dark = bg[0] + bg[1] + bg[2] < 384;
  };

  Network.prototype.resize = function () {
    var w = this.el.clientWidth || 600;
    var h = this.height;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.canvas.style.width = w + "px";
    this.canvas.style.height = h + "px";
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.w = w;
    this.h = h;
    // On small screens, shorter links so the picture doesn't turn into a solid web.
    this.linkDist = w < 500 ? this.distance * 0.8 : this.distance;
    var want = Math.max(18, Math.round(((w * h) / 10000) * this.density));
    while (this.dots.length < want) this.dots.push(this.makeDot());
    this.dots.length = want;
    this.dots.forEach(function (d) {
      d.x = Math.min(d.x, w);
      d.y = Math.min(d.y, h);
    });
  };

  Network.prototype.makeDot = function () {
    var a = Math.random() * Math.PI * 2;
    var s = this.speed * (0.4 + Math.random() * 0.8);
    return {
      x: Math.random() * (this.w || 600),
      y: Math.random() * (this.h || 320),
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s,
      r: 1.6 + Math.random() * 1.8,
      accent: Math.random() < 0.18, // a few dots in the lab colour
    };
  };

  Network.prototype.toggle = function () {
    var should = this.visible && !document.hidden && !this.reduced;
    if (should && !this.running) {
      this.running = true;
      var self = this;
      var prev = performance.now();
      requestAnimationFrame(function loop(now) {
        if (!self.running) return;
        var k = Math.min(3, (now - prev) / 16.7); // keep the same speed at any frame rate
        prev = now;
        self.step(k);
        self.draw();
        requestAnimationFrame(loop);
      });
    } else if (!should) {
      this.running = false;
    }
  };

  Network.prototype.step = function (k) {
    var w = this.w;
    var h = this.h;
    this.dots.forEach(function (d) {
      d.x += d.vx * k;
      d.y += d.vy * k;
      if (d.x < 0 || d.x > w) {
        d.vx = -d.vx;
        d.x = Math.max(0, Math.min(w, d.x));
      }
      if (d.y < 0 || d.y > h) {
        d.vy = -d.vy;
        d.y = Math.max(0, Math.min(h, d.y));
      }
    });
  };

  Network.prototype.draw = function () {
    var ctx = this.ctx;
    var dots = this.dots;
    var max = this.linkDist;
    var max2 = max * max;
    var lineAlpha = this.dark ? 0.45 : 0.35;
    ctx.clearRect(0, 0, this.w, this.h);

    // Links: stronger the closer two dots are; lab colour when either end is a coloured dot.
    ctx.lineWidth = 1;
    for (var i = 0; i < dots.length; i++) {
      var a = dots[i];
      for (var j = i + 1; j < dots.length; j++) {
        var b = dots[j];
        var dx = a.x - b.x;
        var dy = a.y - b.y;
        var d2 = dx * dx + dy * dy;
        if (d2 < max2) {
          var alpha = (1 - Math.sqrt(d2) / max) * lineAlpha;
          ctx.strokeStyle = rgba(a.accent || b.accent ? this.theme : this.text, alpha);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // Links to the pointer.
    var p = this.pointer;
    if (p) {
      var reach = max * 1.4;
      dots.forEach(function (d) {
        var dist = Math.hypot(d.x - p.x, d.y - p.y);
        if (dist < reach) {
          ctx.strokeStyle = rgba(this.theme, (1 - dist / reach) * 0.6);
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
      }, this);
    }

    // Dots.
    dots.forEach(function (d) {
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = d.accent ? rgba(this.theme, 0.95) : rgba(this.text, this.dark ? 0.7 : 0.55);
      ctx.fill();
    }, this);
  };

  function init() {
    var els = document.querySelectorAll(".network-hero");
    for (var i = 0; i < els.length; i++) {
      if (!els[i].__network) els[i].__network = new Network(els[i]);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
