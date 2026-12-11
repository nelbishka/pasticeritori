import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  metadataBase: new URL("https://pasticeritori.netlify.app"),
  title: "Sweets & Ice Cream in Berat | Pasticeri Tori",
  description: "Visit Pasticeri Tori for handmade Albanian sweets, bakllava, cakes and ice cream in Berat. Fresh traditional pastries in the historic old town.",
  applicationName: "Pasticeri Tori",
  authors: [{ name: "Pasticeri Tori", url: "/" }],
  creator: "Pasticeri Tori",
  publisher: "Pasticeri Tori",
  category: "Bakery and pastry shop",
  keywords: [
    "sweets in Berat",
    "ice cream in Berat",
    "pastry shop in Berat",
    "bakllava in Berat",
    "Albanian sweets",
    "traditional Albanian desserts",
    "cakes in Berat",
    "Berat bakery",
    "desserts in Berat",
    "Pasticeri Tori",
    "pasticeri ne Berat",
    "embelsira ne Berat",
    "akullore ne Berat",
    "bakllava Berat",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Sweets & Ice Cream in Berat | Pasticeri Tori",
    description: "Handmade Albanian sweets, bakllava, cakes and ice cream in the heart of historic Berat.",
    url: "/",
    siteName: "Pasticeri Tori",
    images: [{
      url: "/tori-banner.png",
      width: 1323,
      height: 643,
      alt: "Pasticeri Tori pastry shop in Berat, Albania",
    }],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sweets & Ice Cream in Berat | Pasticeri Tori",
    description: "Traditional Albanian sweets and fresh ice cream in historic Berat.",
    images: ["/tori-banner.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://pasticeritori.netlify.app/#website",
      url: "https://pasticeritori.netlify.app/",
      name: "Pasticeri Tori",
      alternateName: "Tori Pastry Shop Berat",
      inLanguage: "en",
    },
    {
      "@type": ["Bakery", "IceCreamShop"],
      "@id": "https://pasticeritori.netlify.app/#business",
      name: "Pasticeri Tori",
      alternateName: "Pasticeri Tori Berat",
      url: "https://pasticeritori.netlify.app/",
      logo: "https://pasticeritori.netlify.app/logo.png",
      image: [
        "https://pasticeritori.netlify.app/tori-banner.png",
        "https://pasticeritori.netlify.app/bakllava.png",
        "https://pasticeritori.netlify.app/icecream.png",
      ],
      description: "A pastry shop in Berat serving handmade Albanian sweets, traditional bakllava, cakes, desserts and ice cream.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rruga Antipatrea",
        addressLocality: "Berat",
        addressCountry: "AL",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 40.7043514,
        longitude: 19.9493292,
      },
      hasMap: "https://maps.google.com/?q=Pasticeri+Tori+Berat",
      areaServed: {
        "@type": "City",
        name: "Berat",
      },
      servesCuisine: ["Albanian", "Pastry", "Desserts", "Ice Cream"],
      hasMenu: "https://pasticeritori.netlify.app/#selection",
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <Header />{children}<Footer />
      </body>
    </html>
  );
}
