import { Card, CardContent } from "@/components/ui/card";
import { Laptop, Users, FileText, Clock } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Users,
      title: "Asesoría Personalizada",
      description: "Atención presencial y online adaptada a las necesidades de cada cliente",
    },
    {
      icon: FileText,
      title: "Propuesta Detallada",
      description: "Presupuesto claro y propuesta de trabajo para cada caso específico",
    },
    {
      icon: Clock,
      title: "Acompañamiento Constante",
      description: "Orientación durante todo el proceso legal con comunicación transparente",
    },
  ];

  return (
    <section id="servicios" className="py-20 md:py-32 bg-uggc-beige">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Header */}
          <div className="max-w-3xl space-y-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-uggc-black leading-tight">
              Cómo Trabajamos
            </h2>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <Card className="bg-uggc-white border-0 shadow-lg">
              <CardContent className="p-10 md:p-12 space-y-6">
                <p className="text-xl font-light leading-relaxed text-uggc-black">
                  En <span className="font-normal">Córdova & Garay Abogadas</span> brindamos asesorías jurídicas
                  personalizadas, tanto presenciales como online, adaptándonos a las necesidades de cada cliente.
                </p>

                <p className="text-lg text-uggc-gray-dark font-light leading-relaxed">
                  Nos caracterizamos por ofrecer un servicio de calidad, basado en la confianza, el compromiso y la
                  claridad en la comunicación. Acompañamos a nuestros clientes durante todo el proceso legal, entregando
                  orientación constante y resolviendo cada duda con dedicación y transparencia.
                </p>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="bg-uggc-gold border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <h3 className="font-medium text-xl mb-3 text-uggc-black">Honorarios Accesibles y Justos</h3>
                  <p className="text-uggc-gray-dark font-light leading-relaxed">
                    Para cada caso, presentamos una propuesta de trabajo detallada junto con un presupuesto claro y
                    adecuado a la complejidad del asunto, manteniendo honorarios accesibles y justos, sin comprometer la
                    excelencia profesional.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-uggc-white border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <h3 className="font-medium text-xl mb-3 text-uggc-black">Nuestro Compromiso</h3>
                  <p className="text-uggc-gray-dark font-light leading-relaxed">
                    Nuestro objetivo es que cada persona que acuda a nuestro estudio se sienta respaldada, informada y
                    acompañada en todo momento.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Service Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-uggc-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <CardContent className="p-8 flex flex-col items-center justify-center space-y-6">
                  <div className="flex justify-center">
                    <div className="p-5 bg-uggc-gold/10 rounded-full group-hover:bg-uggc-gold transition-colors">
                      <service.icon className="w-10 h-10 text-uggc-gold group-hover:text-uggc-black transition-colors" />
                    </div>
                  </div>
                  <h3 className="text-lg font-light text-uggc-black text-center">{service.title}</h3>
                  <p className="text-sm text-uggc-gray-dark font-light leading-relaxed text-center">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
