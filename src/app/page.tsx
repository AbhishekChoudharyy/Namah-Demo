import Navbar from "@/components/layout/Navbar";
import SeamHero from "@/components/sections/00-SeamHero";
import Hero from "@/components/sections/01-Hero";
import Destinations from "@/components/sections/03-Destinations";
import Journey from "@/components/sections/04-Journey";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="w-full min-h-screen">
      <Navbar />
      <SeamHero />
      <Hero />
      <Destinations />
      <Journey />
      <Footer />
    </main>
  );
}
