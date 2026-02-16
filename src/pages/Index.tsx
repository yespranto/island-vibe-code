import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MusicSection from "@/components/MusicSection";
import Drinks from "@/components/Drinks";
import Events from "@/components/Events";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <div className="reggae-stripe" />
      <About />
      <MusicSection />
      <div className="reggae-stripe" />
      <Drinks />
      <Events />
      <div className="reggae-stripe" />
      <Gallery />
      <Reviews />
      <div className="reggae-stripe" />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
