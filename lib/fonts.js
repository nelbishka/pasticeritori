import { Playfair_Display, Poppins } from "next/font/google";

export const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-playfair" });
export const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-poppins" });
