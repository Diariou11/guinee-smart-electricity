import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Building2, Zap, Calendar, TrendingDown } from "lucide-react";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { PMEMenu } from "@/components/PMEMenu";
import { PredictionChart } from "@/components/PredictionChart";
import { ConsumptionHeatmap } from "@/components/ConsumptionHeatmap";

const StatistiquesPME = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-16" />
          </Link>
          <PMEMenu />
        </div>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Statistiques de Consommation</h1>
            <p className="text-muted-foreground">Entreprise SARL - PRO-1234567890</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ce mois</p>
                <p className="text-2xl font-bold">3,450 kWh</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-success/10 rounded-lg">
                <TrendingDown className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Évolution</p>
                <p className="text-2xl font-bold text-success">-12%</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-warning/10 rounded-lg">
                <Calendar className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Moyenne/jour</p>
                <p className="text-2xl font-bold">115 kWh</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-secondary/10 rounded-lg">
                <Building2 className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Prévision</p>
                <p className="text-2xl font-bold">3,200 kWh</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Prévisions de consommation</h3>
            <PredictionChart />
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Analyse par période</h3>
            <ConsumptionHeatmap />
          </Card>
        </div>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Recommandations d'économie d'énergie</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-success/5 rounded-lg border border-success/20">
              <TrendingDown className="w-5 h-5 text-success mt-0.5" />
              <div>
                <p className="font-semibold">Optimisez vos heures de production</p>
                <p className="text-sm text-muted-foreground">Réduisez votre consommation de 18% en déplaçant vos opérations énergivores aux heures creuses (22h-6h).</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-primary/5 rounded-lg border border-primary/20">
              <Zap className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="font-semibold">Vérifiez vos équipements</p>
                <p className="text-sm text-muted-foreground">Une surconsommation inhabituelle a été détectée le mercredi. Vérifiez l'état de vos machines.</p>
              </div>
            </div>
          </div>
        </Card>

        <Link to="/pme/dashboard">
          <Button variant="outline" className="mt-6">
            Retour au tableau de bord
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default StatistiquesPME;
