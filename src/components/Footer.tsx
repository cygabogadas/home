import { Instagram, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import TermsModal from "@/components/TermsModal";
import PrivacyModal from "@/components/PrivacyModal";
import logo from "@/assets/logo.png";
const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
      });
    }
  };
  const companyLinks = [
    {
      id: "areas",
      label: "Áreas de Práctica",
    },
    {
      id: "equipo",
      label: "Equipo",
    },
    {
      id: "servicios",
      label: "Servicios",
    },
  ];
  const contactInfo = [
    {
      icon: Phone,
      label: "WhatsApp",
      value: "+56 9 6331 3959",
      href: "https://api.whatsapp.com/send?phone=+56963313959",
    },
    {
      icon: Mail,
      label: "Email",
      value: "cordovagarayabogadas@gmail.com",
      href: "mailto:cordovagarayabogadas@gmail.com",
    },
  ];
  return (
    <footer className="bg-uggc-beige py-20">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
            {/* Logo Block */}
            <div className="lg:col-span-3">
              <div className="bg-uggc-white p-8 shadow-xl h-full flex items-center justify-center min-h-[200px] relative overflow-hidden group">
                {/* Decorative gold accent */}
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-transparent via-uggc-gold to-transparent"></div>

                {/* Pattern overlay */}
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(45deg,transparent_48%,currentColor_49%,currentColor_51%,transparent_52%)] bg-[length:20px_20px] text-uggc-gold"></div>

                {/* Logo content */}
                <div className="flex items-center gap-4 relative z-10">
                  <img src={logo} alt="C & G Abogadas" className="h-20 w-auto object-contain" />
                  <div className="flex flex-col items-start">
                    <span className="text-uggc-black font-bold text-3xl tracking-tight leading-none">C & G</span>
                    <span className="text-uggc-gray-dark text-xs font-semibold tracking-[0.2em] uppercase mt-1">
                      Abogadas
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Links Block */}
            <div className="lg:col-span-3">
              <div className="bg-uggc-gray/5 p-6 h-full min-h-[200px] relative overflow-hidden before:content-[''] before:absolute before:top-0 before:right-0 before:w-24 before:h-24 before:opacity-[0.04] before:bg-[radial-gradient(circle,currentColor_1px,transparent_1px)] before:bg-[length:8px_8px] before:text-uggc-black">
                <h4 className="text-sm font-medium text-uggc-black uppercase tracking-wider mb-4 relative z-10">
                  Navegación
                </h4>
                <ul className="space-y-2.5 relative z-10">
                  {companyLinks.map((link) => (
                    <li key={link.id}>
                      <button
                        onClick={() => scrollToSection(link.id)}
                        className="text-sm text-uggc-gray-dark hover:text-uggc-gold transition-colors font-light"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact & Social Block */}
            <div className="lg:col-span-3">
              <div className="bg-uggc-gray/5 p-6 h-full min-h-[200px] relative overflow-hidden before:content-[''] before:absolute before:top-0 before:right-0 before:w-24 before:h-24 before:opacity-[0.04] before:bg-[radial-gradient(circle,currentColor_1px,transparent_1px)] before:bg-[length:8px_8px] before:text-uggc-black">
                <h4 className="text-sm font-medium text-uggc-black uppercase tracking-wider mb-4 relative z-10">
                  Contacto
                </h4>
                <div className="space-y-4 relative z-10">
                  <div className="space-y-3">
                    {contactInfo.map((info, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <info.icon className="w-4 h-4 text-uggc-gold mt-0.5 flex-shrink-0" />
                        <a
                          href={info.href}
                          target={info.href.startsWith("http") ? "_blank" : undefined}
                          rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-sm text-uggc-gray-dark hover:text-uggc-gold transition-colors font-light break-all"
                        >
                          {info.value}
                        </a>
                      </div>
                    ))}
                  </div>
                  <div className="pt-4 border-t border-uggc-gray/20">
                    <p className="text-xs text-uggc-gray-dark mb-3 uppercase tracking-wider">Síguenos</p>
                    <div className="flex gap-3">
                      <a
                        href="https://www.instagram.com/abogadascyg"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-uggc-gray-dark hover:text-uggc-gold transition-colors"
                        aria-label="Instagram"
                      >
                        <Instagram className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Card Block */}
            <div className="lg:col-span-3">
              <div className="bg-uggc-gold p-8 shadow-lg h-full min-h-[200px] flex flex-col justify-between relative overflow-hidden before:content-[''] before:absolute before:inset-0 before:opacity-[0.06] before:bg-[linear-gradient(135deg,transparent_48%,currentColor_49%,currentColor_51%,transparent_52%)] before:bg-[length:16px_16px] before:text-uggc-black after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-32 after:h-32 after:opacity-[0.08] after:bg-[radial-gradient(circle,currentColor_2px,transparent_2px)] after:bg-[length:12px_12px] after:text-uggc-black">
                <div className="flex items-start justify-between relative z-10">
                  <div className="space-y-2 flex-1">
                    <h4 className="text-sm font-light text-uggc-black/90 leading-tight">
                      Tu tranquilidad legal.
                      <br />
                      Respaldada por experiencia.
                    </h4>
                  </div>
                  <div className="text-right">
                    <div className="text-7xl font-extralight text-uggc-black/20">15°</div>
                  </div>
                </div>

                <div className="mt-auto space-y-3 relative z-10">
                  <Button asChild size="lg" className="w-full">
                    <a
                      href="https://api.whatsapp.com/send?phone=+56963313959"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Agendar asesoría
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-uggc-gray/20 gap-4">
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-uggc-gray-dark">
              <TermsModal trigger={<button className="hover:text-uggc-gold transition-colors">Términos</button>} />
              <span>|</span>
              <PrivacyModal trigger={<button className="hover:text-uggc-gold transition-colors">Privacidad</button>} />
              <span>|</span>
              <span>© Córdova & Garay Abogadas {new Date().getFullYear()}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
