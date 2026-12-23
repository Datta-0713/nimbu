import Hero from "@/components/home/Hero";
import BigText from "@/components/home/BigText";
import ParallaxImage from "@/components/home/ParallaxImage";
import SuitesShowcase from "@/components/home/SuitesShowcase";
import AboutIntro from "@/components/home/AboutIntro";
import PinnedCollage from "@/components/home/PinnedCollage";
import Statement from "@/components/home/Statement";
import Philosophy from "@/components/home/Philosophy";
import Reviews from "@/components/home/Reviews";
import Locations from "@/components/home/Locations";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <BigText />
      <ParallaxImage src="/images/haveli-3.jpg" alt="A suite sitting room with warm lamps and tall drapes" chips={["Haveli N°3", "The sitting room"]} priority />
      <SuitesShowcase />
      <AboutIntro />
      <PinnedCollage />
      <Statement />
      <ParallaxImage src="/images/gallery-1.jpg" alt="The living room at Nimboo House opening onto the courtyard" chips={["Haveli N°1", "Living room"]} />
      <Philosophy />
      <Reviews />
      <Locations />
    </main>
  );
}
