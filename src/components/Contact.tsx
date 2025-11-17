import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Instagram, Phone } from "lucide-react";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "El nombre es requerido").max(100, "Máximo 100 caracteres"),
  email: z.string().trim().email("Email inválido").max(255, "Máximo 255 caracteres"),
  phone: z.string().trim().min(1, "El teléfono es requerido").max(20, "Máximo 20 caracteres"),
  message: z.string().trim().min(1, "El mensaje es requerido").max(1000, "Máximo 1000 caracteres")
});

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const validatedData = contactSchema.parse(formData);
      
      const whatsappMessage = encodeURIComponent(
        `Hola, mi nombre es ${validatedData.name}.\nEmail: ${validatedData.email}\nTeléfono: ${validatedData.phone}\n\nMensaje: ${validatedData.message}`
      );
      
      window.open(`https://api.whatsapp.com/send?phone=+56963313959&text=${whatsappMessage}`, '_blank');
      
      toast({
        title: "Redirigiendo a WhatsApp",
        description: "Se abrirá una ventana con tu mensaje pre-cargado",
      });
      
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Error en el formulario",
          description: error.errors[0].message,
          variant: "destructive"
        });
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contacto" className="py-20 md:py-32 bg-uggc-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header */}
          <div className="max-w-3xl space-y-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-uggc-black leading-tight">
              Contáctanos
            </h2>
            <p className="text-xl text-uggc-gray-dark font-light leading-relaxed">
              Estamos aquí para ayudarte. Escríbenos hoy mismo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="bg-uggc-beige border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-3xl font-light text-uggc-black">Envíanos un Mensaje</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="font-light text-uggc-gray-dark">Nombre</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Tu nombre completo"
                      required
                      maxLength={100}
                      className="bg-uggc-white border-uggc-gray/30 focus:border-uggc-gold rounded-none h-12"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-light text-uggc-gray-dark">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="tu@email.com"
                      required
                      maxLength={255}
                      className="bg-uggc-white border-uggc-gray/30 focus:border-uggc-gold rounded-none h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-light text-uggc-gray-dark">Teléfono</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+56 9 1234 5678"
                      required
                      maxLength={20}
                      className="bg-uggc-white border-uggc-gray/30 focus:border-uggc-gold rounded-none h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="font-light text-uggc-gray-dark">Mensaje</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Cuéntanos en qué podemos ayudarte..."
                      rows={5}
                      required
                      maxLength={1000}
                      className="bg-uggc-white border-uggc-gray/30 focus:border-uggc-gold rounded-none resize-none"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-uggc-black hover:bg-uggc-gray-dark text-uggc-white font-medium rounded-none h-14 text-base transition-all">
                    Enviar Mensaje
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <div className="space-y-8">
              <Card className="bg-uggc-gold border-0 shadow-lg">
                <CardContent className="p-8 space-y-8">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 flex-shrink-0 mt-1 text-uggc-black" />
                    <div>
                      <h3 className="font-medium mb-2 text-uggc-black text-lg">Dirección</h3>
                      <p className="text-uggc-gray-dark font-light">Coimas 153, San Felipe</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 flex-shrink-0 mt-1 text-uggc-black" />
                    <div>
                      <h3 className="font-medium mb-2 text-uggc-black text-lg">WhatsApp</h3>
                      <a 
                        href="https://api.whatsapp.com/send?phone=+56963313959" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-uggc-gray-dark hover:text-uggc-black transition-colors font-light"
                      >
                        +56 9 6331 3959
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 flex-shrink-0 mt-1 text-uggc-black" />
                    <div>
                      <h3 className="font-medium mb-2 text-uggc-black text-lg">Email</h3>
                      <a 
                        href="mailto:cordovagarayabogadas@gmail.com"
                        className="text-uggc-gray-dark hover:text-uggc-black transition-colors break-all font-light"
                      >
                        cordovagarayabogadas@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Instagram className="w-6 h-6 flex-shrink-0 mt-1 text-uggc-black" />
                    <div>
                      <h3 className="font-medium mb-2 text-uggc-black text-lg">Instagram</h3>
                      <a 
                        href="https://instagram.com/abogadascyg" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-uggc-gray-dark hover:text-uggc-black transition-colors font-light"
                      >
                        @abogadascyg
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
