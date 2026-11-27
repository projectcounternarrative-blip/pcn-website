// Project Counter Narrative — site interactions
(function () {
  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile nav
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Donation tiers -> pledge amount
  var tiers = document.querySelectorAll(".tier");
  var amountInput = document.getElementById("pledge-amount");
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
        amountInput.value = amt;
      }
    });
  });

  // Forms — iteration 1: no backend yet, show a confirmation.
  // TODO: connect to a form service (e.g. Formspree) or a backend endpoint.
  function wireForm(id, message) {
    var form = document.getElementById(id);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector(".form-note");
      if (note) note.textContent = message;
      form.reset();
    });
  }
  wireForm("contact-form", "Thank you — we'll be in touch soon.");
  wireForm("pledge-form", "Thank you for your pledge! We'll email you the transfer details.");

  // Reveal on scroll
  var targets = document.querySelectorAll(".pillar, .card, .workshop-list li, .tier, .about-body, .section-title");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });
  }
})();
