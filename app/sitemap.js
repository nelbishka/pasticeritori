export const dynamic = "force-static";

export default function sitemap() {
  return [
    {
      url: "https://pasticeritori.netlify.app/",
      lastModified: new Date("2026-07-13"),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        "https://pasticeritori.netlify.app/tori-banner.png",
        "https://pasticeritori.netlify.app/bakllava.png",
        "https://pasticeritori.netlify.app/icecream.png",
      ],
    },
  ];
}
