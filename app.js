// BetPro Exchange App website — small vanilla JS: mobile nav, 3D tilt, scroll reveal
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile navigation
  var burger = document.querySelector(".burger");
  var nav = document.querySelector("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // 3D phone tilt follows the pointer (desktop only)
  var phone = document.querySelector(".phone3d");
  var scene = document.querySelector(".scene");
  if (phone && scene && !reduced && window.matchMedia("(pointer:fine)").matches) {
    scene.addEventListener("pointermove", function (e) {
      var r = scene.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      phone.style.transform =
        "rotateY(" + (-16 + x * 22) + "deg) rotateX(" + (6 - y * 14) + "deg)";
    });
    scene.addEventListener("pointerleave", function () {
      phone.style.transform = "";
    });
  }

  // Scroll reveal
  var targets = document.querySelectorAll(
    "h2, .card, .shots figure, ol.steps li, details, table, .warn, .urdu, .dl-box, .cta-band"
  );
  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach(function (el) {
    el.classList.add("rv");
    io.observe(el);
  });
})();
