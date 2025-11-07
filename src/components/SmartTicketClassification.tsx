import { Badge } from "@/components/ui/badge";
import { Clock, AlertTriangle, Zap } from "lucide-react";

interface TicketClassificationProps {
  type: string;
  description: string;
}

export const SmartTicketClassification = ({ type, description }: TicketClassificationProps) => {
  // Simulation de classification IA
  const getUrgence = () => {
    if (description.toLowerCase().includes("panne") || description.toLowerCase().includes("coupure")) {
      return { niveau: "Haute", couleur: "bg-error", temps: "< 2h", icon: Zap };
    }
    if (description.toLowerCase().includes("facture") || description.toLowerCase().includes("paiement")) {
      return { niveau: "Moyenne", couleur: "bg-warning", temps: "< 24h", icon: AlertTriangle };
    }
    return { niveau: "Basse", couleur: "bg-success", temps: "< 48h", icon: Clock };
  };

  const urgence = getUrgence();
  const Icon = urgence.icon;

  const getCategorie = () => {
    if (description.toLowerCase().includes("panne") || description.toLowerCase().includes("coupure")) {
      return "Panne technique";
    }
    if (description.toLowerCase().includes("facture") || description.toLowerCase().includes("paiement")) {
      return "Facturation";
    }
    if (description.toLowerCase().includes("compteur")) {
      return "Installation/Compteur";
    }
    return "Autre";
  };

  return (
    <div className="space-y-3 p-4 bg-primary/5 rounded-lg border border-primary/10">
      <div className="flex items-center gap-2">
        <Icon className="w-5 h-5 text-primary" />
        <span className="font-semibold text-sm">Classification automatique par IA</span>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Urgence</p>
          <Badge className={urgence.couleur}>
            {urgence.niveau}
          </Badge>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Temps de résolution estimé</p>
          <p className="text-sm font-semibold">{urgence.temps}</p>
        </div>
        <div className="col-span-2">
          <p className="text-xs text-muted-foreground mb-1">Catégorie</p>
          <p className="text-sm font-semibold">{getCategorie()}</p>
        </div>
      </div>

      <p className="text-xs text-muted-foreground italic">
        💡 Cette classification a été générée automatiquement par EVA pour optimiser la prise en charge de votre demande.
      </p>
    </div>
  );
};
