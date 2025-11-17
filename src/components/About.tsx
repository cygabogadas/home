import { Users, Heart, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
const About = () => {
  const values = [{
    icon: Heart,
    title: "Empatía",
    description: "Acompañamos a nuestros clientes con comprensión y cercanía humana."
  }, {
    icon: Award,
    title: "Excelencia",
    description: "Brindamos servicios jurídicos de la más alta calidad profesional."
  }, {
    icon: Users,
    title: "Compromiso",
    description: "Representamos con firmeza los intereses de quienes nos eligen."
  }];
  return <section id="equipo" className="py-20 md:py-32 bg-uggc-white relative overflow-hidden">
      {/* Decorative Quote Marks */}
      <div className="absolute top-10 left-10 text-uggc-gold/20 text-9xl font-serif leading-none">"</div>
      <div className="absolute bottom-10 right-10 text-uggc-gold/20 text-9xl font-serif leading-none rotate-180">"</div>
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Stats Section */}
          

          {/* Main Content */}
          <Card className="bg-uggc-beige border-0 shadow-none">
            <CardContent className="p-10 md:p-16 space-y-8">
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-uggc-black leading-tight">
                Nuestro Equipo
              </h2>
              
              <p className="text-2xl font-light leading-relaxed text-uggc-gray-dark">
                Somos <span className="font-normal text-uggc-black">Camila Córdova</span> y{" "}
                <span className="font-normal text-uggc-black">Alejandra Garay</span>, abogadas con amplia
                experiencia en litigios civiles y de familia.
              </p>
              
              <p className="text-xl text-uggc-gray-dark font-light leading-relaxed">
                Nuestro objetivo es acompañar y representar a nuestros clientes en cada etapa del
                proceso legal, con empatía y rigor profesional.
              </p>

              <div className="pt-8 border-t-2 border-uggc-gold/30">
                <h3 className="text-2xl font-light mb-6 text-uggc-black">Nuestra Misión</h3>
                <p className="text-lg leading-relaxed text-uggc-gray-dark font-light">
                  Fortalecer la confianza, promover acuerdos justos y representar con firmeza los
                  intereses de quienes nos eligen. Combinamos experiencia, empatía y excelencia
                  profesional para brindar un servicio integral, adaptado a las necesidades de cada cliente.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-8 pt-8">
            {values.map((value, index) => <Card key={index} className="bg-uggc-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                <CardContent className="p-8 text-center space-y-6">
                  <div className="flex justify-center">
                    <div className="p-5 bg-uggc-gold/10 rounded-full group-hover:bg-uggc-gold transition-colors">
                      <value.icon className="w-10 h-10 text-uggc-gold group-hover:text-uggc-black transition-colors" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-light text-uggc-black">{value.title}</h3>
                  <p className="text-uggc-gray-dark font-light leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>)}
          </div>
        </div>
      </div>
    </section>;
};
export default About;