import { Card, CardContent } from "@/components/ui/card";
import {
  Heart,
  Scale,
  Briefcase,
  FileText,
  Baby,
  Users,
  Shield,
  AlertCircle,
  Home,
  Landmark,
  UserCheck,
  DollarSign,
  Car,
  ShoppingCart,
} from "lucide-react";
import { useState } from "react";

const PracticeAreas = () => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const familyAreas = [
    {
      icon: Heart,
      title: "Matrimonio y régimen matrimonial",
      items: [
        "Celebración y requisitos del matrimonio",
        "Efectos personales y patrimoniales del matrimonio",
        "Nulidad matrimonial",
        "Régimen patrimonial: sociedad conyugal, separación de bienes, participación en los gananciales",
        "Liquidación de sociedad conyugal",
      ],
    },
    {
      icon: FileText,
      title: "Disolución del matrimonio y divorcio",
      items: [
        "Separación de hecho",
        "Divorcio de común acuerdo",
        "Divorcio unilateral (por cese de convivencia)",
        "Compensación económica",
        "Efectos personales y patrimoniales del divorcio",
      ],
    },
    {
      icon: Baby,
      title: "Filiación",
      items: [
        "Determinación de la filiación (matrimonial y no matrimonial)",
        "Reconocimiento voluntario de hijos",
        "Impugnación o reclamación de paternidad o maternidad",
        "Acciones de filiación y pruebas biológicas",
        "Derechos y deberes entre padres e hijos",
      ],
    },
    {
      icon: Home,
      title: "Cuidado personal (tuición)",
      items: [
        "Cuidado personal del padre o madre",
        "Cuidado compartido",
        "Modificación o pérdida del cuidado personal",
        "Delegación del cuidado a terceros",
      ],
    },
    {
      icon: Users,
      title: "Relación directa y regular (visitas)",
      items: [
        "Régimen comunicacional entre el hijo y el progenitor que no tiene el cuidado personal",
        "Relación directa con abuelos u otros familiares",
        "Modificación o suspensión del régimen de visitas",
      ],
    },
    {
      icon: DollarSign,
      title: "Pensión de alimentos",
      items: [
        "Determinación y monto de la pensión alimenticia",
        "Alimentos mayores y menores",
        "Cumplimiento y ejecución de pensión alimenticia",
        "Retención judicial, apremios y sanciones por incumplimiento",
        "Rebaja, aumento o cese de alimentos",
      ],
    },
    {
      icon: Shield,
      title: "Violencia intrafamiliar (VIF)",
      items: [
        "Medidas cautelares y órdenes de protección",
        "Procedimientos ante el Tribunal de Familia",
        "Coordinación con Ministerio Público (en casos penales)",
        "Seguimiento y acompañamiento jurídico a víctimas",
      ],
    },
    {
      icon: UserCheck,
      title: "Cuidado y protección de menores y adultos mayores",
      items: [
        "Medidas de protección a niños, niñas y adolescentes",
        "Intervención del tribunal y organismos colaboradores",
        "Curadurías y tutelas",
        "Asuntos relativos a adultos mayores vulnerables",
      ],
    },
    {
      icon: Landmark,
      title: "Retención de fondos bancarios e inicio proceso extraordinario",
      items: [
        "Solicitud de retención de fondos bancarios por no pago de deuda de pensión de alimentos",
        "Proceso extraordinario: Fondos AFP",
      ],
    },
    {
      icon: FileText,
      title: "Otras materias complementarias",
      items: [
        "Compensación económica post divorcio",
        "Liquidación de bienes comunes",
        "Tramitaciones ante el Registro Civil",
        "Asesoría en acuerdos familiares extrajudiciales",
        "Autorización judicial de salida del país",
      ],
    },
  ];

  const civilAreas = [
    {
      icon: FileText,
      title: "Contratos y obligaciones",
      items: [
        "Redacción, revisión y resolución de contratos civiles y comerciales",
        "Arrendamientos de bienes raíces urbanos y rurales",
        "Compraventa",
        "Resolución, rescisión o nulidad de contratos",
      ],
    },
    {
      icon: Home,
      title: "Propiedad y derechos reales",
      items: [
        "Dominio y posesión",
        "Usufructo, uso y habitación",
        "Servidumbres",
        "Acciones posesorias",
        "Regularización de la propiedad raíz",
        "Reivindicación de bienes",
      ],
    },
    {
      icon: Landmark,
      title: "Bienes y sucesiones",
      items: [
        "Herencias y testamentos",
        "Posesión efectiva (testada e intestada)",
        "Partición de bienes hereditarios",
        "Declaración de herederos",
        "Aceptación o renuncia de herencia",
      ],
    },
    {
      icon: Briefcase,
      title: "Obligaciones y cobro judicial",
      items: ["Prescripción extintiva o adquisitiva"],
    },
    {
      icon: UserCheck,
      title: "Derecho de las personas",
      items: [
        "Interdicciones y nombramiento de curadores",
        "Declaraciones judiciales de muerte presunta",
        "Rectificación de partidas (nacimiento, matrimonio, defunción)",
        "Cambios de nombre",
      ],
    },
    {
      icon: Home,
      title: "Derecho inmobiliario",
      items: [
        "Compraventa y promesas de compraventa de inmuebles",
        "Estudio de títulos de propiedad",
        "Regularización de terrenos y saneamiento",
        "Arrendamientos",
      ],
    },
  ];

  const categories = [
    {
      id: "family",
      title: "Derecho de Familia",
      areas: familyAreas,
      description: "Especialistas en casos de familia, matrimonio, divorcio y custodia.",
    },
    {
      id: "civil",
      title: "Derecho Civil",
      areas: civilAreas,
      description: "Asesoría en contratos, propiedad y sucesiones.",
    },
  ];

  return (
    <section id="areas" className="py-20 md:py-32 bg-uggc-beige">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Header */}
          <div className="max-w-3xl space-y-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-light text-uggc-black leading-tight">
              Áreas de Práctica
            </h2>
            <p className="text-xl text-uggc-gray-dark font-light leading-relaxed">
              Ofrecemos asesoría legal especializada en derecho de familia y civil
            </p>
          </div>

          {/* Categories */}
          <div className="grid lg:grid-cols-2 gap-8">
            {categories.map((category) => (
              <Card
                key={category.id}
                className="bg-uggc-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <CardContent className="p-8 md:p-10">
                  <h3 className="text-3xl md:text-4xl font-light text-uggc-black mb-3">{category.title}</h3>
                  <p className="text-uggc-gray-dark font-light mb-8 text-lg">{category.description}</p>

                  <div className="space-y-2">
                    {category.areas.map((area, index) => (
                      <div key={index} className="border-t border-uggc-gray/30 first:border-0">
                        <button
                          onClick={() =>
                            setExpandedSection(
                              expandedSection === `${category.id}-${index}` ? null : `${category.id}-${index}`,
                            )
                          }
                          className="w-full flex items-center justify-between py-5 hover:text-uggc-gold transition-colors group"
                        >
                          <div className="flex items-center gap-4">
                            <area.icon className="w-5 h-5 flex-shrink-0 text-uggc-gold" />
                            <span className="font-light text-left text-lg">{area.title}</span>
                          </div>
                          <span className="text-2xl font-light text-uggc-gold">
                            {expandedSection === `${category.id}-${index}` ? "−" : "+"}
                          </span>
                        </button>

                        {expandedSection === `${category.id}-${index}` && (
                          <div className="pb-6 pl-9 space-y-3 animate-fade-in">
                            {area.items.map((item, i) => (
                              <div key={i} className="flex items-start gap-3 text-uggc-gray-dark font-light">
                                <span className="mt-1.5 text-uggc-gold">•</span>
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Services - Juzgado Policía Local */}
          <Card className="bg-uggc-gold border-0 shadow-lg">
            <CardContent className="p-8 md:p-10">
              <h3 className="text-3xl md:text-4xl font-light text-uggc-black mb-6">
                Trámites y causas ante el Juzgado de Policía Local
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <Car className="w-6 h-6 text-uggc-black" />
                    <h4 className="font-medium text-xl text-uggc-black">Infracciones de tránsito</h4>
                  </div>
                  <ul className="space-y-3 text-uggc-gray-dark font-light">
                    <li className="flex items-start gap-3">
                      <span className="mt-1 text-uggc-black">•</span>
                      <span>Multas por exceso de velocidad, semáforo en rojo, estacionamiento indebido, etc.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 text-uggc-black">•</span>
                      <span>Conducción sin licencia o con licencia vencida</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 text-uggc-black">•</span>
                      <span>Participación en accidentes de tránsito</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 text-uggc-black">•</span>
                      <span>Daños materiales y demandas civiles derivadas de accidentes</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 text-uggc-black">•</span>
                      <span>Solicitudes de suspensión o rebaja de multas</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 text-uggc-black">•</span>
                      <span>Reposición de licencias retenidas</span>
                    </li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <ShoppingCart className="w-6 h-6 text-uggc-black" />
                    <h4 className="font-medium text-xl text-uggc-black">Ley del Consumidor (Ley N.º 19.496)</h4>
                  </div>
                  <ul className="space-y-3 text-uggc-gray-dark font-light">
                    <li className="flex items-start gap-3">
                      <span className="mt-1 text-uggc-black">•</span>
                      <span>Demandas contra empresas por incumplimiento de contratos de consumo</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 text-uggc-black">•</span>
                      <span>Productos defectuosos o servicios deficientes</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 text-uggc-black">•</span>
                      <span>Publicidad engañosa</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 text-uggc-black">•</span>
                      <span>Cobros indebidos o cláusulas abusivas</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 text-uggc-black">•</span>
                      <span>Derecho a garantía, reparación o devolución</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
