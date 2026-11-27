// Project Counter Narrative — interactions & animations
// GSAP (+ ScrollTrigger, SplitText) is loaded from CDN. If it fails to load or
// the visitor prefers reduced motion, the site still works with everything visible.
(function () {
  "use strict";

  var body = document.body;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  var animate = hasGSAP && !reduceMotion;

  body.classList.remove("no-js");
  if (animate) body.classList.add("js-anim");

  var $ = function (s, ctx) { return (ctx || document).querySelector(s); };
  var $$ = function (s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); };

  // ---------- footer year ----------
  var year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  // ---------- mobile nav ----------
  var toggle = $(".nav-toggle");
  var nav = $("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$("a", nav).forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- split statement into words (for scroll fill) ----------
  var statement = $(".statement-text");
  if (statement) {
    statement.innerHTML = statement.textContent.trim().split(/\s+/).map(function (w) {
      return '<span class="sw">' + w + "</span>";
    }).join(" ");
  }

  // ---------- header state, progress bar, back-to-top ring ----------
  var header = $(".site-header");
  var bar = $(".scroll-progress span");
  var toTop = $(".to-top");
  var ring = toTop ? $(".ring", toTop) : null;
  var lastY = window.scrollY;
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(y / max, 1) : 0;

    if (bar) bar.style.transform = "scaleX(" + p + ")";
    if (ring) ring.style.strokeDashoffset = String(132 - 132 * p);
    if (toTop) toTop.classList.toggle("show", y > 600);

    if (header) {
      header.classList.toggle("scrolled", y > 10);
      var navOpen = nav && nav.classList.contains("open");
      header.classList.toggle("hidden", !navOpen && y > lastY && y > 400);
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  // ---------- scroll spy (active nav link) ----------
  var navLinks = $$('.site-nav a[href^="#"]:not(.btn)');
  if ("IntersectionObserver" in window && navLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (a) {
      var sec = $(a.getAttribute("href"));
      if (sec) spy.observe(sec);
    });
  }

  // ---------- button ripple ----------
  $$(".btn").forEach(function (btn) {
    btn.addEventListener("pointerdown", function (e) {
      var r = btn.getBoundingClientRect();
      var size = Math.max(r.width, r.height);
      var dot = document.createElement("span");
      dot.className = "ripple";
      dot.style.width = dot.style.height = size + "px";
      dot.style.left = e.clientX - r.left - size / 2 + "px";
      dot.style.top = e.clientY - r.top - size / 2 + "px";
      btn.appendChild(dot);
      setTimeout(function () { dot.remove(); }, 700);
    });
  });

  // ---------- magnetic buttons (desktop) ----------
  if (finePointer && !reduceMotion) {
    $$(".magnetic").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.3;
        var y = (e.clientY - r.top - r.height / 2) * 0.4;
        if (animate) gsap.to(el, { x: x, y: y, duration: 0.4, ease: "power3.out" });
        else el.style.transform = "translate(" + x + "px," + y + "px)";
      });
      el.addEventListener("pointerleave", function () {
        if (animate) gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.4)" });
        else el.style.transform = "";
      });
    });
  }

  // ---------- 3D tilt + glare on pillars (desktop) ----------
  if (finePointer && !reduceMotion) {
    $$("[data-tilt]").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        card.style.setProperty("--gx", px * 100 + "%");
        card.style.setProperty("--gy", py * 100 + "%");
        card.style.transition = "transform .1s linear, box-shadow .25s";
        card.style.transform = "rotateX(" + (0.5 - py) * 10 + "deg) rotateY(" + (px - 0.5) * 12 + "deg) translateY(-4px)";
      });
      card.addEventListener("pointerleave", function () {
        card.style.transition = "transform .6s cubic-bezier(.22,1,.36,1), box-shadow .25s";
        card.style.transform = "";
      });
    });
  }

  // ---------- seal follows the mouse (desktop) ----------
  var hero = $(".hero");
  var sealImg = $(".hero-seal img");
  if (hero && sealImg && finePointer && animate) {
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      var nx = (e.clientX - r.left) / r.width - 0.5;
      var ny = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(sealImg, { rotateY: nx * 18, rotateX: -ny * 18, x: nx * 14, y: ny * 14, duration: 0.8, ease: "power3.out" });
      gsap.to(".blob", { x: nx * 40, y: ny * 40, duration: 1.6, ease: "power2.out", stagger: 0.05 });
    });
    hero.addEventListener("pointerleave", function () {
      gsap.to(sealImg, { rotateY: 0, rotateX: 0, x: 0, y: 0, duration: 1.2, ease: "power3.out" });
    });
  }

  // ---------- donation tiers -> pledge amount (with count-up) ----------
  var tiers = $$(".tier");
  var amountInput = $("#pledge-amount");
  function countTo(input, target) {
    var from = parseInt(input.value, 10) || 0;
    if (!animate) { input.value = target; return; }
    var obj = { v: from };
    gsap.to(obj, {
      v: target, duration: 0.6, ease: "power2.out",
      onUpdate: function () { input.value = Math.round(obj.v); }
    });
  }
  tiers.forEach(function (tier) {
    tier.addEventListener("click", function () {
      tiers.forEach(function (t) {
        t.classList.remove("active");
        t.setAttribute("aria-checked", "false");
      });
      tier.classList.add("active");
      tier.setAttribute("aria-checked", "true");
      if (!amountInput) return;
      var amt = tier.dataset.amount;
      if (amt === "custom") {
        amountInput.value = "";
        amountInput.focus();
      } else {
        countTo(amountInput, parseInt(amt, 10));
      }
    });
  });

  // ---------- forms (iteration 1: no backend yet) ----------
  // TODO: connect to a form service (e.g. Formspree) or a backend endpoint.
  var CHECK = '<svg class="check" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>';
  function wireForm(id, message) {
    var form = document.getElementById(id);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = $(".form-note", form);
      if (note) note.innerHTML = CHECK + message;
      form.reset();
    });
  }
  wireForm("contact-form", "Thank you — we'll be in touch soon.");
  wireForm("pledge-form", "Thank you for your pledge! We'll email you the transfer details.");

  // ======================================================================
  // GSAP animations
  // ======================================================================
  if (!animate) {
    // Make sure scroll-driven states are fully visible without GSAP.
    $$(".statement-text .sw").forEach(function (w) { w.style.opacity = 1; });
    $$(".section-title").forEach(function (t) { t.classList.add("drawn"); });
    $$(".workshop-list").forEach(function (l) { l.style.setProperty("--wp", 1); });
    body.classList.add("loaded");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  var hasSplit = typeof window.SplitText !== "undefined";
  if (hasSplit) gsap.registerPlugin(SplitText);

  // run after fonts load so text splits on the right line breaks
  var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  fontsReady.then(init);

  function init() {
    // ---------- hero intro ----------
    var heroCopy = $$(".hero-copy > *");
    var title = $(".hero-title");
    gsap.set(heroCopy.concat([$(".hero-seal")]), { visibility: "visible" });

    var tl = gsap.timeline({ defaults: { ease: "power4.out" }, onComplete: function () { body.classList.add("loaded"); } });
    tl.from(".hero-seal", { scale: 0.6, rotate: -120, autoAlpha: 0, duration: 1.6, ease: "expo.out" }, 0)
      .from(".hero .eyebrow", { y: 20, autoAlpha: 0, duration: 0.8 }, 0.2);

    if (hasSplit && title) {
      var split = SplitText.create(title, { type: "lines,words", mask: "lines", linesClass: "line-mask" });
      tl.from(split.words, { yPercent: 115, duration: 1.1, stagger: 0.07 }, 0.3);
    } else if (title) {
      tl.from(title, { y: 40, autoAlpha: 0, duration: 1 }, 0.3);
    }

    tl.from(".hero .lead", { y: 24, autoAlpha: 0, duration: 0.9 }, 0.8)
      .from(".hero-actions .btn", { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.12 }, 1)
      .from(".scroll-cue", { autoAlpha: 0, duration: 0.6 }, 1.4);

    // hero parallax on scroll
    gsap.to(".seal-stage", {
      yPercent: 18, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
    gsap.to(".hero-copy", {
      yPercent: -10, autoAlpha: 0.2, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "40% top", end: "bottom top", scrub: true }
    });

    // ticker speeds up / reverses with scroll velocity (subtle)
    var track = $(".ticker-track");
    if (track) {
      ScrollTrigger.create({
        trigger: ".ticker", start: "top bottom", end: "bottom top",
        onUpdate: function (self) {
          var v = Math.min(Math.abs(self.getVelocity()) / 1500, 2.5);
          track.getAnimations().forEach(function (a) { a.playbackRate = 1 + v; });
        }
      });
    }

    // ---------- section titles: words rise + underline draws ----------
    $$(".section-title").forEach(function (t) {
      if (t.closest(".hero")) return;
      var targets = t;
      if (hasSplit) {
        var s = SplitText.create(t, { type: "lines,words", mask: "lines" });
        targets = s.words;
      }
      gsap.from(targets, {
        yPercent: 110, autoAlpha: hasSplit ? 1 : 0, duration: 1, ease: "power4.out", stagger: 0.05,
        scrollTrigger: { trigger: t, start: "top 85%", once: true, onEnter: function () { t.classList.add("drawn"); } }
      });
    });

    // ---------- generic batched reveals ----------
    function reveal(selector, vars) {
      var els = $$(selector);
      if (!els.length) return;
      var from = Object.assign({ y: 40, autoAlpha: 0 }, vars || {});
      gsap.set(els, from);
      ScrollTrigger.batch(els, {
        start: "top 88%",
        once: true,
        onEnter: function (batch) {
          gsap.to(batch, {
            x: 0, y: 0, scale: 1, rotate: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", stagger: 0.12,
            clearProps: "transform,opacity,visibility"
          });
        }
      });
    }
    reveal(".pillars .section-sub, .eyebrow:not(.hero .eyebrow)", { y: 20 });
    reveal(".pillar", { y: 60, rotate: 1.5 });
    reveal(".about-body > p, .values li", { y: 30 });
    reveal(".card", { y: 50, scale: 0.97 });
    reveal(".workshop-intro > *", { y: 30 });
    reveal(".workshop-list li", { x: 60, y: 0 });
    reveal(".donate-head .section-sub", { y: 20 });
    reveal(".tier", { y: 40, scale: 0.95 });
    reveal(".donate-panel", { y: 40 });
    reveal(".contact-grid > div > p, .contact-list li", { y: 24 });
    reveal(".contact-form", { y: 50 });
    reveal(".footer-brand, .footer-nav a", { y: 20 });

    // ---------- statement: words fill in as you scroll ----------
    gsap.to(".statement-text .sw", {
      opacity: 1, ease: "none", stagger: 0.15,
      scrollTrigger: { trigger: ".statement", start: "top 75%", end: "bottom 55%", scrub: 0.6 }
    });

    // ---------- workshop timeline line draws with scroll ----------
    var wlist = $(".workshop-list");
    if (wlist) {
      ScrollTrigger.create({
        trigger: wlist, start: "top 75%", end: "bottom 60%", scrub: true,
        onUpdate: function (self) { wlist.style.setProperty("--wp", self.progress.toFixed(3)); }
      });
    }

    // smooth anchor scroll that accounts for the sticky header
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href");
        if (id.length < 2 || id === "#top") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
        var target = $(id);
        if (!target) return;
        e.preventDefault();
        var y = target.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: y, behavior: "smooth" });
        history.replaceState(null, "", id);
      });
    });

    ScrollTrigger.refresh();
  }
})();
