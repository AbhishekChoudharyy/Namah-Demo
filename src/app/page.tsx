import LoadingScreen from "@/components/layout/LoadingScreen";
import Navbar from "@/components/layout/Navbar";
import SeamHero from "@/components/sections/00-SeamHero";
import Hero from "@/components/sections/01-Hero";
import Philosophy from "@/components/sections/02-Philosophy";
import Journey from "@/components/sections/04-Journey";
import Footer from "@/components/layout/Footer";

export const dynamic = "force-static";

export default function Home() {
  return (
    <main className="w-full min-h-screen">
      <LoadingScreen />
      <Navbar />
      <SeamHero />
      <Hero />
      <Philosophy />
      <Journey />
      <Footer />
    </main>
  );
}
