import { FLAVORS, PRODUCTS } from "@/lib/menu";
import { HOURS, MAPS_URL, PHONE, PHONE_TEXT, SINCE, SITE_URL } from "@/lib/site";

export const TITLE = "Pasticeri Tori | Cakes, Pastries & Ice Cream in Berat, Albania";
export const DESCRIPTION = `A must-try sweet stop in Berat. Handmade cakes, Albanian desserts and ice cream on Rruga Antipatrea since ${SINCE}. Start with the Mont Blanc.`;

export const INTRO = `Pasticeri Tori is a pastry, cake and ice cream shop in the old town of Berat, Albania. We have made our sweets by hand since ${SINCE}. If you are visiting Berat, make this your sweet stop.`;

// Flavour names inside a sentence: lower case, except brand and place names.
const flavours = FLAVORS.map(f => (/^(Lotus|Dubai|Ferrero)/.test(f.en) ? f.en : f.en.toLowerCase()));

// Shown in the footer and repeated in the search data, so both always say the same.
export const FAQ = [
  {
    q: "What sweet should I try in Berat?",
    a: "Mont Blanc at Pasticeri Tori. It is a Berat tradition: layers of cream with toasted almonds, served in a cup. After that, try zup, ekmek me kadaif and a slice of tabosh, our almond cake.",
  },
  {
    q: "Where can I find Pasticeri Tori?",
    a: "On Rruga Antipatrea in Berat, Albania, in the old town.",
    link: { href: MAPS_URL, label: "Get directions" },
  },
  {
    q: "When is Pasticeri Tori open?",
    a: `Every day, from ${HOURS.opens} to ${HOURS.closes}.`,
  },
  {
    q: "Where can I get ice cream in Berat?",
    a: `At Pasticeri Tori, in a cup or a cone. Our flavours: ${flavours.slice(0, -1).join(", ")} and ${flavours.at(-1)}.`,
  },
  {
    q: "Which Albanian desserts do you make?",
    a: "Zup, a soft cream pudding with toasted almonds. Ekmek me kadaif, shredded pastry with cream and cinnamon. Bakllava, layered with walnuts and syrup. And tabosh, a layered cake covered in almonds.",
  },
  {
    q: "Can I order a cake?",
    a: `Yes. Send us a message on WhatsApp at ${PHONE_TEXT} and tell us what you need.`,
  },
];

const id = name => `${SITE_URL}/#${name}`;
const item = (name, description, image) => ({ "@type": "MenuItem", name, description, image: `${SITE_URL}${image}` });

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": id("website"),
      url: `${SITE_URL}/`,
      name: "Pasticeri Tori",
      alternateName: ["Pastiçeri Tori", "Pasticeri Tori Berat"],
      inLanguage: ["en", "sq"],
      publisher: { "@id": id("business") },
    },
    {
      "@type": "WebPage",
      "@id": id("webpage"),
      url: `${SITE_URL}/`,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: { "@id": id("website") },
      about: { "@id": id("business") },
      primaryImageOfPage: `${SITE_URL}/og.jpg`,
    },
    {
      "@type": ["Bakery", "IceCreamShop"],
      "@id": id("business"),
      name: "Pasticeri Tori",
      alternateName: ["Pastiçeri Tori", "Pasticeri Tori Berat"],
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon-512.png`,
      image: [`${SITE_URL}/og.jpg`, `${SITE_URL}/storefront.jpg`, `${SITE_URL}/sweets/mont-blanc.webp`],
      description: INTRO,
      foundingDate: SINCE,
      telephone: PHONE,
      contactPoint: { "@type": "ContactPoint", contactType: "orders", telephone: PHONE, url: `https://wa.me/${PHONE.slice(1)}` },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rruga Antipatrea",
        addressLocality: "Berat",
        addressRegion: "Berat County",
        addressCountry: "AL",
      },
      geo: { "@type": "GeoCoordinates", latitude: 40.7043514, longitude: 19.9493292 },
      hasMap: MAPS_URL,
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        ...HOURS,
      },
      areaServed: { "@type": "City", name: "Berat", sameAs: "https://en.wikipedia.org/wiki/Berat" },
      sameAs: ["https://www.tripadvisor.com/Restaurant_Review-g469422-d23837817-Reviews-Pasticeri_Tori-Berat_Berat_County.html"],
      servesCuisine: ["Albanian desserts", "Pastries", "Cakes", "Ice cream"],
      hasMenu: {
        "@type": "Menu",
        "@id": id("menu"),
        name: "Sweets and ice cream",
        url: id("embelsira"),
        hasMenuSection: [
          {
            "@type": "MenuSection",
            name: "Cakes and sweets",
            hasMenuItem: PRODUCTS.map(p => item(p.name, p.en, `/sweets/${p.file}.webp`)),
          },
          {
            "@type": "MenuSection",
            name: "Ice cream",
            hasMenuItem: FLAVORS.map(f => item(`${f.en} ice cream`, `${f.en} ice cream in a cup or cone`, `/icecream/${f.id}.webp`)),
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": id("faq"),
      isPartOf: { "@id": id("webpage") },
      mainEntity: FAQ.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};
