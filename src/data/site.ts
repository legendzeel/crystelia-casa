import type {
  CategoryItem,
  FaqItem,
  NavLink,
  ProcessStep,
  Product,
  Testimonial,
} from "@/types";

export const SITE = {
  name: "CRYSTELIA CASA",
  tagline: "Art Beyond Ordinary",
  description:
    "Handcrafted resin art — each piece one of a kind. Luxury wall art, trays, coasters, jewelry, and floral preservation.",
  url: "https://crysteliacasa.com",
  email: "atelier@crysteliacasa.com",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  address: "12 Atelier Lane, Indiranagar, Bengaluru 560038",
  hours: [
    { day: "Monday – Friday", time: "10:00 – 19:00" },
    { day: "Saturday", time: "11:00 – 17:00" },
    { day: "Sunday", time: "By appointment" },
  ],
  social: {
    instagram: "https://instagram.com/crysteliacasa",
    pinterest: "https://pinterest.com/crysteliacasa",
    facebook: "https://facebook.com/crysteliacasa",
  },
} as const;

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
];

export const CATEGORIES: CategoryItem[] = [
  {
    slug: "wall-art",
    label: "Wall Art",
    description: "Statement pieces that redefine your walls",
    image:
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80",
  },
  {
    slug: "serving-trays",
    label: "Serving Trays",
    description: "Functional sculpture for the table",
    image:
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&q=80",
  },
  {
    slug: "coasters",
    label: "Coasters",
    description: "Small luxuries for everyday rituals",
    image:
      "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&q=80",
  },
  {
    slug: "clocks",
    label: "Clocks",
    description: "Time, cast in luminous resin",
    image:
      "https://images.unsplash.com/photo-1507643179173-711ee877b23e?w=800&q=80",
  },
  {
    slug: "jewelry",
    label: "Jewelry",
    description: "Wearable fragments of light",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80",
  },
  {
    slug: "nameplates",
    label: "Nameplates",
    description: "Identity, elevated in art",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
  },
  {
    slug: "flower-preservation",
    label: "Flower Preservation",
    description: "Moments suspended in crystal clarity",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80",
  },
  {
    slug: "home-decor",
    label: "Home Decor",
    description: "Objects that transform space",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    slug: "aurora-geode-panel",
    name: "Aurora Geode Panel",
    tagline: "Celestial crystal formations in deep indigo",
    description:
      "A monumental wall panel inspired by geode formations. Layers of indigo, gold leaf, and translucent resin create a luminous depth that shifts with the light of day.",
    price: 28500,
    compareAtPrice: 32000,
    category: "wall-art",
    categoryLabel: "Wall Art",
    images: [
      {
        src: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1200&q=85",
        alt: "Aurora Geode Panel front view",
      },
      {
        src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200&q=85",
        alt: "Aurora Geode Panel detail",
      },
      {
        src: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=1200&q=85",
        alt: "Aurora Geode Panel in situ",
      },
      {
        src: "https://images.unsplash.com/photo-1515405295579-ba7b45403062?w=1200&q=85",
        alt: "Aurora Geode Panel texture close-up",
      },
    ],
    featured: true,
    editorsChoice: true,
    materials: ["Premium epoxy resin", "24k gold leaf", "Mineral pigments"],
    dimensions: "90 × 60 × 4 cm",
    weight: "4.2 kg",
    handmade: true,
    care: [
      "Dust gently with a soft microfiber cloth",
      "Avoid direct prolonged sunlight",
      "Clean with mild soapy water only",
      "Do not use abrasive cleaners",
    ],
    availability: "in-stock",
    story:
      "Inspired by the northern lights reflected in polar ice. Each pour was timed to capture iridescent layers that catch ambient light like a living jewel.",
    tags: ["statement", "gold", "indigo"],
  },
  {
    id: "2",
    slug: "champagne-tide-tray",
    name: "Champagne Tide Tray",
    tagline: "Oceanic gold for the modern table",
    description:
      "An elegant serving tray with flowing champagne and pearl pigments. The surface catches candlelight like still water at dusk.",
    price: 8900,
    category: "serving-trays",
    categoryLabel: "Serving Trays",
    images: [
      {
        src: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1200&q=85",
        alt: "Champagne Tide Tray",
      },
      {
        src: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=1200&q=85",
        alt: "Champagne Tide Tray styled",
      },
      {
        src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=85",
        alt: "Champagne Tide Tray detail",
      },
    ],
    featured: true,
    editorsChoice: false,
    materials: ["Food-safe epoxy resin", "Gold mica", "Walnut handles"],
    dimensions: "45 × 30 × 3 cm",
    weight: "1.8 kg",
    handmade: true,
    care: [
      "Hand wash only",
      "Wipe dry immediately",
      "Avoid extreme heat",
      "Do not microwave",
    ],
    availability: "in-stock",
    story:
      "Named for the golden hour tide along the Konkan coast — soft champagne swirls frozen mid-motion.",
    tags: ["entertaining", "gold", "functional"],
  },
  {
    id: "3",
    slug: "obsidian-petal-coasters",
    name: "Obsidian Petal Coasters",
    tagline: "Set of four — black gold blooms",
    description:
      "A set of four coasters with delicate floral motifs suspended in deep obsidian resin, edged with fine gold.",
    price: 4200,
    category: "coasters",
    categoryLabel: "Coasters",
    images: [
      {
        src: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=1200&q=85",
        alt: "Obsidian Petal Coasters",
      },
      {
        src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=85",
        alt: "Coasters on marble surface",
      },
    ],
    featured: true,
    editorsChoice: true,
    materials: ["Epoxy resin", "Dried botanicals", "Gold foil"],
    dimensions: "10 × 10 × 0.8 cm each",
    weight: "480 g set",
    handmade: true,
    care: ["Wipe with damp cloth", "Avoid soaking", "Store flat"],
    availability: "in-stock",
    story:
      "Pressed petals from a monsoon garden, preserved forever in glossy black.",
    tags: ["set", "botanical", "gift"],
  },
  {
    id: "4",
    slug: "lumen-geode-clock",
    name: "Lumen Geode Clock",
    tagline: "Time, crystallized",
    description:
      "A sculptural wall clock with crystalline resin formations and brushed brass hands. Silent quartz movement.",
    price: 12500,
    category: "clocks",
    categoryLabel: "Clocks",
    images: [
      {
        src: "https://images.unsplash.com/photo-1507643179173-711ee877b23e?w=1200&q=85",
        alt: "Lumen Geode Clock",
      },
      {
        src: "https://images.unsplash.com/photo-1507643179173-711ee877b23e?w=1200&q=85",
        alt: "Clock detail",
      },
    ],
    featured: false,
    editorsChoice: true,
    materials: ["Epoxy resin", "Brass hardware", "Silent quartz"],
    dimensions: "35 cm diameter × 4 cm",
    weight: "1.2 kg",
    handmade: true,
    care: [
      "Dust regularly",
      "Replace battery annually",
      "Avoid moisture near mechanism",
    ],
    availability: "made-to-order",
    leadTime: "2–3 weeks",
    story:
      "Designed to make time feel luxurious — every glance becomes a moment of beauty.",
    tags: ["functional", "brass", "statement"],
  },
  {
    id: "5",
    slug: "golden-dew-pendant",
    name: "Golden Dew Pendant",
    tagline: "A drop of captured light",
    description:
      "A delicate pendant with a suspended gold fleck in crystal-clear resin, hung on a fine gold-filled chain.",
    price: 3800,
    category: "jewelry",
    categoryLabel: "Jewelry",
    images: [
      {
        src: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&q=85",
        alt: "Golden Dew Pendant",
      },
      {
        src: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&q=85",
        alt: "Pendant worn",
      },
    ],
    featured: true,
    editorsChoice: false,
    materials: ["Crystal resin", "24k gold flecks", "Gold-filled chain"],
    dimensions: "Pendant 2.5 cm · Chain 45 cm",
    weight: "8 g",
    handmade: true,
    care: [
      "Remove before swimming",
      "Store in soft pouch",
      "Wipe with jewelry cloth",
    ],
    availability: "in-stock",
    story: "Inspired by morning dew catching sunrise on a gold leaf.",
    tags: ["wearable", "gift", "delicate"],
  },
  {
    id: "6",
    slug: "atelier-nameplate",
    name: "Atelier Nameplate",
    tagline: "Your name, as art",
    description:
      "A custom resin nameplate with hand-lettered calligraphy and metallic accents. Perfect for doors, desks, or studio entrances.",
    price: 5500,
    category: "nameplates",
    categoryLabel: "Nameplates",
    images: [
      {
        src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=85",
        alt: "Atelier Nameplate",
      },
      {
        src: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&q=85",
        alt: "Nameplate detail",
      },
    ],
    featured: false,
    editorsChoice: false,
    materials: ["Epoxy resin", "Custom lettering", "Metallic pigments"],
    dimensions: "30 × 12 × 1.5 cm",
    weight: "650 g",
    handmade: true,
    care: ["Wipe gently", "Indoor use recommended"],
    availability: "made-to-order",
    leadTime: "10–14 days",
    story:
      "Each nameplate is lettered by hand — no two are ever identical.",
    tags: ["custom", "gift", "personal"],
  },
  {
    id: "7",
    slug: "eternal-bloom-keepsake",
    name: "Eternal Bloom Keepsake",
    tagline: "Wedding flowers, forever",
    description:
      "Preserve your wedding bouquet or cherished blooms in a luminous resin sculpture. Available in dome, block, or floating frame formats.",
    price: 18500,
    category: "flower-preservation",
    categoryLabel: "Flower Preservation",
    images: [
      {
        src: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&q=85",
        alt: "Eternal Bloom Keepsake",
      },
      {
        src: "https://images.unsplash.com/photo-1462275646964-a0e722e7ae48?w=1200&q=85",
        alt: "Preserved flowers detail",
      },
      {
        src: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=85",
        alt: "Keepsake in light",
      },
    ],
    featured: true,
    editorsChoice: true,
    materials: ["Museum-grade resin", "Your dried flowers", "Optional gold"],
    dimensions: "Custom — typically 20–30 cm",
    weight: "Varies",
    handmade: true,
    care: [
      "Keep away from extreme heat",
      "Dust with soft brush",
      "Display indoors",
    ],
    availability: "made-to-order",
    leadTime: "4–6 weeks",
    story:
      "We carefully dry, arrange, and cast your blooms so a single day can live forever.",
    tags: ["wedding", "custom", "keepsake"],
  },
  {
    id: "8",
    slug: "marble-mist-vessel",
    name: "Marble Mist Vessel",
    tagline: "Sculptural vessel for quiet spaces",
    description:
      "A decorative vessel with soft marble swirls in cream and dove grey. Holds dried stems or stands alone as sculpture.",
    price: 7200,
    category: "home-decor",
    categoryLabel: "Home Decor",
    images: [
      {
        src: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&q=85",
        alt: "Marble Mist Vessel",
      },
      {
        src: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=85",
        alt: "Vessel styled",
      },
    ],
    featured: false,
    editorsChoice: true,
    materials: ["Epoxy resin", "Mineral pigments", "Sealed interior"],
    dimensions: "18 × 18 × 22 cm",
    weight: "1.5 kg",
    handmade: true,
    care: [
      "Not for liquids long-term",
      "Wipe exterior gently",
      "Use dried botanicals only",
    ],
    availability: "in-stock",
    story:
      "Soft as morning fog over marble — a study in restraint and texture.",
    tags: ["sculptural", "neutral", "minimal"],
  },
  {
    id: "9",
    slug: "solstice-horizon-panel",
    name: "Solstice Horizon Panel",
    tagline: "Where sky meets molten gold",
    description:
      "A wide horizontal panel with gradient sunset tones and a horizon of liquid gold leaf. Designed for above sofas and console tables.",
    price: 34500,
    category: "wall-art",
    categoryLabel: "Wall Art",
    images: [
      {
        src: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1200&q=85",
        alt: "Solstice Horizon Panel",
      },
      {
        src: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1200&q=85",
        alt: "Horizon detail",
      },
    ],
    featured: true,
    editorsChoice: false,
    materials: ["Epoxy resin", "Gold leaf", "Sunset pigments"],
    dimensions: "120 × 50 × 3.5 cm",
    weight: "5.1 kg",
    handmade: true,
    care: [
      "Hang with provided hardware",
      "Avoid direct sun",
      "Dust with microfiber",
    ],
    availability: "in-stock",
    story:
      "Painted from memory of a winter solstice sunset — warm, fleeting, eternal.",
    tags: ["large", "sunset", "gold"],
  },
  {
    id: "10",
    slug: "noir-wave-tray",
    name: "Noir Wave Tray",
    tagline: "Midnight currents in gloss",
    description:
      "Deep black resin with silver-white wave patterns. A dramatic centerpiece for contemporary interiors.",
    price: 9800,
    category: "serving-trays",
    categoryLabel: "Serving Trays",
    images: [
      {
        src: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=1200&q=85",
        alt: "Noir Wave Tray",
      },
      {
        src: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1200&q=85",
        alt: "Tray texture",
      },
    ],
    featured: false,
    editorsChoice: false,
    materials: ["Food-safe resin", "Silver mica", "Black pigment"],
    dimensions: "50 × 28 × 3 cm",
    weight: "2.0 kg",
    handmade: true,
    care: ["Hand wash", "Wipe dry", "No dishwasher"],
    availability: "in-stock",
    story: "Inspired by moonlit waves on volcanic sand beaches.",
    tags: ["dramatic", "entertaining", "noir"],
  },
  {
    id: "11",
    slug: "pearl-garden-coasters",
    name: "Pearl Garden Coasters",
    tagline: "Soft white botanicals in pearl",
    description:
      "Four pearlescent coasters with embedded white florals and subtle gold veins. Ethereal and gift-ready.",
    price: 3900,
    category: "coasters",
    categoryLabel: "Coasters",
    images: [
      {
        src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=85",
        alt: "Pearl Garden Coasters",
      },
      {
        src: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=1200&q=85",
        alt: "Coaster set",
      },
    ],
    featured: false,
    editorsChoice: false,
    materials: ["Epoxy resin", "Pearl pigment", "Dried florals"],
    dimensions: "10 × 10 × 0.8 cm each",
    weight: "460 g set",
    handmade: true,
    care: ["Wipe clean", "Avoid soaking"],
    availability: "in-stock",
    story: "A whisper of a white garden after rain.",
    tags: ["gift", "pearl", "soft"],
  },
  {
    id: "12",
    slug: "celestial-orbit-clock",
    name: "Celestial Orbit Clock",
    tagline: "Planetary rings of resin and brass",
    description:
      "An orbital wall clock with concentric resin rings in translucent blues and gold. Minimal indices, maximal presence.",
    price: 15800,
    category: "clocks",
    categoryLabel: "Clocks",
    images: [
      {
        src: "https://images.unsplash.com/photo-1507643179173-711ee877b23e?w=1200&q=85",
        alt: "Celestial Orbit Clock",
      },
      {
        src: "https://images.unsplash.com/photo-1507643179173-711ee877b23e?w=1200&q=85",
        alt: "Clock rings detail",
      },
    ],
    featured: true,
    editorsChoice: false,
    materials: ["Epoxy resin", "Brass", "Silent movement"],
    dimensions: "40 cm diameter",
    weight: "1.4 kg",
    handmade: true,
    care: ["Dust gently", "Indoor only"],
    availability: "made-to-order",
    leadTime: "3 weeks",
    story: "An homage to orreries — time as celestial motion.",
    tags: ["statement", "brass", "celestial"],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Ananya Mehta",
    location: "Mumbai",
    quote:
      "The Aurora panel transformed our living room. Guests always stop and ask about it — it feels like we own a piece of a gallery.",
    rating: 5,
    product: "Aurora Geode Panel",
  },
  {
    id: "2",
    name: "James Chen",
    location: "Singapore",
    quote:
      "Crystelia preserved our wedding flowers with such care. Opening the package felt emotional — our day, suspended in light.",
    rating: 5,
    product: "Eternal Bloom Keepsake",
  },
  {
    id: "3",
    name: "Priya & Arjun",
    location: "Bengaluru",
    quote:
      "Every coaster is a miniature artwork. The packaging alone felt like unwrapping something from a Paris atelier.",
    rating: 5,
    product: "Obsidian Petal Coasters",
  },
  {
    id: "4",
    name: "Sofia Laurent",
    location: "Dubai",
    quote:
      "I collect design objects globally. Crystelia's pieces hold their own beside gallery editions — rare craftsmanship.",
    rating: 5,
    product: "Solstice Horizon Panel",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 1,
    title: "Concept",
    subtitle: "The spark",
    description:
      "Every piece begins with emotion — a colour memory, a landscape, a story you want to live with. We listen, sketch, and dream.",
  },
  {
    id: 2,
    title: "Design",
    subtitle: "Composition",
    description:
      "Proportions, flow, and negative space are refined. We plan pigment paths like a choreographer maps movement.",
  },
  {
    id: 3,
    title: "Pigment Selection",
    subtitle: "The palette",
    description:
      "Mineral pigments, mica, gold leaf, and botanicals are curated by hand. Each colour is tested for depth and light.",
  },
  {
    id: 4,
    title: "Mixing",
    subtitle: "Alchemy",
    description:
      "Resin and hardener are measured with precision. Temperature and humidity are watched like a sommelier watches a cellar.",
  },
  {
    id: 5,
    title: "Pouring",
    subtitle: "The dance",
    description:
      "Layers are poured in deliberate gestures. Gravity, viscosity, and timing create patterns no machine can replicate.",
  },
  {
    id: 6,
    title: "Torch",
    subtitle: "Clarity",
    description:
      "A gentle flame releases air, revealing glass-like clarity. Surfaces settle into luminous stillness.",
  },
  {
    id: 7,
    title: "Curing",
    subtitle: "Patience",
    description:
      "Pieces rest in controlled conditions for days. Slow curing ensures strength, gloss, and lasting brilliance.",
  },
  {
    id: 8,
    title: "Finishing",
    subtitle: "Refinement",
    description:
      "Edges are polished, backs are sealed, and details are perfected by hand until the piece feels complete.",
  },
  {
    id: 9,
    title: "Packaging",
    subtitle: "Ceremony",
    description:
      "Wrapped in tissue, nestled in custom boxes, sealed with our mark — unboxing is part of the experience.",
  },
  {
    id: 10,
    title: "Delivered",
    subtitle: "Yours",
    description:
      "Your artwork arrives ready to hang or display. A certificate of authenticity accompanies every unique piece.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "1",
    question: "Is every piece truly unique?",
    answer:
      "Yes. Resin reacts to temperature, pour technique, and pigment flow — no two pieces can ever be identical. We celebrate that singularity.",
  },
  {
    id: "2",
    question: "Do you accept custom commissions?",
    answer:
      "Absolutely. Share your vision, palette, and space — we'll create a one-of-a-kind piece tailored to you. Lead times vary by complexity.",
  },
  {
    id: "3",
    question: "How long does curing take?",
    answer:
      "Most pieces cure for 72 hours to a week depending on thickness. Flower preservation and large panels may take longer.",
  },
  {
    id: "4",
    question: "Are trays and coasters food-safe?",
    answer:
      "Yes — our functional pieces use food-safe resin formulations. Avoid extreme heat and always hand wash.",
  },
  {
    id: "5",
    question: "Do you ship internationally?",
    answer:
      "We ship worldwide with insured, art-grade packaging. Shipping costs are calculated at checkout based on destination.",
  },
  {
    id: "6",
    question: "What is your return policy?",
    answer:
      "Due to the unique nature of handmade art, we accept returns within 7 days only if the piece arrives damaged. We'll make it right.",
  },
];

export const INSTAGRAM_IMAGES = [
  "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&q=80",
  "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80",
  "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&q=80",
  "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80",
  "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600&q=80",
  "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600&q=80",
];

export const STATS = [
  { value: 1200, suffix: "+", label: "Unique Pieces Created" },
  { value: 38, suffix: "", label: "Countries Reached" },
  { value: 100, suffix: "%", label: "Handmade" },
  { value: 4.9, suffix: "", label: "Average Rating", decimals: 1 },
];
