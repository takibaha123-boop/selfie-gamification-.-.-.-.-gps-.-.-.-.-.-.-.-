import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Levels from "@/components/Levels";
import Rewards from "@/components/Rewards";
import Social from "@/components/Social";
import Partners from "@/components/Partners";
import Download from "@/components/Download";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0D0700] overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Levels />
      <Rewards />
      <Social />
      <Partners />
      <Download />
      <Footer />
    </main>
  );
}
