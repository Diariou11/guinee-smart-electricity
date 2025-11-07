import { Bot, Zap, TrendingDown, MessageSquare, BarChart3, Shield } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "EVA : Votre Conseiller IA Personnel",
    stat: "95% de satisfaction"
  },
  {
    icon: Zap,
    title: "Détection Intelligente d'Anomalies",
    stat: "Résolution 3x plus rapide"
  },
  {
    icon: TrendingDown,
    title: "Réduction de Vos Factures",
    stat: "Économies moyennes : 30%"
  },
  {
    icon: MessageSquare,
    title: "Support Multicanal Unifié",
    stat: "Disponible 24h/24"
  },
  {
    icon: BarChart3,
    title: "Prédictions de Consommation",
    stat: "Précision de 92%"
  },
  {
    icon: Shield,
    title: "Paiements Sécurisés Simplifiés",
    stat: "100% sécurisé"
  }
];

export const ScrollingCarousel = () => {
  return (
    <div className="overflow-hidden py-8">
      {/* Premier bloc - défile vers la gauche */}
      <div className="flex gap-6 mb-6 animate-scroll-left">
        {[...features.slice(0, 3), ...features.slice(0, 3)].map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <div
              key={idx}
              className="flex-shrink-0 w-80 bg-gradient-to-br from-primary/10 via-primary/5 to-secondary/10 rounded-2xl p-6 border border-primary/10"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-bold text-lg flex-1">{feature.title}</h3>
              </div>
              <div className="inline-flex items-center gap-2 bg-success/20 text-success px-4 py-2 rounded-full font-semibold text-sm">
                <Zap className="w-4 h-4" />
                {feature.stat}
              </div>
            </div>
          );
        })}
      </div>

      {/* Deuxième bloc - défile vers la droite */}
      <div className="flex gap-6 animate-scroll-right">
        {[...features.slice(3, 6), ...features.slice(3, 6)].map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <div
              key={idx}
              className="flex-shrink-0 w-80 bg-gradient-to-br from-secondary/10 via-primary/5 to-primary/10 rounded-2xl p-6 border border-secondary/10"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 bg-secondary rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-secondary-foreground" />
                </div>
                <h3 className="font-bold text-lg flex-1">{feature.title}</h3>
              </div>
              <div className="inline-flex items-center gap-2 bg-success/20 text-success px-4 py-2 rounded-full font-semibold text-sm">
                <Zap className="w-4 h-4" />
                {feature.stat}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
