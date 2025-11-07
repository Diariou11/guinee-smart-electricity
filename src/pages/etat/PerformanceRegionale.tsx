import { Card } from "@/components/ui/card";
import { EtatMenu } from "@/components/EtatMenu";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { TrendingUp, TrendingDown } from "lucide-react";

const PerformanceRegionale = () => {
  const regions = [
    { name: "Conakry", taux: 94, evolution: 2.5, tendance: "up" },
    { name: "Kankan", taux: 87, evolution: -1.2, tendance: "down" },
    { name: "Labé", taux: 91, evolution: 3.1, tendance: "up" },
    { name: "Nzérékoré", taux: 85, evolution: 1.8, tendance: "up" },
    { name: "Boké", taux: 89, evolution: -0.5, tendance: "down" },
    { name: "Faranah", taux: 83, evolution: 2.2, tendance: "up" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-16" />
          </Link>
          <EtatMenu />
        </div>

        <h1 className="text-3xl font-bold mb-8">Performance Régionale</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regions.map((region) => (
            <Card key={region.name} className="p-6">
              <h3 className="text-xl font-semibold mb-4">{region.name}</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Taux de disponibilité</p>
                  <p className="text-3xl font-bold">{region.taux}%</p>
                </div>
                <div className="flex items-center gap-2">
                  {region.tendance === "up" ? (
                    <TrendingUp className="w-5 h-5 text-success" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-destructive" />
                  )}
                  <span className={region.tendance === "up" ? "text-success" : "text-destructive"}>
                    {region.evolution > 0 ? "+" : ""}{region.evolution}%
                  </span>
                  <span className="text-sm text-muted-foreground">vs mois dernier</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PerformanceRegionale;
