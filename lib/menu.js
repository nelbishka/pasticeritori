// Edit flavours here. Containers alternate cup / cone in this order.
// en = English name for search engines and AI assistants.
// ar = scoop image height / width (from the image file).
export const FLAVORS = [
  { id: "vanilla", en: "Vanilla", name: "Vanilje", text: "Klasikja. E butë, me kokrra vaniljeje.", bg: "#f6efe0", ar: 482 / 520 },
  { id: "chocolate", en: "Chocolate", name: "Çokollatë", text: "Kakao e pasur, kremoze deri në fund.", bg: "#efdfd2", ar: 501 / 520 },
  { id: "almond", en: "Almond", name: "Bajame", text: "Bajame të thekura dhe një fije karamel.", bg: "#f4e9d7", ar: 515 / 520 },
  { id: "yogurt", en: "Yogurt", name: "Yogurt", text: "I freskët, me mjaltë sipër.", bg: "#eef1ec", ar: 476 / 520 },
  { id: "forest-fruits", en: "Forest fruits", name: "Fruta pylli", text: "Manaferra dhe salcë frutash pylli.", bg: "#f5dde7", ar: 548 / 520 },
  { id: "dubai-chocolate", en: "Dubai chocolate", name: "Çokollatë Dubai", text: "Çokollatë, fëstëk dhe kadaif krokant.", bg: "#ebe2d3", ar: 484 / 520 },
  { id: "pistachio", en: "Pistachio", name: "Pistacchio", text: "Fëstëk i vërtetë, me copëza.", bg: "#e7edd4", ar: 508 / 520 },
  { id: "lotus-biscuit", en: "Lotus biscuit", name: "Biskotë Lotus", text: "Karamel biskote dhe thërrime Lotus.", bg: "#f3e3cc", ar: 498 / 520 },
  { id: "tiramisu", en: "Tiramisu", name: "Tiramisu", text: "Maskarpone, kafe dhe kakao.", bg: "#f0e6d6", ar: 487 / 520 },
  { id: "ferrero-rocher", en: "Ferrero Rocher", name: "Ferrero Rocher", text: "Lajthi, çokollatë dhe vafer.", bg: "#ecdcc9", ar: 519 / 520 },
];

// Edit products here. file = image in public/sweets, w / h = its size in pixels.
// price is optional: leave it empty to hide it. badge is optional: a gold sticker on the product.
// en = English description for search engines, AI assistants and image descriptions.
// TODO: descriptions are placeholders until the shop confirms them.
export const PRODUCTS = [
  { file: "zup", en: "soft cream pudding with toasted almonds", w: 1064, h: 900, name: "Zup", description: "Krem i butë me bajame të thekura.", price: "", bg: "#f6eee0" },
  { file: "lacta", en: "chocolate glazed mousse cake with crunchy sides", w: 971, h: 900, name: "Pasta Lacta", description: "Glazurë çokollate dhe anë krokante.", price: "", bg: "#f4e8d8" },
  { file: "ferrero", en: "chocolate glazed cake with cream and hazelnuts", w: 1083, h: 900, name: "Pasta Ferrero", description: "Glazurë çokollate, krem dhe lajthi.", price: "", bg: "#f2e5d6" },
  { file: "lotus", en: "caramel cake with biscuit crumbs and a Lotus biscuit", w: 888, h: 900, name: "Pasta Lotus", description: "Karamel, thërrime dhe biskotë Lotus.", price: "", bg: "#f7e8d0" },
  { file: "mont-blanc", en: "layers of cream with toasted almonds, a Berat tradition", w: 1174, h: 900, name: "Mont Blanc", description: "Shtresa kremi me bajame të thekura.", price: "", badge: "Tradicionale e Beratit", bg: "#f6ecdd" },
  { file: "oreo", en: "white cream cake on a cocoa base with an Oreo", w: 1166, h: 900, name: "Pasta Oreo", description: "Krem i bardhë, bazë kakao, biskotë Oreo.", price: "", bg: "#efe9df" },
  { file: "snickers", en: "bar cake covered in milk chocolate", w: 1038, h: 900, name: "Pasta Snickers", description: "E veshur me çokollatë qumështi.", price: "", bg: "#f4e6d7" },
  { file: "cipriani", en: "cake in toasted meringue with a cherry on top", w: 672, h: 900, name: "Pasta Cipriani", description: "Beze e thekur me një qershi sipër.", price: "", bg: "#f8ecd9" },
  { file: "blackforest", en: "chocolate and cherry cake with chocolate shavings", w: 1006, h: 900, name: "Pasta Blackforest", description: "Çokollatë, qershi dhe ashkla kakao.", price: "", bg: "#f5e4db" },
  { file: "cheesecake", en: "cherry cheesecake in a cup with biscuit crumble", w: 742, h: 900, name: "Cheesecake me qershi", description: "Krem, qershi dhe thërrime biskote.", price: "", bg: "#f4e6e0" },
  { file: "tiramisu", en: "mascarpone, coffee and cocoa", w: 1235, h: 900, name: "Tiramisu", description: "Maskarpone, kafe dhe kakao.", price: "", bg: "#f2e7d8" },
  { file: "ekmek-kadaif", en: "shredded kadaif pastry with cream and cinnamon", w: 1449, h: 900, name: "Ekmek me kadaif", description: "Kadaif, krem dhe kanellë sipër.", price: "", bg: "#f7ecd4" },
];
