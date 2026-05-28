import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Benefits from "@/components/sections/Benefits";
import MenuFeatured from "@/components/sections/MenuFeatured";
import OurStory from "@/components/sections/OurStory";
import Location from "@/components/sections/Location";
import Gallery from "@/components/sections/Gallery";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Benefits />
      <MenuFeatured />
      <OurStory />
      <Location />
      <Gallery />
      <FinalCTA />
      <Footer />
    </main>
  );
}
