import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth"
      });
      setIsMobileMenuOpen(false);
    }
  };
  const navItems = [{
    id: "areas",
    label: "Áreas de Práctica"
  }, {
    id: "equipo",
    label: "Equipo"
  }, {
    id: "servicios",
    label: "Servicios"
  }];
  const utilityLinks = [{
    label: "Referencias",
    action: () => scrollToSection("equipo")
  }, {
    label: "Contacto",
    action: () => scrollToSection("contacto")
  }];
  return <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-0' : 'py-4'}`}>
      <nav className={`mx-4 transition-all duration-300 ${isScrolled ? 'bg-uggc-white/95 backdrop-blur-lg shadow-xl' : 'bg-uggc-white shadow-lg'}`}>
        {/* Main Navigation */}
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button onClick={() => scrollToSection("inicio")} className="flex items-center gap-4 hover:opacity-90 transition-all duration-300 group relative">
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-0 bg-uggc-gold transition-all duration-300 group-hover:h-12"></div>
              <img src={logo} alt="Córdova y Garay Abogadas" className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
              <div className="flex flex-col items-start">
                <span className="text-uggc-black font-bold text-2xl tracking-tight leading-none transition-colors duration-300 group-hover:text-uggc-gold">C & G</span>
                <span className="text-uggc-gray-dark text-xs font-semibold tracking-[0.2em] uppercase mt-1">Abogadas</span>
              </div>
            </button>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-10">
              {navItems.map(item => <button key={item.id} onClick={() => scrollToSection(item.id)} className="relative text-sm text-uggc-black hover:text-uggc-gold transition-all duration-300 font-medium tracking-wide uppercase group">
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-uggc-gold transition-all duration-300 group-hover:w-full"></span>
                </button>)}
              <button onClick={() => scrollToSection("contacto")} className="relative text-sm text-uggc-black hover:text-uggc-gold transition-all duration-300 font-medium tracking-wide uppercase group">
                Contacto
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-uggc-gold transition-all duration-300 group-hover:w-full"></span>
              </button>
              
              <div className="h-8 w-px bg-uggc-gray/30"></div>
              
              <Button asChild size="lg" className="shadow-lg hover:shadow-xl hover:scale-105">
                <a href="https://api.whatsapp.com/send?phone=+56963313959" target="_blank" rel="noopener noreferrer">
                  Asesoría
                </a>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="icon" className="lg:hidden text-uggc-black hover:bg-uggc-gold/10 transition-all duration-300" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </Button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && <div className="lg:hidden pb-6 pt-4 border-t border-uggc-gray/20 animate-fade-in">
              {navItems.map(item => <button key={item.id} onClick={() => scrollToSection(item.id)} className="w-full text-left text-uggc-black hover:bg-uggc-gold/10 hover:text-uggc-gold transition-all duration-300 py-4 px-6 text-sm font-medium uppercase tracking-wide border-l-4 border-transparent hover:border-uggc-gold">
                  {item.label}
                </button>)}
              <button onClick={() => scrollToSection("contacto")} className="w-full text-left text-uggc-black hover:bg-uggc-gold/10 hover:text-uggc-gold transition-all duration-300 py-4 px-6 text-sm font-medium uppercase tracking-wide border-l-4 border-transparent hover:border-uggc-gold">
                Contacto
              </button>
              <div className="px-6 pt-6">
                <Button asChild size="lg" className="w-full shadow-lg">
                  <a href="https://api.whatsapp.com/send?phone=+56963313959" target="_blank" rel="noopener noreferrer">
                    Asesoría
                  </a>
                </Button>
              </div>
            </div>}
        </div>
      </nav>
    </div>;
};
export default Navigation;