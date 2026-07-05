# JPG Benji — Photography Portfolio & Print Shop

Photography and drone portfolio for Benjamin "Benji" Smith, with a built-in print shop.
Pure static site — no build step, free to host on GitHub Pages.

**Live site:** https://benjitaught.github.io/jpg-benji/

## Pages

| Page | Purpose |
|---|---|
| `index.html` | Portfolio — hero, filterable gallery with lightbox, about, booking contact |
| `shop.html` | Print shop — products rendered from `js/products.js` |
| `links.html` | Link-in-bio page — put this URL in your Instagram/TikTok bio |

## How to add your real photos

1. Drop your images into `assets/photos/` (JPGs under ~500KB each load fastest — export at ~2000px on the long edge).
2. In `index.html`, find the `gallery-grid` section and swap the `src`, `alt`, and caption on each `<figure>`. Add `class="gallery-item tall"` for vertical shots.
3. The `data-category` attribute (`drone`, `portrait`, `street`, `nature`) controls the filter buttons.

The current SVG files are placeholders — delete them once your real shots are in.

## How to sell prints (Stripe Payment Links)

Each product's **Buy** button opens a Stripe Payment Link — Stripe hosts the checkout,
takes the payment, and emails you the order. No backend needed.

1. Create a free account at https://stripe.com (if you don't have one).
2. In the Stripe dashboard: **Product catalog → Add product** (name, price, photo).
3. Then **Payment Links → New**, pick the product, enable "Collect shipping address", and copy the link.
4. Paste it into the matching product's `paymentLink` field in `js/products.js`.

Until a `paymentLink` is filled in, the button falls back to "Order by email" (pre-filled email to you), so the shop works from day one.

**Fulfillment tip:** you don't need inventory — services like Printful, Prodigi, or your local print lab can print and ship per order.

**Upgrade path:** if you later want a real cart, discount codes, etc., Snipcart or Shopify's Buy Button drop into this same static site with a few lines of code.

## Social media checklist (where your traffic comes from)

- Put `https://benjitaught.github.io/jpg-benji/links.html` in your Instagram/TikTok bios.
- Replace the `#` placeholder social URLs in `index.html` and `links.html` with your real profiles.
- The Open Graph tags are already set up, so shared links show a proper preview card. Replace `assets/photos/og-card.svg` with a real 1200×630 JPG of your best shot for maximum effect (and update the `og:image` tags to point at it).

## Deploying changes

```bash
git add -A && git commit -m "Update photos/products" && git push
```

GitHub Pages redeploys automatically within a minute or two.

## Custom domain later

When you buy a domain (e.g. jpgbenji.com): repo **Settings → Pages → Custom domain**, then update the `canonical`/`og:url` tags and `sitemap.xml` to the new domain.
