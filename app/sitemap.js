import { PRODUCTS } from "@/lib/menu";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  return [
    {
      url: `${SITE_URL}/`,
      // Update when the page content changes.
      lastModified: new Date("2026-12-25"),
      images: [`${SITE_URL}/og.jpg`, `${SITE_URL}/storefront.jpg`, ...PRODUCTS.map(p => `${SITE_URL}/sweets/${p.file}.webp`)],
    },
  ];
}
