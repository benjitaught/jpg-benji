// Renders the product grid from PRODUCTS (js/products.js)
(function () {
  const grid = document.getElementById("shop-grid");
  if (!grid || typeof PRODUCTS === "undefined") return;

  PRODUCTS.forEach((p) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const buyHref = p.paymentLink
      ? p.paymentLink
      : "mailto:bjbs98@gmail.com?subject=" +
        encodeURIComponent("Print order: " + p.title) +
        "&body=" +
        encodeURIComponent(
          "Hi Benji, I'd like to order \"" + p.title + "\" (" + p.sizeNote + ", " + p.price + ")."
        );
    const buyLabel = p.paymentLink ? "Buy — " + p.price : "Order by email — " + p.price;

    card.innerHTML =
      '<div class="product-img"><img src="' + p.image + '" alt="' + p.title + ' — ' + p.category + ' print" loading="lazy"></div>' +
      '<div class="product-info">' +
      '<span class="product-category">' + p.category + "</span>" +
      "<h3>" + p.title + "</h3>" +
      "<p>" + p.description + "</p>" +
      '<p class="product-size">' + p.sizeNote + "</p>" +
      '<a class="btn btn-primary product-buy" href="' + buyHref + '"' +
      (p.paymentLink ? ' target="_blank" rel="noopener"' : "") +
      ">" + buyLabel + "</a>" +
      "</div>";

    grid.appendChild(card);
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
