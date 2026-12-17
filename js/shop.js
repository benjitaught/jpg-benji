(function () {
  var grid = document.getElementById("shop-grid");
  if (!grid || typeof PRODUCTS === "undefined") return;
  var C = window.JPG || { email: "jpgbenji@gmail.com" };

  PRODUCTS.forEach(function (p) {
    var card = document.createElement("article");
    card.className = "product-card";
    var edOpts = Object.keys(EDITIONS).map(function (e) { return "<option>" + e + "</option>"; }).join("");
    card.innerHTML =
      '<div class="product-img"><img src="' + p.image + '" alt="' + p.title + ' print" loading="lazy"></div>' +
      '<div class="product-info"><span class="product-category">' + p.category + "</span>" +
      "<h3>" + p.title + "</h3><p>" + p.description + "</p>" +
      '<div class="form" style="gap:.6rem"><div class="row two">' +
      '<label>Edition<select class="ed">' + edOpts + "</select></label>" +
      '<label>Size<select class="sz"></select></label></div></div>' +
      '<div class="price" style="font-size:1.6rem;font-weight:800"></div>' +
      '<a class="btn btn-primary product-buy" href="#">Order</a></div>';
    var ed = card.querySelector(".ed"), sz = card.querySelector(".sz"), pr = card.querySelector(".price"), buy = card.querySelector(".product-buy");
    function fillSizes() {
      sz.innerHTML = Object.keys(EDITIONS[ed.value]).map(function (s) { return "<option>" + s + "</option>"; }).join("");
      update();
    }
    function update() {
      var price = EDITIONS[ed.value][sz.value];
      pr.textContent = "$" + price.toLocaleString();
      var link = PAYMENT_LINKS[ed.value + "|" + sz.value];
      if (link) { buy.href = link; buy.target = "_blank"; buy.rel = "noopener"; buy.textContent = "Buy now"; }
      else {
        buy.removeAttribute("target");
        buy.href = "mailto:" + C.email + "?subject=" + encodeURIComponent("Print order: " + p.title) +
          "&body=" + encodeURIComponent("Hi Benji, I'd like to order \"" + p.title + "\" as a " + ed.value + ", " + sz.value + " ($" + price + "). Shipping address:");
        buy.textContent = "Order by email";
      }
    }
    ed.addEventListener("change", fillSizes); sz.addEventListener("change", update);
    fillSizes();
    grid.appendChild(card);
  });
})();
