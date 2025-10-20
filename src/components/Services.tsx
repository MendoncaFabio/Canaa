import { Sun, Home, Building2, Sparkles, Droplets, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function Services() {
  const services = [
    {
      icon: Sun,
      title: "Limpeza de Placas Solares",
      description: "Manutenção especializada para painéis fotovoltaicos residenciais, comerciais e industriais. Aumente a eficiência energética em até 30%.",
      features: [
        "Produtos especializados não abrasivos",
        "Técnicas que preservam a película protetora",
        "Inspeção completa do sistema",
        "Relatório fotográfico"
      ]
    },
    {
      icon: Home,
      title: "Limpeza Residencial Pós-Obra",
      description: "Deixamos seu novo espaço pronto para morar com limpeza profunda pós-construção ou reforma.",
      features: [
        "Remoção de sujeira pesada",
        "Limpeza de pisos e paredes",
        "Janelas e esquadrias",
        "Desinfecção de ambientes"
      ]
    },
    {
      icon: Building2,
      title: "Limpeza Industrial",
      description: "Soluções profissionais para ambientes comerciais e industriais de grande porte.",
      features: [
        "Equipamentos profissionais",
        "Equipe qualificada",
        "Horários flexíveis",
        "Contratos personalizados"
      ]
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-4">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Nossos Serviços</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Soluções Completas em Limpeza
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Atendemos residências, empresas e indústrias em todo o Pará com excelência e profissionalismo
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-primary transition-all duration-300 animate-slide-up border-2 hover:border-primary/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="h-16 w-16 rounded-2xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-glow">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Shield className="h-3 w-3 text-primary" />
                      </div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="max-w-4xl mx-auto gradient-primary text-primary-foreground border-0">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <Droplets className="h-8 w-8 text-secondary-foreground" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-2xl font-bold mb-1">Limpeza Especializada</h3>
                    <p className="text-primary-foreground/90">
                      Produtos adequados para cada tipo de superfície
                    </p>
                  </div>
                </div>
                <div className="text-center md:text-right">
                  <div className="text-4xl font-bold text-secondary mb-1">100%</div>
                  <div className="text-sm text-primary-foreground/90">Seguro e Eficaz</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
