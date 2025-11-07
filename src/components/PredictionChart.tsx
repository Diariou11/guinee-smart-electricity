import { Card } from "@/components/ui/card";
import { TrendingUp, AlertTriangle } from "lucide-react";

export const PredictionChart = () => {
  const currentMonth = [
    { jour: "Sem 1", consommation: 62 },
    { jour: "Sem 2", consommation: 58 },
    { jour: "Sem 3", consommation: 65 },
    { jour: "Sem 4", consommation: 60, isPrediction: true },
  ];

  const total = currentMonth.reduce((sum, week) => sum + week.consommation, 0);
  const moyenne = 245 / 12; // Moyenne mensuelle basée sur l'historique
  const depassement = total > moyenne;

  return (
    <Card className="p-6 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg">Prédiction de consommation</h3>
        <TrendingUp className="w-5 h-5 text-primary" />
      </div>

      <div className="space-y-3 mb-4">
        {currentMonth.map((week, index) => (
          <div key={index}>
            <div className="flex justify-between mb-1">
              <span className={`text-sm ${week.isPrediction ? "text-muted-foreground italic" : ""}`}>
                {week.jour} {week.isPrediction && "(prévision)"}
              </span>
              <span className={`text-sm font-medium ${week.isPrediction ? "text-primary" : ""}`}>
                {week.consommation} kWh
              </span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full ${week.isPrediction ? "bg-primary/60" : "bg-secondary"}`}
                style={{ width: `${(week.consommation / 70) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center p-4 bg-primary/5 rounded-lg">
        <p className="text-2xl font-bold mb-1">{total} kWh</p>
        <p className="text-sm text-muted-foreground">Consommation prévue ce mois</p>
      </div>

      {depassement && (
        <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg flex items-start gap-2">
          <AlertTriangle className="w-5 h-5 text-warning mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Alerte dépassement</p>
            <p className="text-xs text-muted-foreground">
              Votre consommation ce mois dépasse votre moyenne. EVA vous recommande de réduire l'usage du climatiseur.
            </p>
          </div>
        </div>
      )}
    </Card>
  );
};
