import { Card } from "@/components/ui/card";
import { Sparkles } from "lucide-react";
import beforeAfter1 from "@/assets/before-after-1.jpg";
import beforeAfter2 from "@/assets/before-after-2.jpg";

export function Gallery() {
  const images = [
    {
      src: beforeAfter1,
      alt: "Antes e depois - Escada limpa"
    },
    {
      src: beforeAfter2,
      alt: "Antes e depois - Ambiente comercial"
    }
  ];

  return (
    <section id="galeria" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-4">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Nossos Resultados</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Antes e Depois
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Veja a transformação que nossos serviços profissionais proporcionam
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {images.map((image, index) => (
            <Card
              key={index}
              className="overflow-hidden group hover:shadow-primary transition-all duration-300 animate-scale-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="max-w-3xl mx-auto gradient-secondary border-0 shadow-glow">
            <div className="p-8">
              <h3 className="text-3xl font-bold text-foreground dark:text-primary-foreground mb-3">
                Qualidade Comprovada
              </h3>
              <p className="text-lg text-foreground/90 dark:text-primary-foreground/90 mb-6">
                Cada projeto é executado com máxima atenção aos detalhes, 
                utilizando produtos profissionais e técnicas adequadas para cada superfície.
              </p>
              <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground/20 dark:bg-primary-foreground/20 backdrop-blur-sm">
                <Sparkles className="h-5 w-5 text-foreground dark:text-primary-foreground" />
                <span className="font-semibold text-foreground dark:text-primary-foreground">
                  Deixamos seu novo espaço pronto para morar
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
