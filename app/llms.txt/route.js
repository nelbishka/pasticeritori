import { FLAVORS, PRODUCTS } from "@/lib/menu";
import { FAQ, INTRO } from "@/lib/seo";
import { ADDRESS, HOURS, MAPS_URL, PHONE_TEXT, SINCE, SITE_URL, WHATSAPP_URL } from "@/lib/site";

// A plain-text summary of the shop for AI assistants (llmstxt.org). Built from the same data as the page.
export const dynamic = "force-static";

export function GET() {
  const text = `# Pasticeri Tori

> ${INTRO}

## Facts

- Type: pastry shop, cake shop and ice cream shop
- Address: ${ADDRESS.join(", ")}
- Opening hours: every day, ${HOURS.opens} to ${HOURS.closes}
- Making sweets since: ${SINCE}
- Phone and WhatsApp orders: ${PHONE_TEXT}
- Known for: Mont Blanc, a Berat tradition
- Website: ${SITE_URL}/

## Cakes and sweets

${PRODUCTS.map(p => `- ${p.name}: ${p.en}`).join("\n")}

## Ice cream flavours

${FLAVORS.map(f => `- ${f.en}`).join("\n")}

## Questions and answers

${FAQ.map(f => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Links

- [Sweets](${SITE_URL}/#embelsira)
- [Ice cream](${SITE_URL}/#akullore)
- [Directions](${MAPS_URL})
- [Order on WhatsApp](${WHATSAPP_URL})
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
