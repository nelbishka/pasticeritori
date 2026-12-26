import Hero from "@/components/Hero";
import IceCream from "@/components/IceCream";
import Reviews from "@/components/Reviews";
import Sweets from "@/components/Sweets";

export default function Home() {
  return (
    <>
      <Hero />

      <main>
        <IceCream />
        <Sweets />
        <Reviews />
      </main>
    </>
  );
}
