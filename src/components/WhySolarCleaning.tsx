import { AlertCircle, TrendingUp, DollarSign, Leaf, Sun, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import solarPanel from "@/assets/solar-panel.jpg";

export function WhySolarCleaning() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Aumento de 25-30% na Eficiência",
      description: "Placas sujas podem perder até 30% da capacidade de geração de energia"
    },
    {
      icon: DollarSign,
      title: "Economia na Conta de Luz",
      description: "Mais energia gerada significa maior economia mensal"
    },
    {
      icon: Leaf,
      title: "Maior Vida Útil dos Painéis",
      description: "Manutenção preventiva prolonga a durabilidade do investimento"
    },
    {
      icon: Sun,
      title: "Melhor Absorção Solar",
      description: "Superfície limpa capta mais raios solares de forma eficiente"
    }
  ];

  return (
    <section id="importancia" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Image Side */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden shadow-primary">
              <img
                src={solarPanel}
                alt="Painéis Solares Limpos"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-background/95 backdrop-blur-sm rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <Zap className="h-6 w-6 text-secondary" />
                    <h3 className="text-xl font-bold text-foreground">Energia Solar Eficiente</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Painéis limpos = Máxima geração de energia renovável
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 mb-6">
              <AlertCircle className="h-4 w-4 text-destructive" />
              <span className="text-sm font-medium text-destructive">Importante Saber</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Por Que Limpar suas{" "}
              <span className="text-gradient">Placas Solares</span>?
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              No clima do Pará, com alta incidência de chuvas e umidade, acumula-se poeira, 
              folhas, excrementos de pássaros e outros resíduos que reduzem drasticamente 
              a eficiência dos painéis solares. A limpeza regular é essencial para:
            </p>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <Card
                  key={index}
                  className="border-l-4 border-l-primary hover:shadow-md transition-all"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <benefit.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{benefit.title}</h3>
                        <p className="text-sm text-muted-foreground">{benefit.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-secondary/10 border-l-4 border-l-secondary rounded-lg p-6">
              <h4 className="font-bold text-lg text-foreground mb-2 flex items-center gap-2">
                <Sun className="h-5 w-5 text-secondary" />
                Frequência Recomendada
              </h4>
              <p className="text-muted-foreground">
                Para o clima do Pará, recomendamos limpeza a cada <strong>3-4 meses</strong> ou 
                sempre que notar redução na geração de energia. Em áreas industriais ou próximas 
                a estradas, a frequência pode ser maior.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
