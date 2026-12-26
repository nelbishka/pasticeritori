import { FLAVORS, PRODUCTS } from "@/lib/menu";

// Real Google reviews. Copy the words exactly as the guest wrote them (a part of a review is fine).
// sweet = file of a product in lib/menu.js, scoop = id of an ice cream flavour: what the guest had.
// For a review that is not in English, set lang and add an English translation.
const PLACE_ID = "ChIJ00H8EJKjWhMR6csGMBvKXQQ";
export const REVIEWS_URL = `https://www.google.com/maps/search/?api=1&query=Pasticeri+Tori+Berat&query_place_id=${PLACE_ID}`;
export const WRITE_REVIEW_URL = `https://search.google.com/local/writereview?placeid=${PLACE_ID}`;

// Checked on Google on 26 December 2026 (319 reviews). Update by hand when it changes.
export const RATING = { value: "4.6", count: "over 300 reviews" };

const LIST = [
  { name: "July Baumann", sweet: "snickers", bg: "#f7ecd4", quote: "I have been in Albania for 10 days now and ate at bakeries nearly every day, this is by far the tastiest bakery we have been to by a long shot." },
  { name: "Anita Iyer", sweet: "mont-blanc", bg: "#f6ecdd", quote: "We had the recommended Mon blanc and it was delightful. The cream was fresh topped with crunchy almonds." },
  { name: "Frank", scoop: "yogurt", bg: "#eef1ec", quote: "Had some great (and cheap!) ice cream from here, the yoghurt & fig flavour is incredible." },
  { name: "Que Cam", sweet: "ekmek-kadaif", bg: "#f3e3cc", lang: "fr", quote: "Une sorte de mascarpone sur des cheveux d'ange, saupoudré de cannelle,.. un truc de fou", translation: "A kind of mascarpone on angel hair, dusted with cinnamon. Something crazy good." },
  { name: "B. R. Cole", sweet: "oreo", bg: "#efe9df", quote: "Some of the best baklava I have ever found for sale, and we also enjoyed an oreo cream cake, and a biscoff cream treat. All delicious." },
  { name: "Emine Naz Bulut", sweet: "tiramisu", bg: "#f2e7d8", lang: "tr", quote: "Trilece ve tiramisu denedik. Cok guzeldi cok begendik, tavsiye ederiz.", translation: "We tried the trileçe and the tiramisu. They were very good, we loved them, we recommend them." },
];

export const REVIEWS = LIST.map(r => ({
  ...r,
  product: PRODUCTS.find(p => p.file === r.sweet),
  flavor: FLAVORS.find(f => f.id === r.scoop),
}));
