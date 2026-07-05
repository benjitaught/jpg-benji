// ===== YOUR PRODUCTS =====
// To add a product: copy one of the blocks below and edit it.
// To make "Buy" work: create a Payment Link in your Stripe dashboard
// (Products → Payment Links → New), then paste the URL into paymentLink.
// While paymentLink is empty, the button becomes an email-order link instead.

const PRODUCTS = [
  {
    id: "skyline-print",
    title: "Skyline From Above",
    category: "Drone",
    description: "Aerial view of the Minneapolis skyline at dusk.",
    image: "assets/photos/drone-01.svg",
    price: "$85",
    sizeNote: "16×24″ archival print",
    paymentLink: "" // paste your Stripe Payment Link URL here
  },
  {
    id: "golden-hour-print",
    title: "Golden Hour",
    category: "Portrait",
    description: "Warm-light portrait study, limited run of 25.",
    image: "assets/photos/portrait-01.svg",
    price: "$95",
    sizeNote: "12×18″ archival print",
    paymentLink: ""
  },
  {
    id: "north-shore-print",
    title: "North Shore",
    category: "Nature",
    description: "Lake Superior's shoreline in early morning fog.",
    image: "assets/photos/nature-01.svg",
    price: "$85",
    sizeNote: "16×24″ archival print",
    paymentLink: ""
  },
  {
    id: "night-lights-print",
    title: "Night Lights",
    category: "Street",
    description: "Downtown Minneapolis after dark.",
    image: "assets/photos/street-02.svg",
    price: "$75",
    sizeNote: "12×18″ archival print",
    paymentLink: ""
  },
  {
    id: "misty-pines-print",
    title: "Misty Pines",
    category: "Nature",
    description: "Fog rolling through a northern Minnesota pine stand.",
    image: "assets/photos/nature-02.svg",
    price: "$85",
    sizeNote: "16×24″ archival print",
    paymentLink: ""
  },
  {
    id: "river-bend-print",
    title: "River Bend",
    category: "Drone",
    description: "The Mississippi carving through the city, from 400 feet.",
    image: "assets/photos/drone-02.svg",
    price: "$85",
    sizeNote: "16×24″ archival print",
    paymentLink: ""
  }
];
