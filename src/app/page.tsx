
import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import About from "../components/home/About";
import Portfolio from "../components/home/Portfolio";
import Technologies from "../components/home/Technologies";
import Reviews from "../components/home/Reviews";
import Contact from "../components/home/Contact";
import Footer from "../components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#eff5ff] via-[#e9efff] to-[#dfe7ff]">
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Portfolio />
      <Technologies />
      <Reviews />
      <Contact />
      <Footer />
    </main>
  );
}
