import { Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const handleContact = () => {
    window.open("https://wa.me/5594991585676", "_blank");
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 gradient-hero" />
      
      {/* Animated overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-32 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary backdrop-blur-sm border border-secondary mb-4">
            <Sparkles className="h-4 w-4 text-secondary-foreground" />
            <span className="text-sm font-medium text-secondary-foreground">
              Especialistas em Limpeza Profissional
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            Maximize a Eficiência das suas{" "}
            <span className="text-secondary">Placas Solares</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Limpeza profissional de painéis solares, casas e indústrias no Pará. 
            Aumente em até 30% a geração de energia com nossa manutenção especializada.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              size="lg"
              onClick={handleContact}
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-glow text-lg px-8 py-6 group"
            >
              <Phone className="h-5 w-5 mr-2 group-hover:rotate-12 transition-transform" />
              Solicitar Orçamento
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.getElementById("servicos")?.scrollIntoView({ behavior: "smooth" })}
              className="text-lg px-8 py-6 bg-white/10 border-white/30 text-white hover:bg-white/20 hover:border-white/50"
            >
              Nossos Serviços
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 max-w-3xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-secondary mb-2">+30%</div>
              <div className="text-sm text-white/90">Aumento na Eficiência</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-secondary mb-2">100%</div>
              <div className="text-sm text-white/90">Satisfação Garantida</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
              <div className="text-3xl font-bold text-secondary mb-2">24h</div>
              <div className="text-sm text-white/90">Atendimento Rápido</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
}
