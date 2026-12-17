# JPG Benji: photography and content business site

Static site, no build step. Hosted free on GitHub Pages. Domain: jpgbenji.com.

## Pages
| Page | What it does |
|---|---|
| index.html | Signature intro, hero, 9 categories, services, packages, CTA |
| portfolio.html | Filterable gallery with lightbox, all 9 categories |
| services.html | What Benji offers for people, venues, talent, events, cars, real estate, weddings, drone |
| pricing.html | Packages, full rate card, terms, FAQ |
| book.html | Quote request form (fields change by service) |
| forms.html | Model release, property and venue release, agreement acceptance (typed e-signature) |
| about.html | Bio and gear |
| shop.html | Print shop (prices from the JPG Benji Pricing Structure sheet) |
| links.html | Link in bio page |

## Make the domain work (fixes the SSL error)
1. Repo Settings > Pages > Custom domain: `jpgbenji.com` (the CNAME file in this repo already says so). Tick Enforce HTTPS once it appears.
2. At the domain registrar set DNS: four A records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a CNAME for `www` pointing to `benjitaught.github.io`.
3. Wait up to an hour for the certificate. The SSL mismatch error means the domain points at GitHub but Pages does not know about it yet.

## Make forms deliver
Forms post to FormSubmit and land in jpgbenji@gmail.com. The first submission sends a one time activation email to that inbox. Click the link once. To use another service, change `formEndpoint` in `js/config.js`.

## Replace the signature
`assets/signature.svg` is a placeholder. Drop in Benji's handwritten signature (transparent PNG or SVG, light colored) with the same filename, or change the `img` tags. It is used as the logo, the intro animation and the link in bio page.

## Add photos
1. Export at about 1800px on the long edge, JPG, under 400KB.
2. Put the file in `assets/photos/`.
3. In `portfolio.html` copy a `<figure class="gallery-item" data-category="...">` line. Categories: cars, portraits, drone, talent, bts, events, realestate, weddings, engagements. Use `wide` or `tall` classes for bigger tiles.
4. Categories with no photos show a "gallery on request" card. Once a category has photos it stops showing that card automatically (delete the matching `.gallery-empty` block if you want it gone).
5. To give a category tile on the home page a cover, edit `CATS` in the generator or edit the tile in `index.html`.

## Print shop checkout
Create Stripe Payment Links and paste them into `PAYMENT_LINKS` in `js/products.js` with the key `Edition|Size`. Until then the button opens a prefilled order email.

## Mobile
Any long card list is a swipeable scroll snap carousel on phones (dots plus View all). To make a new one, add `data-cx="Label"`, and optionally `data-cx-all="page.html"` and `data-cx-label="View all"`, to the grid container.

## Deploy
```
git add -A && git commit -m "Update" && git push
```
