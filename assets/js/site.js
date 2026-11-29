/* Division of Soil Science, SKUAST-Kashmir — site behaviour */
(function () {
  "use strict";
  var mq = window.matchMedia("(max-width: 900px)");

  /* ---------- Mega menu (desktop) ---------- */
  var items = document.querySelectorAll(".nav-item.has-mega");
  items.forEach(function (item) {
    var link = item.querySelector(".nav-link");
    var toggle = item.querySelector(".sub-toggle");

    // Touch devices: first tap opens the panel, second tap follows the link
    link.addEventListener("click", function (e) {
      if (mq.matches) return;
      if (window.matchMedia("(hover: none)").matches && !item.classList.contains("open")) {
        e.preventDefault();
        items.forEach(function (o) { if (o !== item) o.classList.remove("open"); });
        item.classList.add("open");
      }
    });

    // Mobile accordion
    toggle.addEventListener("click", function () {
      var open = item.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Escape hides an open panel until the pointer leaves
    item.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !mq.matches) {
        item.classList.add("closed");
        item.classList.remove("open");
        link.focus();
      }
    });
    item.addEventListener("mouseleave", function () { item.classList.remove("closed"); });
    item.addEventListener("focusout", function (e) {
      if (!item.contains(e.relatedTarget)) item.classList.remove("closed");
    });
  });

  document.addEventListener("click", function (e) {
    if (mq.matches) return;
    if (!e.target.closest(".nav-item")) items.forEach(function (o) { o.classList.remove("open"); });
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-toggle");
  var nav = document.getElementById("mainnav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var show = nav.classList.toggle("show");
      menuBtn.setAttribute("aria-expanded", show ? "true" : "false");
    });
    mq.addEventListener("change", function () {
      nav.classList.remove("show");
      menuBtn.setAttribute("aria-expanded", "false");
      items.forEach(function (o) { o.classList.remove("open"); });
    });
  }

  /* ---------- Site search (searches menu pages) ---------- */
  var overlay = document.querySelector(".search-overlay");
  var input = document.getElementById("site-search");
  var results = overlay && overlay.querySelector(".search-results");
  var index = [];
  var seen = {};
  document.querySelectorAll(".nav-item").forEach(function (item) {
    var top = item.querySelector(".nav-link");
    var section = top.textContent.trim();
    var all = [top].concat(Array.prototype.slice.call(item.querySelectorAll(".mega-links a")));
    all.forEach(function (a) {
      if (seen[a.href]) return;
      seen[a.href] = 1;
      index.push({ title: a.textContent.trim(), section: section, href: a.getAttribute("href") });
    });
  });

  function render(q) {
    q = q.trim().toLowerCase();
    var list = index.filter(function (p) {
      return !q || (p.title + " " + p.section).toLowerCase().indexOf(q) > -1;
    }).slice(0, 25);
    results.innerHTML = list.length
      ? list.map(function (p) { return '<li><a href="' + p.href + '">' + p.title + "<small>" + p.section + "</small></a></li>"; }).join("")
      : '<li style="color:#fff;opacity:.8;padding:10px 6px">No pages match “' + q.replace(/[<>&"]/g, "") + "”.</li>";
  }
  function openSearch() { overlay.classList.add("show"); input.value = ""; render(""); setTimeout(function () { input.focus(); }, 30); }
  function closeSearch() { overlay.classList.remove("show"); }
  if (overlay) {
    document.querySelector(".search-open").addEventListener("click", openSearch);
    overlay.querySelector(".search-close").addEventListener("click", closeSearch);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) closeSearch(); });
    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { var first = results.querySelector("a"); if (first) window.location.href = first.href; }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeSearch();
      if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
    });
  }

  /* ---------- Program area expanders ---------- */
  document.querySelectorAll(".program-head").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".program");
      var open = card.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* ---------- Events carousel ---------- */
  document.querySelectorAll(".events").forEach(function (wrap) {
    var track = wrap.querySelector(".events-track");
    function step(dir) {
      var card = track.querySelector(".event");
      var w = card ? card.getBoundingClientRect().width + 28 : track.clientWidth;
      track.scrollBy({ left: dir * w, behavior: "smooth" });
    }
    wrap.querySelector(".ev-prev").addEventListener("click", function () { step(-1); });
    wrap.querySelector(".ev-next").addEventListener("click", function () { step(1); });
  });

  /* ---------- Back to top ---------- */
  var topBtn = document.querySelector(".back-top");
  if (topBtn) {
    window.addEventListener("scroll", function () { topBtn.classList.toggle("show", window.scrollY > 600); }, { passive: true });
    topBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }
})();

/* ---------- Open a <details> lab when linked by #id; profile nav highlight ---------- */
(function () {
  "use strict";
  function openFromHash() {
    var id = location.hash.slice(1);
    var el = id && document.getElementById(id);
    if (el && el.tagName === "DETAILS") { el.open = true; el.scrollIntoView(); }
  }
  openFromHash();
  window.addEventListener("load", function () { if (location.hash) openFromHash(); });
  window.addEventListener("hashchange", openFromHash);

  var links = document.querySelectorAll(".profile-nav a");
  if (links.length && "IntersectionObserver" in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.remove("current"); });
          if (map[e.target.id]) map[e.target.id].classList.add("current");
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll(".profile-section").forEach(function (s) { io.observe(s); });
  }
})();
