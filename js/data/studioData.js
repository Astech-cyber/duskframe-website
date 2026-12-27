/**
 * Single source of truth for duskframe static content, navigation,
 * process steps, testimonials, FAQs, and fallback data.
 */

export const STUDIO_INFO = {
  name: "duskframe",
  tagline: "Held in light.",
  email: "hello@duskframe.com",
  handle: "@duskframe",
  bookingSeason: "Booking 2027 dates now",
  credit: "All photographs and film frames by duskframe."
};

export const NAV_LINKS = [
  { label: "Home", href: "index.html", anchor: "index.html", key: "home" },
  { label: "Work", href: "work.html", anchor: "work.html", key: "work" },
  { label: "Packages", href: "packages.html", anchor: "packages.html", key: "packages" },
  { label: "Process", href: "index.html#process", anchor: "#process", key: "process" },
  { label: "FAQ", href: "index.html#faq", anchor: "#faq", key: "faq" },
  { label: "Book", href: "book.html", anchor: "book.html", key: "book" }
];

export const MARQUEE_TEXT =
  "WEDDINGS · PORTRAITS · COMMERCIAL · FILM · PHOTOGRAPHY · NATURAL LIGHT · EDITED BY HAND ·";

export const HERO_SLIDES = [
  {
    src: "assets/images/hero-dusk.jpg",
    alt: "Couple laughing under warm string lights at dusk"
  },
  {
    src: "assets/images/gallery-01-como.jpg",
    alt: "Bride and groom walking beneath lantern-lit stone arches at Lake Como"
  },
  {
    src: "assets/images/gallery-05-vienna.jpg",
    alt: "Cellist seated beside a tall window in blue-hour light"
  },
  {
    src: "assets/images/gallery-03-paros.jpg",
    alt: "Boutique Mediterranean courtyard pool illuminated at dusk"
  },
  {
    src: "assets/images/gallery-04-seville.jpg",
    alt: "First dance under outdoor string lights in Seville"
  },
  {
    src: "assets/images/gallery-08-bigsur.jpg",
    alt: "Couple embracing on a coastal cliff at sunset in Big Sur"
  }
];

export const HERO_PREVIEW_CARDS = [
  {
    src: "assets/images/gallery-02-copenhagen.jpg",
    alt: "Architect sketching at timber desk in natural window light",
    label: "PORTRAIT · COPENHAGEN",
    category: "portraits"
  },
  {
    src: "assets/images/gallery-01-como.jpg",
    alt: "Bride and groom walking under stone arches at Lake Como",
    label: "WEDDING · LAKE COMO",
    category: "weddings"
  },
  {
    src: "assets/images/gallery-05-vienna.jpg",
    alt: "Cellist in natural blue-hour light",
    label: "PORTRAIT · VIENNA",
    category: "portraits"
  }
];

export const HERO_STARTING_RATES = [
  {
    category: "WEDDINGS",
    detail: "Elopements to full-day documentary coverage",
    price: "From $1,800",
    href: "packages.html?category=weddings"
  },
  {
    category: "PORTRAITS",
    detail: "Personal brand, artist & family sittings",
    price: "From $350",
    href: "packages.html?category=portraits"
  },
  {
    category: "COMMERCIAL",
    detail: "Hospitality, dining & brand film licensing",
    price: "From $1,500",
    href: "packages.html?category=commercial"
  }
];

export const ETHOS_STATS = [
  { value: "7 days", label: "PORTRAIT DELIVERY" },
  { value: "6 wks", label: "WEDDING DELIVERY" },
  { value: "10 days", label: "COMMERCIAL EDIT" },
  { value: "24 hrs", label: "INQUIRY REPLY" }
];

export const PROCESS_STEPS = [
  {
    number: "01.",
    title: "Tell us the date",
    description: "Share your date, location, and what matters most. We reply within 24 hours."
  },
  {
    number: "02.",
    title: "Plan the day together",
    description: "A 25% retainer holds the date. We build a light-first timeline on a quick call."
  },
  {
    number: "03.",
    title: "We shoot, you relax",
    description: "Quiet presence, natural direction, and zero staged checklists."
  },
  {
    number: "04.",
    title: "Receive your gallery",
    description: "Portraits in 7 days, commercial in 10 days, weddings in 6 weeks with full print rights."
  }
];

export const TESTIMONIALS = [
  {
    quote: "“We forgot she was even there. The photos looked like how the day felt.”",
    meta: "MAYA AND BEN · WEDDING · DELIVERED IN 5 WEEKS, 460 IMAGES"
  },
  {
    quote: "“First portrait of myself I have ever shared without apologizing.”",
    meta: "DR. LENA K. · PERSONAL BRAND · 30 IMAGES IN 6 DAYS"
  },
  {
    quote: "“They understood the product in one meeting. The campaign shipped in a week.”",
    meta: "ORCHARD & RYE · COMMERCIAL · 38 LICENSED FRAMES"
  }
];

export const FAQS = [
  {
    question: "How far in advance should we book?",
    answer:
      "Most wedding couples book 9 to 14 months ahead. Portrait and commercial sessions are typically booked 2 to 6 weeks in advance."
  },
  {
    question: "What is the delivery timeline?",
    answer:
      "Portraits are delivered in 7 days, commercial galleries in 10 working days, and full wedding galleries in 6 weeks. Highlight films arrive alongside your stills."
  },
  {
    question: "Do you travel?",
    answer:
      "Yes. We work locally and travel worldwide for weddings, hospitality campaigns, and editorial commissions with transparent travel quotes upfront."
  },
  {
    question: "Can we add film to a photo package?",
    answer:
      "Yes. Highlight film coverage can be added to any wedding, portrait, or commercial package starting from $900."
  },
  {
    question: "What is your cancellation and rescheduling policy?",
    answer:
      "A 25% retainer holds your date, with the balance due 14 days before the shoot. Every booking includes one free date change with at least 30 days notice."
  },
  {
    question: "Who owns the image rights?",
    answer:
      "Wedding and portrait clients receive full personal print and sharing rights. Commercial packages include licensed web, social, and print usage tailored to the tier."
  }
];

export const FOOTER_COLUMNS = [
  {
    title: "STUDIO",
    links: [
      { label: "About & Ethos", href: "index.html#about" },
      { label: "Selected Work", href: "work.html" },
      { label: "Packages & Pricing", href: "packages.html" },
      { label: "Check Your Date", href: "book.html" }
    ]
  },
  {
    title: "SERVICES",
    links: [
      { label: "Weddings", href: "work.html#work-weddings" },
      { label: "Portraits", href: "work.html#work-portraits" },
      { label: "Commercial", href: "work.html#work-commercial" },
      { label: "Film Add-On", href: "packages.html#addons" }
    ]
  },
  {
    title: "CONNECT",
    links: [
      { label: "hello@duskframe.com", href: "mailto:hello@duskframe.com" },
      { label: "@duskframe", href: "https://instagram.com/duskframe", external: true },
      { label: "Booking 2027", href: "book.html" },
      { label: "FAQ", href: "index.html#faq" }
    ]
  }
];

export const BOOKED_DATES = [
  { date: "2027-05-15", category: "weddings", location: "Lake Como" },
  { date: "2027-06-12", category: "weddings", location: "Tuscany" },
  { date: "2027-06-19", category: "weddings", location: "Mallorca" },
  { date: "2027-07-03", category: "commercial", location: "Paros" },
  { date: "2027-08-21", category: "weddings", location: "Amalfi" },
  { date: "2027-09-11", category: "weddings", location: "Seville" }
];

export const PORTFOLIO_DATA = [
  {
    id: "df-01",
    category: "weddings",
    categoryLabel: "WEDDING",
    location: "LAKE COMO",
    title: "Evening walk beneath stone arches",
    exif: "WEDDING · LAKE COMO · 35MM · F/1.8",
    alt: "Bride and groom walking hand in hand under a lantern-lit stone colonnade beside Lake Como at dusk",
    src: "assets/images/gallery-01-como.jpg",
    width: 1000,
    height: 1352
  },
  {
    id: "df-02",
    category: "portraits",
    categoryLabel: "PORTRAIT",
    location: "COPENHAGEN",
    title: "Architect at her drafting table",
    exif: "PORTRAIT · COPENHAGEN · 50MM · F/2.0",
    alt: "Female architect smiling while sketching architectural plans at a timber desk in natural window light",
    src: "assets/images/gallery-02-copenhagen.jpg",
    width: 1000,
    height: 1352
  },
  {
    id: "df-03",
    category: "commercial",
    categoryLabel: "COMMERCIAL",
    location: "PAROS",
    title: "Courtyard pool at blue hour",
    exif: "COMMERCIAL · PAROS · 24MM · F/2.8",
    alt: "Boutique Mediterranean hotel courtyard with illuminated pool and warm tungsten lanterns at dusk",
    src: "assets/images/gallery-03-paros.jpg",
    width: 1000,
    height: 754
  },
  {
    id: "df-04",
    category: "weddings",
    categoryLabel: "WEDDING",
    location: "SEVILLE",
    title: "First dance under courtyard lights",
    exif: "WEDDING · SEVILLE · 35MM · F/1.4",
    alt: "Couple dancing in a stone courtyard surrounded by cheering guests under warm overhead string lights",
    src: "assets/images/gallery-04-seville.jpg",
    width: 1000,
    height: 754
  },
  {
    id: "df-05",
    category: "portraits",
    categoryLabel: "PORTRAIT",
    location: "VIENNA",
    title: "Cellist before evening rehearsal",
    exif: "PORTRAIT · VIENNA · 50MM · F/1.4",
    alt: "Cellist seated beside a tall window at dusk holding her cello in soft blue-hour light",
    src: "assets/images/gallery-05-vienna.jpg",
    width: 1000,
    height: 1352
  },
  {
    id: "df-06",
    category: "commercial",
    categoryLabel: "COMMERCIAL",
    location: "LONDON",
    title: "Natural wine and shared plates",
    exif: "COMMERCIAL · LONDON · 35MM · F/2.0",
    alt: "Warm candlelit restaurant table with a bottle of natural wine, ceramic plates, and diners in conversation",
    src: "assets/images/gallery-06-london.jpg",
    width: 1000,
    height: 1352
  },
  {
    id: "df-07",
    category: "weddings",
    categoryLabel: "WEDDING",
    location: "TUSCANY",
    title: "Vows among the olive trees",
    exif: "WEDDING · TUSCANY · 85MM · F/1.8",
    alt: "Bride wiping away a tear while laughing with the groom during an outdoor ceremony in Tuscany",
    src: "assets/images/gallery-07-tuscany.jpg",
    width: 1000,
    height: 1357
  },
  {
    id: "df-08",
    category: "portraits",
    categoryLabel: "PORTRAIT",
    location: "BIG SUR",
    title: "Last amber over the Pacific",
    exif: "PORTRAIT · BIG SUR · 35MM · F/2.0",
    alt: "Couple embracing on a coastal cliff overlooking the ocean as the sun sets behind dark clouds",
    src: "assets/images/gallery-08-bigsur.jpg",
    width: 1000,
    height: 754
  },
  {
    id: "df-09",
    category: "commercial",
    categoryLabel: "COMMERCIAL",
    location: "KYOTO",
    title: "Botanical apothecary still life",
    exif: "COMMERCIAL · KYOTO · 50MM · F/2.8",
    alt: "Amber glass skincare dropper bottles arranged on a travertine stone slab in morning window shadows",
    src: "assets/images/gallery-09-kyoto.jpg",
    width: 1000,
    height: 1009
  },
  {
    id: "df-10",
    category: "weddings",
    categoryLabel: "WEDDING",
    location: "MALLORCA",
    title: "Candlelit table on the ridge",
    exif: "WEDDING · MALLORCA · 28MM · F/2.0",
    alt: "Long outdoor wedding reception table lit by dozens of taper candles beneath olive trees at blue hour",
    src: "assets/images/gallery-10-mallorca.jpg",
    width: 1000,
    height: 562
  },
  {
    id: "df-11",
    category: "portraits",
    categoryLabel: "PORTRAIT",
    location: "LISBON",
    title: "Golden hour in frame",
    exif: "PORTRAIT · LISBON · 50MM · F/1.8",
    alt: "Close-up of a camera LCD screen displaying a warm sunlit portrait of a woman in Lisbon",
    src: "assets/images/gallery-11-lisbon.jpg",
    width: 1000,
    height: 1346
  },
  {
    id: "df-12",
    category: "weddings",
    categoryLabel: "WEDDING",
    location: "AMALFI",
    title: "Terrace laughter after sunset",
    exif: "WEDDING · AMALFI · 35MM · F/1.8",
    alt: "Bride and groom laughing together on a stone coastal terrace under warm festoon bulbs at dusk",
    src: "assets/images/gallery-12-amalfi.jpg",
    width: 1000,
    height: 562
  }
];

export const PACKAGES_DATA = {
  weddings: [
    {
      id: "weddings-elopement",
      name: "Elopement",
      price: "From $1,800",
      featured: false,
      summary: "Intimate ceremonies with quiet documentary coverage.",
      features: ["3 hours of coverage", "1 photographer", "120 edited images", "Private online gallery"]
    },
    {
      id: "weddings-signature",
      name: "Signature",
      price: "From $3,900",
      featured: true,
      badge: "MOST CHOSEN",
      summary: "Full-day storytelling from morning light to the last dance.",
      features: ["8 hours of coverage", "2 photographers", "450 edited images", "Engagement session", "Heirloom print credit"]
    },
    {
      id: "weddings-cinematic",
      name: "Cinematic",
      price: "From $6,800",
      featured: false,
      summary: "Photography and film captured together by one cohesive team.",
      features: ["Full day coverage", "2 photographers + 1 filmmaker", "600 edited images", "5-minute highlight film", "Ceremony audio edit"]
    }
  ],
  portraits: [
    {
      id: "portraits-mini",
      name: "Mini",
      price: "From $350",
      featured: false,
      summary: "Focused natural-light sitting for a single milestone or portrait.",
      features: ["30 minutes", "1 location", "10 edited images", "7-day gallery delivery"]
    },
    {
      id: "portraits-signature",
      name: "Signature",
      price: "From $650",
      featured: true,
      badge: "MOST CHOSEN",
      summary: "Unhurried session with room for two distinct settings.",
      features: ["90 minutes", "2 looks", "30 edited images", "2 archival prints", "Private online gallery"]
    },
    {
      id: "portraits-brand",
      name: "Personal Brand",
      price: "From $1,100",
      featured: false,
      summary: "Editorial stills and a short motion reel for founders and artists.",
      features: ["Half day", "Studio and location", "60 edited images", "45-second social film", "Full commercial web rights"]
    }
  ],
  commercial: [
    {
      id: "commercial-half",
      name: "Half-Day",
      price: "From $1,500",
      featured: false,
      summary: "Focused product, dining, or interior shoot in ambient light.",
      features: ["4 hours on site", "Up to 15 finished images", "Licensed for web and social", "10-day turnaround"]
    },
    {
      id: "commercial-full",
      name: "Full-Day",
      price: "From $2,800",
      featured: true,
      badge: "MOST CHOSEN",
      summary: "Complete hospitality or lifestyle story with stylist coordination.",
      features: ["8 hours on site", "Up to 40 finished images", "Licensed for web, social, and print", "Stylist coordination", "10-day turnaround"]
    },
    {
      id: "commercial-campaign",
      name: "Campaign",
      price: "Custom quote",
      featured: false,
      summary: "Multi-day production pairing stills, brand film, and direction.",
      features: ["Multi-day production", "Photo and film crew", "Creative direction", "Custom global licensing", "Social cut-downs included"]
    }
  ],
  addons: [
    { id: "film", name: "Highlight film", price: 900, priceLabel: "From $900" },
    { id: "second-shooter", name: "Second photographer", price: 600, priceLabel: "$600" },
    { id: "drone", name: "Drone footage (where permitted)", price: 450, priceLabel: "$450" },
    { id: "rush", name: "Rush delivery in 7 days", price: 400, priceLabel: "$400" },
    { id: "album", name: "Printed heirloom album", price: 750, priceLabel: "$750" },
    { id: "extra-hour", name: "Extra hour of coverage", price: 350, priceLabel: "$350" }
  ]
};
