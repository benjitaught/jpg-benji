// ===== PRINT SHOP SETTINGS =====
// Prices come from the "JPG Benji Pricing Structure" sheet.
// To turn on checkout: create Stripe Payment Links and paste them into PAYMENT_LINKS using the key "Edition|Size".
// Until a link exists, the button opens a pre-filled order email, so the shop works from day one.

const EDITIONS = {
  "Fine Art Print": { "8x10": 75, "11x14": 150, "16x20": 350, "24x36": 900 },
  "Metal Edition": { "8x10": 150, "11x14": 250, "16x20": 550, "24x36": 1200 },
  "Gallery Acrylic": { "8x10": 450, "11x14": 700, "16x20": 1200, "24x36": 2400 }
};

const PAYMENT_LINKS = {
  // "Fine Art Print|8x10": "https://buy.stripe.com/...",
};

const PRODUCTS = [
  { id: "driven-by-design", title: "Driven By Design", category: "Cars", description: "Cinematic supercar study at dusk.", image: "assets/photos/supercar-01.jpg" },
  { id: "icons-on-display", title: "Icons On Display", category: "Cars", description: "Detail forward supercar frame with cinematic color.", image: "assets/photos/supercar-02.jpg" },
  { id: "in-motion", title: "In Motion", category: "Cars", description: "Speed you can hang on a wall.", image: "assets/photos/supercar-03.jpg" },
  { id: "raging-bull", title: "Raging Bull", category: "Cars", description: "The centerpiece frame.", image: "assets/photos/supercar-04.jpg" },
  { id: "from-above", title: "From Above", category: "Aerial", description: "Downtown Los Angeles from altitude.", image: "assets/photos/aerial-01.jpg" },
  { id: "birds-eye", title: "Bird's Eye", category: "Aerial", description: "Minneapolis lakes, calm and wide.", image: "assets/photos/aerial-02.jpg" }
];
