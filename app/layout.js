import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { playfair, poppins } from "@/lib/fonts";
import { DESCRIPTION, TITLE, structuredData } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const ogImage = { url: "/og.jpg", width: 1200, height: 630, alt: "Tabosh, the almond cake of Pasticeri Tori in Berat, Albania" };

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "Pasticeri Tori",
  category: "Bakery and pastry shop",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon-192.png", type: "image/png", sizes: "192x192" }],
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "Pasticeri Tori",
    images: [ogImage],
    type: "website",
    locale: "en_US",
    alternateLocale: "sq_AL",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [ogImage] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${playfair.variable} ${poppins.variable}`}>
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
