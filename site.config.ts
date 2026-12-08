import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Hilaal Beauty Lab",
  tagline: "Luxury bridal makeup and hair in Mississauga, with mobile service across the GTA.",
  category: "Bridal makeup and hair",
  schemaType: "BeautySalon",
  area: "Mississauga, ON",
  siteUrl: "https://hilaal-beauty-lab-ca.vercel.app",

  theme: {
    preset: "salon-chic",
    colors: { accent: "#72654d" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Bridal makeup and hair in the GTA",
    headline: "Luxury bridal glam for your special day",
    subhead: "Hilaal Beauty Lab is a luxury bridal makeup and hair studio based in Mississauga, with mobile appointments across the GTA. From bridal and nikah to henna nights, engagements, bridal showers and party glam, we create soft, polished looks for every celebration. Now booking 2026 to 2027.",
    primaryCta: { label: "DM to book", href: "https://ig.me/m/hilaal_beauty_lab" },
    images: [
      { src: "/images/post-3.jpg", alt: "A bride with soft glam makeup, a veil and a sparkling necklace by Hilaal Beauty Lab", width: 2913, height: 3398 },
      { src: "/images/post-16.jpg", alt: "A bride in a red embroidered outfit with soft glam makeup and Hollywood waves by Hilaal Beauty Lab", width: 3024, height: 4032 },
      { src: "/images/post-12.jpg", alt: "A bride with traditional gold jewellery and soft glam makeup by Hilaal Beauty Lab", width: 2672, height: 3568 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Bridal makeup and hair",
    "Henna night, engagement and nikah glam",
    "Bridal shower, party and VIP glam",
    "Mobile appointments across the GTA",
  ],

  about: {
    title: "Welcome to Hilaal Beauty Lab",
    body: [
      "Hilaal Beauty Lab creates luxury bridal makeup and hair for brides, events and special occasions. Recent looks include soft pink glam with vintage waves, emerald tones, classic red bridal glam and timeless traditional bridal styles.",
      "We are based in Mississauga and offer mobile appointments across the GTA. We are now booking 2026 to 2027. DM to reserve your date, or call +1 (437) 873-8776.",
    ],
    image: { src: "/images/post-16.jpg", alt: "A bride in a red embroidered outfit with soft glam makeup and Hollywood waves by Hilaal Beauty Lab", width: 3024, height: 4032 },
  },

  menu: {
    label: "Services",
    title: "Makeup and hair services",
    variant: "list",
    showPrices: false,
    priceNote: "DM for bookings and availability, or call +1 (437) 873-8776.",
    groups: [
      {
        title: "Glam",
        items: [
          { name: "Bridal makeup and hair", description: "Polished bridal looks with soft glam makeup and styled waves." },
          { name: "Henna night, engagement and nikah glam", description: "Elegant glam for your henna night, engagement and nikah." },
          { name: "Bridal shower, party and VIP glam", description: "Glam for bridal showers, parties and VIP events." },
          { name: "Non bridal soft glam and hairstyling", description: "Soft glam and hairstyling for birthdays and other special days." },
          { name: "Mobile appointments", description: "Mobile service across the GTA." },
        ],
      },
    ],
    footnote: "Now booking 2026 to 2027. Mississauga, mobile across the GTA.",
  },

  gallery: {
    title: "Recent looks",
    items: [
      { src: "/images/post-3.jpg", width: 2913, height: 3398, alt: "A bride with soft glam makeup, a veil and a sparkling necklace by Hilaal Beauty Lab", caption: "Bridal glam", href: "https://www.instagram.com/p/Df6Ta3Mlmnq/" },
      { src: "/images/post-16.jpg", width: 3024, height: 4032, alt: "A bride in a red embroidered outfit with soft glam makeup and Hollywood waves by Hilaal Beauty Lab", caption: "Red bridal glam", href: "https://www.instagram.com/p/DdXpMv7jI49/" },
      { src: "/images/post-12.jpg", width: 2672, height: 3568, alt: "A bride with traditional gold jewellery and soft glam makeup by Hilaal Beauty Lab", caption: "Traditional bridal look", href: "https://www.instagram.com/p/Ddcu8n-DMfl/" },
      { src: "/images/post-2.jpg", width: 1215, height: 2160, alt: "Soft pink glam with vintage waves by Hilaal Beauty Lab", caption: "Soft pink glam", href: "https://www.instagram.com/p/DgbNM0dx8A9/" },
      { src: "/images/post-6.jpg", width: 1215, height: 2160, alt: "A bride in a lace gown and veil with soft bridal makeup by Hilaal Beauty Lab", caption: "Lace and veil bridal look", href: "https://www.instagram.com/p/De3MKwDO1oD/" },
      { src: "/images/post-11.jpg", width: 1215, height: 2160, alt: "An emerald green outfit with defined eyes and soft glam by Hilaal Beauty Lab", caption: "Emerald elegance", href: "https://www.instagram.com/p/DeA9GKKswqK/" },
      { src: "/images/post-1.jpg", width: 720, height: 1280, alt: "A colourful embroidered outfit with glam makeup by Hilaal Beauty Lab", caption: "Event glam", href: "https://www.instagram.com/p/DgmJVeEREsj/" },
      { src: "/images/post-7.jpg", width: 1217, height: 2160, alt: "Defined eyes and soft waves on a black ruffled dress by Hilaal Beauty Lab", caption: "Soft waves and defined eyes", href: "https://www.instagram.com/p/Denk74wsPR_/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "hilaal_beauty_lab",
    embeds: ["https://www.instagram.com/p/Df6Ta3Mlmnq/", "https://www.instagram.com/p/DdXpMv7jI49/", "https://www.instagram.com/p/Ddcu8n-DMfl/"],
  },

  order: {
    label: "How to book",
    title: "Reserve your special day",
    intro: "DM to reserve your special day, or call +1 (437) 873-8776. Hilaal Beauty Lab is based in Mississauga, with mobile appointments across the GTA. Now booking 2026 to 2027.",
    headerCtaLabel: "DM to book",
    dmMessage: "Hi Hilaal Beauty Lab! I would like to book makeup and hair.\nEvent date:\nEvent type:\nLocation:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/hilaal_beauty_lab" },
      { label: "Call 437-873-8776", href: "tel:+14378738776" },
    ],
    note: "Mississauga, ON. Mobile across the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "DM on Instagram for bookings and availability, or call +1 (437) 873-8776." },
    { q: "Do you offer mobile service?", a: "Yes, mobile appointments are available across the GTA." },
    { q: "Are you booking for next year?", a: "Yes, we are now booking 2026 to 2027." },
  ],

  contact: {
    title: "Contact",
    area: "Mississauga, ON",
    phone: "437-873-8776",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/hilaal_beauty_lab/" },
    ],
  },

  seo: {
    title: "Hilaal Beauty Lab | Bridal makeup and hair in Mississauga",
    description: "Luxury bridal makeup and hair in Mississauga, with mobile service across the GTA. Bridal, henna, engagement, nikah, bridal shower and party glam. Now booking 2026 to 2027.",
    keywords: ["Hilaal Beauty Lab", "bridal makeup Mississauga", "GTA makeup artist", "bridal hair GTA"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
