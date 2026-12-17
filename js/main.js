(function () {
  var C = window.JPG || {};
  var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  /* ---------- header, footer, mobile menu, sticky book bar ---------- */
  var links = [
    ["portfolio.html", "Work"], ["services.html", "Services"], ["pricing.html", "Pricing"],
    ["shop.html", "Prints"], ["about.html", "About"]
  ];
  var nav = links.map(function (l) {
    return '<a href="' + l[0] + '"' + (page === l[0] ? ' class="is-current"' : "") + ">" + l[1] + "</a>";
  }).join("");
  var header =
    '<header class="site-header">' +
    '<a class="logo" href="index.html" aria-label="JPG Benji home"><img src="assets/signature.svg" alt="JPG Benji"></a>' +
    '<nav class="site-nav">' + nav + '<a class="nav-cta" href="book.html">Book a shoot</a></nav>' +
    '<button class="menu-btn" aria-label="Open menu" aria-expanded="false"><span></span></button></header>' +
    '<div class="mobile-menu" id="mmenu"><button class="close" aria-label="Close menu">&times;</button>' +
    '<a href="index.html">Home</a>' + links.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + "</a>"; }).join("") +
    '<a href="forms.html">Client forms</a><a class="accent" href="book.html">Book a shoot</a></div>';
  document.body.insertAdjacentHTML("afterbegin", header);

  var footer =
    '<footer class="site-footer"><div class="footer-grid">' +
    '<div><img src="assets/signature.svg" alt="JPG Benji" style="height:42px;margin-bottom:.8rem">' +
    "<p>Photography, video and content for people, venues, talent and events. Twin Cities, Miami and worldwide.</p></div>" +
    '<div><h4>Work</h4><a href="portfolio.html">Portfolio</a><a href="services.html">Services</a><a href="pricing.html">Pricing</a><a href="shop.html">Prints</a></div>' +
    '<div><h4>Clients</h4><a href="book.html">Book a shoot</a><a href="forms.html">Releases and forms</a><a href="' + C.clientGalleries + '" rel="noopener">Client galleries</a><a href="links.html">Link in bio</a></div>' +
    '<div><h4>Contact</h4><a href="mailto:' + C.email + '">' + C.email + '</a><a href="' + C.phoneHref + '">' + C.phone + '</a><a href="' + C.instagram + '" rel="noopener">@jpgbenji</a></div>' +
    '</div><p class="legal">&copy; ' + new Date().getFullYear() + " JPG Benji. Benjamin Smith. All images are protected by copyright. Do not reproduce without a license.</p></footer>";
  document.body.insertAdjacentHTML("beforeend", footer);

  if (page !== "book.html") {
    document.body.insertAdjacentHTML("beforeend",
      '<div class="book-bar"><a class="btn btn-ghost" href="' + C.smsHref + '">Text</a><a class="btn btn-primary" href="book.html">Book a shoot</a></div>');
  }

  var mm = document.getElementById("mmenu"), mb = document.querySelector(".menu-btn");
  function menu(open) { mm.classList.toggle("open", open); mb.setAttribute("aria-expanded", open); document.body.style.overflow = open ? "hidden" : ""; }
  mb.addEventListener("click", function () { menu(true); });
  mm.querySelector(".close").addEventListener("click", function () { menu(false); });
  mm.addEventListener("click", function (e) { if (e.target.tagName === "A") menu(false); });

  /* ---------- intro: signature writes itself once per session ---------- */
  var intro = document.getElementById("intro");
  if (intro) {
    var seen = false; try { seen = sessionStorage.getItem("jpgIntro"); } catch (e) {}
    function endIntro() { intro.classList.add("done"); document.body.style.overflow = ""; try { sessionStorage.setItem("jpgIntro", "1"); } catch (e) {} setTimeout(function () { intro.remove(); }, 900); }
    if (seen) { intro.remove(); } else {
      document.body.style.overflow = "hidden";
      setTimeout(endIntro, 3300);
      var sk = intro.querySelector(".intro-skip"); if (sk) sk.addEventListener("click", endIntro);
    }
  }

  /* ---------- mobile carousel pattern ([data-cx]) ---------- */
  document.querySelectorAll("[data-cx]").forEach(function (track) {
    var wrap = document.createElement("div");
    wrap.className = "cx"; wrap.setAttribute("role", "group"); wrap.setAttribute("aria-roledescription", "carousel");
    wrap.setAttribute("aria-label", track.getAttribute("data-cx") || "Carousel");
    track.parentNode.insertBefore(wrap, track); wrap.appendChild(track);
    track.classList.add("cx-track"); track.tabIndex = 0;
    var kids = Array.prototype.slice.call(track.children);
    var dots = document.createElement("div"); dots.className = "cx-dots";
    kids.forEach(function (k, i) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", "Go to item " + (i + 1));
      b.addEventListener("click", function () {
        track.scrollTo({ left: k.offsetLeft - (track.clientWidth - k.clientWidth) / 2, behavior: "smooth" });
      });
      dots.appendChild(b);
    });
    wrap.appendChild(dots);
    var href = track.getAttribute("data-cx-all");
    if (href) {
      var all = document.createElement("div"); all.className = "cx-all";
      all.innerHTML = '<a href="' + href + '">' + (track.getAttribute("data-cx-label") || "View all") + "</a>"; wrap.appendChild(all);
    }
    var tick = false;
    function sync() {
      var c = track.scrollLeft + track.clientWidth / 2, best = 0, bd = 1e9;
      kids.forEach(function (k, i) { var d = Math.abs(k.offsetLeft + k.clientWidth / 2 - c); if (d < bd) { bd = d; best = i; } });
      Array.prototype.forEach.call(dots.children, function (d, i) { d.classList.toggle("on", i === best); });
    }
    track.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; sync(); }); } }, { passive: true });
    sync();
  });

  /* ---------- gallery filter + lightbox ---------- */
  var items = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
  var fbs = document.querySelectorAll(".filter-btn[data-filter]");
  function applyFilter(f) {
    fbs.forEach(function (b) { b.classList.toggle("is-active", b.dataset.filter === f); });
    items.forEach(function (it) { it.hidden = f !== "all" && it.dataset.category !== f; });
    document.querySelectorAll(".gallery-empty").forEach(function (el) { el.hidden = el.dataset.category !== f; });
  }
  fbs.forEach(function (b) { b.addEventListener("click", function () { applyFilter(b.dataset.filter); history.replaceState(null, "", "#" + b.dataset.filter); }); });
  function fromHash() { var h = location.hash.slice(1); if (h && document.querySelector('.filter-btn[data-filter="' + h + '"]')) applyFilter(h); }
  if (fbs.length) { fromHash(); window.addEventListener("hashchange", fromHash); }

  var lb = document.getElementById("lightbox");
  if (lb && items.length) {
    var li = lb.querySelector("img"), lc = lb.querySelector(".lightbox-caption"), idx = 0;
    function vis() { return items.filter(function (i) { return !i.hidden; }); }
    function show(n) {
      var v = vis(); if (!v.length) return; idx = (n + v.length) % v.length;
      var im = v[idx].querySelector("img"), cap = v[idx].querySelector("figcaption");
      li.src = im.currentSrc || im.src; li.alt = im.alt; lc.textContent = cap ? cap.textContent : "";
    }
    function open(it) { lb.hidden = false; document.body.style.overflow = "hidden"; show(vis().indexOf(it)); }
    function close() { lb.hidden = true; document.body.style.overflow = ""; }
    items.forEach(function (it) { it.addEventListener("click", function () { open(it); }); });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", function (e) { e.stopPropagation(); show(idx - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function (e) { e.stopPropagation(); show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowRight") show(idx + 1); if (e.key === "ArrowLeft") show(idx - 1);
    });
    var sx = null;
    lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (sx === null) return; var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) show(idx + (d < 0 ? 1 : -1)); sx = null; });
  }

  /* ---------- reveal on scroll ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else { document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); }); }

  /* ---------- conditional form sections ---------- */
  document.querySelectorAll("[data-driver]").forEach(function (sel) {
    var form = sel.closest("form");
    function upd() {
      form.querySelectorAll("[data-show]").forEach(function (s) {
        var on = s.getAttribute("data-show").split(",").indexOf(sel.value) > -1; s.classList.toggle("on", on);
        s.querySelectorAll("input,select,textarea").forEach(function (f) { f.disabled = !on; });
      });
    }
    sel.addEventListener("change", upd); upd();
    var pre = new URLSearchParams(location.search).get("type");
    if (pre) { for (var i = 0; i < sel.options.length; i++) { if (sel.options[i].value === pre) { sel.selectedIndex = i; upd(); } } }
  });

  /* ---------- forms: send via endpoint, fall back to email draft ---------- */
  document.querySelectorAll("form[data-form]").forEach(function (form) {
    var msg = form.querySelector(".form-msg");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fd = new FormData(form), data = {}, lines = [];
      fd.forEach(function (v, k) {
        if (k === "_honey") return;
        if (data[k] !== undefined) { data[k] += ", " + v; } else { data[k] = v; }
      });
      if (fd.get("_honey")) return;
      Object.keys(data).forEach(function (k) { if (data[k]) lines.push(k.replace(/_/g, " ") + ": " + data[k]); });
      var subject = form.getAttribute("data-subject") + (data.name ? " from " + data.name : "");
      data._subject = subject; data._template = "table"; data._captcha = "false";
      var btn = form.querySelector("button[type=submit]"); var old = btn.textContent; btn.disabled = true; btn.textContent = "Sending...";
      function fallback() {
        msg.className = "form-msg err";
        msg.innerHTML = 'We could not send that automatically. <a href="mailto:' + C.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n")) + '">Tap here to send it by email instead</a>, or text ' + C.phone + ".";
        btn.disabled = false; btn.textContent = old;
      }
      if (!C.formEndpoint) { fallback(); return; }
      fetch(C.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function () {
          msg.className = "form-msg ok"; msg.textContent = form.getAttribute("data-ok") || "Got it. Benji will reply within 24 hours.";
          form.reset(); btn.disabled = false; btn.textContent = old; msg.scrollIntoView({ behavior: "smooth", block: "center" });
        }).catch(fallback);
    });
  });
})();
