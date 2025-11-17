import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import PracticeAreas from "@/components/PracticeAreas";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
// example
const Index = () => {
  return (
    <div className="min-h-screen pt-24">
      <Navigation />
      <Hero />
      <PracticeAreas />
      <About />
      <Services />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};
export default Index;
