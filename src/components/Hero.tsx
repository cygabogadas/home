import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroCourthouseTop from "@/assets/hero-courthouse-top.jpg";
import heroCourthouseBottom from "@/assets/hero-courthouse-bottom.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroCourthouseTop} 
          alt="Córdova y Garay Abogadas" 
          className="w-full h-full object-cover animate-fade-in"
        />
        {/* Sophisticated overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-uggc-black/85 via-uggc-black/70 to-uggc-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-uggc-black/60 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,0,0,0.3)_0%,transparent_60%)]"></div>
      </div>

      {/* Decorative gold accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-uggc-gold to-transparent opacity-60"></div>
      
      <div className="container mx-auto px-6 lg:px-12 py-24 md:py-32 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Main Content */}
            <div className="animate-fade-in space-y-10 text-uggc-white">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-5 py-2 bg-uggc-gold/20 border border-uggc-gold/30 backdrop-blur-sm">
                <div className="w-2 h-2 rounded-full bg-uggc-gold animate-pulse"></div>
                <span className="text-xs font-semibold tracking-widest uppercase text-uggc-gold">Derecho de Familia & Civil</span>
              </div>
              
              {/* Main Title */}
              <div className="space-y-6">
                <h1 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-extralight leading-[0.9] tracking-tight">
                  Córdova &<br />
                  <span className="font-light text-uggc-gold">Garay</span>
                </h1>
                
                <div className="flex items-center gap-4">
                  <div className="h-px bg-gradient-to-r from-uggc-gold via-uggc-gold/50 to-transparent w-32"></div>
                  <span className="text-sm font-medium tracking-widest uppercase text-uggc-gray-mid">Abogadas</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xl md:text-2xl font-light leading-relaxed text-gray-200 max-w-2xl">
                Asesoría jurídica especializada con{" "}
                <span className="text-uggc-white font-normal">experiencia</span>,{" "}
                <span className="text-uggc-white font-normal">empatía</span> y{" "}
                <span className="text-uggc-white font-normal">compromiso</span> en cada caso.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 pt-6">
                <Button
                  onClick={() => scrollToSection("contacto")}
                  size="lg"
                  variant="secondary"
                  className="text-lg px-12 hover:scale-105"
                >
                  Agendar asesoría
                </Button>
                <Button
                  onClick={() => scrollToSection("areas")}
                  size="lg"
                  variant="outline"
                  className="text-lg px-12 border-white bg-transparent text-white hover:bg-white hover:text-primary hover:scale-105"
                >
                  Ver servicios
                </Button>
              </div>
            </div>

            {/* Stats Card */}
            <div className="animate-fade-in [animation-delay:300ms] hidden lg:block">
              <div className="bg-uggc-white/10 backdrop-blur-xl p-10 border border-uggc-white/20 shadow-2xl">
                <div className="grid grid-cols-2 gap-8">
                  <div className="text-center">
                    <div className="text-5xl font-light text-uggc-gold mb-2">15+</div>
                    <div className="text-sm text-gray-300 uppercase tracking-wider">Años de experiencia</div>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl font-light text-uggc-gold mb-2">500+</div>
                    <div className="text-sm text-gray-300 uppercase tracking-wider">Casos exitosos</div>
                  </div>
                  <div className="text-center col-span-2 pt-4 border-t border-uggc-white/20">
                    <div className="text-5xl font-light text-uggc-gold mb-2">98%</div>
                    <div className="text-sm text-gray-300 uppercase tracking-wider">Satisfacción de clientes</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-uggc-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-uggc-gold rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
