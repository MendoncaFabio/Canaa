import { Phone, MapPin, Sparkles } from "lucide-react";
import logo from "@/assets/logo.jpg";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Canaã Clean" className="h-16 w-16 rounded-lg object-cover" />
              <div>
                <h3 className="text-2xl font-bold text-white">Canaã Clean</h3>
                <p className="text-sm text-white/80">Serviços de Limpeza</p>
              </div>
            </div>
            <p className="text-white/80 mb-4">
              Especialistas em limpeza de placas solares, pós-obra e serviços industriais no Pará.
            </p>
            <div className="flex items-center gap-2 text-secondary">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Deixamos seu novo espaço pronto para morar</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Nossos Serviços</h4>
            <ul className="space-y-2 text-white/80">
              <li>• Limpeza de Placas Solares</li>
              <li>• Limpeza de Pisos e Paredes</li>
              <li>• Remoção de Sujeira Pesada</li>
              <li>• Limpeza de Janelas e Portas</li>
              <li>• Limpeza Final e Desinfecção</li>
              <li>• Serviços Industriais</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Contato</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 flex-shrink-0 mt-0.5 text-secondary" />
                <div>
                  <p className="font-semibold text-secondary mb-1">Telefone</p>
                  <a
                    href="tel:+5594991585676"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    94 99158-5676
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5 text-secondary" />
                <div>
                  <p className="font-semibold text-secondary mb-1">Localização</p>
                  <p className="text-white/80">Pará, Brasil</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/60">
              © {currentYear} Canaã Clean. Todos os direitos reservados.
            </p>
            <p className="text-sm text-white/60">
              Serviços de limpeza profissional no Pará
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
