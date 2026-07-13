export const dynamic = "force-static";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://pasticeritori.netlify.app/sitemap.xml",
    host: "https://pasticeritori.netlify.app",
  };
}
