import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { BarChart3, ArrowLeft, TrendingUp, Download } from "lucide-react";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { EtatMenu } from "@/components/EtatMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";
import { StatCard } from "@/components/StatCard";

const StatistiquesNationales = () => {
  const regions = [
    { nom: "Conakry", tickets: 1243, resolu: 94, satisfaction: 91 },
    { nom: "Kindia", tickets: 456, resolu: 89, satisfaction: 87 },
    { nom: "Boké", tickets: 342, resolu: 92, satisfaction: 88 },
    { nom: "Labé", tickets: 298, resolu: 87, satisfaction: 85 },
    { nom: "Kankan", tickets: 276, resolu: 90, satisfaction: 89 },
    { nom: "Mamou", tickets: 234, resolu: 93, satisfaction: 90 },
    { nom: "Faranah", tickets: 198, resolu: 91, satisfaction: 86 },
    { nom: "N'Zérékoré", tickets: 312, resolu: 88, satisfaction: 84 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-16 w-auto" />
          </Link>
          <Link to="/etat/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-secondary to-secondary/80 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-secondary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Statistiques nationales</h1>
          </div>
          <EtatMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard
            icon={TrendingUp}
            title="Total tickets"
            value="3,359"
            subtitle="Toutes régions"
            color="primary"
          />
          <StatCard
            icon={BarChart3}
            title="Taux résolution moyen"
            value="91%"
            subtitle="+2% ce mois"
            trend="up"
            color="success"
          />
          <StatCard
            icon={TrendingUp}
            title="Satisfaction moyenne"
            value="88%"
            subtitle="National"
            color="secondary"
          />
        </div>

        <Card className="p-6 shadow-card mb-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-xl">Performance par région</h3>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Exporter
            </Button>
          </div>

          <div className="space-y-6">
            {regions.map((region) => (
              <div key={region.nom} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold">{region.nom}</h4>
                    <p className="text-sm text-muted-foreground">{region.tickets} tickets traités</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-success">{region.resolu}% résolus</p>
                    <p className="text-sm text-muted-foreground">{region.satisfaction}% satisfaction</p>
                  </div>
                </div>
                <Progress value={region.resolu} className="h-2" />
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 shadow-card">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-success" />
            Analyse nationale
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-success">✓</span>
              <span>Conakry maintient le meilleur taux de résolution avec 94%</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-success">✓</span>
              <span>Amélioration notable à Mamou (+5% ce trimestre)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-secondary">⚠</span>
              <span>N'Zérékoré nécessite un renforcement des équipes techniques</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-success">✓</span>
              <span>Déploiement EVA IA réussi dans toutes les régions</span>
            </li>
          </ul>
        </Card>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default StatistiquesNationales;