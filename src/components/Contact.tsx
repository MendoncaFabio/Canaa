import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function Contact() {
  const handleWhatsApp = () => {
    window.open("https://wa.me/5594991585676?text=Olá! Gostaria de solicitar um orçamento.", "_blank");
  };

  const handleCall = () => {
    window.location.href = "tel:+5594991585676";
  };

  return (
    <section id="contato" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-4">
              <MessageCircle className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Entre em Contato</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Solicite seu Orçamento
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Atendimento rápido e personalizado para suas necessidades de limpeza
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="hover:shadow-primary transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-2xl gradient-primary flex items-center justify-center flex-shrink-0 shadow-glow">
                    <Phone className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">Telefone</h3>
                    <p className="text-muted-foreground mb-4">
                      Ligue agora para um atendimento imediato
                    </p>
                    <Button
                      onClick={handleCall}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      94 99158-5676
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-primary transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-2xl gradient-secondary flex items-center justify-center flex-shrink-0 shadow-glow">
                    <MessageCircle className="h-7 w-7 text-secondary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">WhatsApp</h3>
                    <p className="text-muted-foreground mb-4">
                      Converse conosco pelo aplicativo
                    </p>
                    <Button
                      onClick={handleWhatsApp}
                      className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Abrir WhatsApp
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-muted/50 border-2">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Localização</h3>
                    <p className="text-muted-foreground">
                      Atendemos todo o estado do Pará
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Horário de Atendimento</h3>
                    <p className="text-muted-foreground">
                      Segunda a Sábado: 8h às 18h
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="mt-12 text-center">
            <div className="inline-block gradient-primary rounded-2xl p-8 shadow-primary">
              <h3 className="text-2xl font-bold mb-3 text-white">Orçamento Sem Compromisso</h3>
              <p className="text-white/90 mb-6 max-w-md">
                Entre em contato agora e receba uma proposta personalizada para suas necessidades
              </p>
              <Button
                size="lg"
                onClick={handleWhatsApp}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-glow"
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                Solicitar Orçamento Agora
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
