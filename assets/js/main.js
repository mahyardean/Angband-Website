/* Angband — site behaviour: mobile menu, header state, reveal, lazy video, gallery lightbox */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");
  var body = document.body;

  /* Header background on scroll */
  var header = document.querySelector(".site-header");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 24); }
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile navigation */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var mq = window.matchMedia("(max-width: 960px)");
  function focusables() { return nav.querySelectorAll("a[href], button:not([disabled])"); }
  function setOpen(open, returnFocus) {
    body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (mq.matches) {
      if (open) { nav.removeAttribute("inert"); nav.removeAttribute("aria-hidden"); }
      else { nav.setAttribute("inert", ""); nav.setAttribute("aria-hidden", "true"); }
    }
    if (open) { var f = focusables(); if (f.length) setTimeout(function () { f[0].focus(); }, 60); }
    else if (returnFocus) { toggle.focus(); }
  }
  function syncMode() {
    if (!nav) return;
    if (mq.matches) { if (!body.classList.contains("nav-open")) { nav.setAttribute("inert", ""); nav.setAttribute("aria-hidden", "true"); } }
    else { body.classList.remove("nav-open"); nav.removeAttribute("inert"); nav.removeAttribute("aria-hidden"); if (toggle) toggle.setAttribute("aria-expanded", "false"); }
  }
  if (toggle && nav) {
    syncMode();
    if (mq.addEventListener) mq.addEventListener("change", syncMode); else mq.addListener(syncMode);
    toggle.addEventListener("click", function () { setOpen(!body.classList.contains("nav-open"), true); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false, false); });
    document.addEventListener("keydown", function (e) {
      if (!body.classList.contains("nav-open")) return;
      if (e.key === "Escape") { setOpen(false, true); return; }
      if (e.key === "Tab") {
        var f = Array.prototype.slice.call(focusables()); f.unshift(toggle);
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* Reveal on scroll */
  var rev = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    rev.forEach(function (el) { io.observe(el); });
  } else { rev.forEach(function (el) { el.classList.add("in"); }); }

  /* Lazy YouTube: load the player only when clicked */
  document.querySelectorAll(".yt[data-id]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + btn.getAttribute("data-id") + "?autoplay=1&rel=0";
      f.title = btn.getAttribute("data-title") || "YouTube video";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      f.allowFullscreen = true;
      var holder = document.createElement("div");
      holder.className = "yt";
      holder.appendChild(f);
      btn.replaceWith(holder);
    });
  });

  /* Gallery lightbox */
  var items = Array.prototype.slice.call(document.querySelectorAll(".gallery [data-full]"));
  var lb = document.querySelector(".lightbox");
  if (items.length && lb) {
    var img = lb.querySelector("img"), cap = lb.querySelector("figcaption"), idx = 0, opener = null;
    function show(i) {
      idx = (i + items.length) % items.length;
      var it = items[idx];
      img.src = it.getAttribute("data-full"); img.alt = it.querySelector("img").alt;
      cap.textContent = it.getAttribute("data-caption") || "";
    }
    function open(i, el) { opener = el; show(i); lb.classList.add("open"); lb.removeAttribute("hidden"); body.style.overflow = "hidden"; lb.querySelector(".lb-close").focus(); }
    function close() { lb.classList.remove("open"); lb.setAttribute("hidden", ""); body.style.overflow = ""; if (opener) opener.focus(); }
    items.forEach(function (it, i) { it.addEventListener("click", function () { open(i, it); }); });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(idx - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
      if (e.key === "Tab") {
        var b = lb.querySelectorAll("button"); var first = b[0], last = b[b.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); sx = null; });
  }
})();
