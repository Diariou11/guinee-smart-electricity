import { Card } from "@/components/ui/card";
import { Activity } from "lucide-react";

export const ConsumptionHeatmap = () => {
  const heures = [
    "6h", "9h", "12h", "15h", "18h", "21h", "0h", "3h"
  ];

  const intensite = [
    { heure: "6h", niveau: 20 },
    { heure: "9h", niveau: 40 },
    { heure: "12h", niveau: 60 },
    { heure: "15h", niveau: 70 },
    { heure: "18h", niveau: 95 },
    { heure: "21h", niveau: 85 },
    { heure: "0h", niveau: 30 },
    { heure: "3h", niveau: 15 },
  ];

  const getColor = (niveau: number) => {
    if (niveau > 80) return "bg-error";
    if (niveau > 60) return "bg-warning";
    if (niveau > 40) return "bg-secondary";
    return "bg-success";
  };

  return (
    <Card className="p-6 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg">Vos habitudes de consommation</h3>
        <Activity className="w-5 h-5 text-primary" />
      </div>

      <div className="grid grid-cols-4 gap-3 mb-4">
        {intensite.map((slot) => (
          <div key={slot.heure} className="text-center">
            <div className={`h-16 rounded-lg ${getColor(slot.niveau)} mb-2 flex items-end justify-center pb-2`}>
              <span className="text-xs font-bold text-white">{slot.niveau}%</span>
            </div>
            <p className="text-xs text-muted-foreground">{slot.heure}</p>
          </div>
        ))}
      </div>

      <div className="p-4 bg-primary/5 rounded-lg">
        <p className="font-semibold text-sm mb-2">💡 Conseil EVA</p>
        <p className="text-xs text-muted-foreground">
          Vos pics de consommation sont entre 15h et 21h. Essayez de décaler l'utilisation des appareils énergivores 
          (fer à repasser, machine à laver) en dehors de ces heures pour économiser.
        </p>
      </div>

      <div className="mt-4 flex gap-2 justify-center text-xs">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-success rounded"></div>
          <span className="text-muted-foreground">Faible</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-secondary rounded"></div>
          <span className="text-muted-foreground">Moyen</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-warning rounded"></div>
          <span className="text-muted-foreground">Élevé</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-error rounded"></div>
          <span className="text-muted-foreground">Très élevé</span>
        </div>
      </div>
    </Card>
  );
};
