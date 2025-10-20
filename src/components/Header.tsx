import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import logo from "@/assets/logo.jpg";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Canaã Clean" className="h-12 w-12 rounded-lg object-cover" />
            <div className="hidden sm:block">
              <h2 className={`text-xl font-bold ${isScrolled ? 'text-foreground' : 'text-white'} transition-colors`}>Canaã Clean</h2>
              <p className={`text-xs ${isScrolled ? 'text-muted-foreground' : 'text-white/80'} transition-colors`}>Serviços de Limpeza</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("inicio")}
              className={`${isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-secondary'} transition-colors font-medium`}
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection("servicos")}
              className={`${isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-secondary'} transition-colors font-medium`}
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection("importancia")}
              className={`${isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-secondary'} transition-colors font-medium`}
            >
              Por quê?
            </button>
            <button
              onClick={() => scrollToSection("galeria")}
              className={`${isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-secondary'} transition-colors font-medium`}
            >
              Galeria
            </button>
            <button
              onClick={() => scrollToSection("contato")}
              className={`${isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-secondary'} transition-colors font-medium`}
            >
              Contato
            </button>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button
              size="sm"
              className="hidden sm:flex items-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90"
            >
              <Phone className="h-4 w-4" />
              <span className="font-semibold">94 99158-5676</span>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className={`md:hidden ${isScrolled ? '' : 'text-white hover:text-white/90'}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-border animate-fade-in bg-background/95 backdrop-blur-md rounded-lg">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("inicio")}
                className="text-left text-foreground hover:text-primary transition-colors font-medium"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("servicos")}
                className="text-left text-foreground hover:text-primary transition-colors font-medium"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection("importancia")}
                className="text-left text-foreground hover:text-primary transition-colors font-medium"
              >
                Por quê?
              </button>
              <button
                onClick={() => scrollToSection("galeria")}
                className="text-left text-foreground hover:text-primary transition-colors font-medium"
              >
                Galeria
              </button>
              <button
                onClick={() => scrollToSection("contato")}
                className="text-left text-foreground hover:text-primary transition-colors font-medium"
              >
                Contato
              </button>
              <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 gap-2">
                <Phone className="h-4 w-4" />
                <span className="font-semibold">94 99158-5676</span>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
