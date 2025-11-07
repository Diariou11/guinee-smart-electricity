import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Bot, Zap, TrendingDown, MessageSquare, BarChart3, Shield } from "lucide-react";
import { Button } from "./ui/button";

const slides = [
  {
    icon: Bot,
    title: "EVA : Votre Conseiller IA Personnel",
    description: "Réponses instantanées 24h/24, fini les files d'attente. L'IA EDG comprend vos questions et résout vos problèmes en temps réel.",
    stat: "95% de satisfaction client"
  },
  {
    icon: Zap,
    title: "Détection Intelligente d'Anomalies",
    description: "EVA surveille votre compteur et détecte automatiquement les surconsommations ou pannes. Vous êtes alerté avant même que le problème s'aggrave.",
    stat: "Résolution 3x plus rapide"
  },
  {
    icon: TrendingDown,
    title: "Réduction de Vos Factures",
    description: "L'IA analyse vos habitudes et vous conseille pour économiser jusqu'à 30% sur votre consommation. EDG vous aide à optimiser votre budget.",
    stat: "Économies moyennes : 30%"
  },
  {
    icon: MessageSquare,
    title: "Support Multicanal Unifié",
    description: "App, SMS, WhatsApp, Web : EVA vous suit partout. Un historique unique pour un service client EDG cohérent et personnalisé.",
    stat: "Disponible 24h/24"
  },
  {
    icon: BarChart3,
    title: "Prédictions de Consommation",
    description: "Grâce à l'IA, anticipez vos factures futures et planifiez votre budget. Plus de mauvaises surprises, EDG vous accompagne en toute transparence.",
    stat: "Précision de 92%"
  },
  {
    icon: Shield,
    title: "Paiements Sécurisés Simplifiés",
    description: "Orange Money, MTN, Moov Money : payez en 2 clics avec la sécurité garantie. L'IA EDG facilite vos transactions tout en protégeant vos données.",
    stat: "100% sécurisé"
  }
];

export const EDGCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="relative bg-gradient-to-br from-primary/10 via-primary/5 to-secondary/10 rounded-3xl p-8 md:p-12 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"></div>

      <div className="relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-2xl mb-6 animate-scale-in shadow-hover">
            <Icon className="w-10 h-10 text-primary-foreground" />
          </div>
          <h3 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in">
            {slide.title}
          </h3>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-6 animate-fade-in">
            {slide.description}
          </p>
          <div className="inline-flex items-center gap-2 bg-success/20 text-success px-6 py-3 rounded-full font-bold text-lg animate-scale-in">
            <Zap className="w-5 h-5" />
            {slide.stat}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <Button
            variant="outline"
            size="icon"
            onClick={prevSlide}
            className="rounded-full hover-scale"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <div className="flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentSlide ? "w-8 bg-primary" : "w-2 bg-primary/30"
                }`}
                aria-label={`Aller à la slide ${idx + 1}`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={nextSlide}
            className="rounded-full hover-scale"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
