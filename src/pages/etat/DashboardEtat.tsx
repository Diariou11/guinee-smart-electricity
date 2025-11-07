import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatCard } from "@/components/StatCard";
import { Users, TrendingUp, MapPin, CheckCircle2, User, Zap, DollarSign, Activity, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { EtatMenu } from "@/components/EtatMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";
import { Progress } from "@/components/ui/progress";

const DashboardEtat = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-20 md:h-24 w-auto" />
            <div className="hidden md:block">
              <h1 className="text-xl font-bold">Dashboard National</h1>
              <p className="text-xs text-muted-foreground">Ministère de l'Énergie</p>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/etat/profil">
              <Button variant="ghost" size="icon">
                <User className="w-5 h-5" />
              </Button>
            </Link>
            <EtatMenu />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <h2 className="text-3xl font-bold mb-8">Vue nationale EDG</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Users}
            title="Clients EDG"
            value="2.4M"
            subtitle="Clients actifs"
            trend="up"
            color="primary"
          />
          <StatCard
            icon={CheckCircle2}
            title="Taux satisfaction"
            value="89%"
            subtitle="+3% ce trimestre"
            trend="up"
            color="success"
          />
          <StatCard
            icon={TrendingUp}
            title="Performance globale"
            value="92%"
            subtitle="Résolution tickets"
            color="secondary"
          />
          <StatCard
            icon={MapPin}
            title="Régions couvertes"
            value="8"
            subtitle="Toute la Guinée"
            color="primary"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Production et distribution nationale</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Capacité de production</span>
                  <span className="text-sm font-medium">450 MW / 580 MW</span>
                </div>
                <Progress value={78} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Taux d'électrification</span>
                  <span className="text-sm font-medium">36%</span>
                </div>
                <Progress value={36} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Pertes techniques</span>
                  <span className="text-sm font-medium">18%</span>
                </div>
                <Progress value={18} className="h-2" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Performance régionale</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
                <span className="font-medium text-sm">Conakry</span>
                <span className="text-sm font-bold text-success">95%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg">
                <span className="font-medium text-sm">Kindia</span>
                <span className="text-sm font-bold text-primary">88%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary/10 rounded-lg">
                <span className="font-medium text-sm">Kankan</span>
                <span className="text-sm font-bold text-secondary">82%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-warning/10 rounded-lg">
                <span className="font-medium text-sm">N'Zérékoré</span>
                <span className="text-sm font-bold text-warning">76%</span>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Production journalière</p>
                <p className="text-2xl font-bold">10,800 MWh</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">+5% vs hier</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-success/10 rounded-lg">
                <DollarSign className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Recettes mensuelles</p>
                <p className="text-2xl font-bold">45.2B GNF</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">+8% vs mois dernier</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-secondary/10 rounded-lg">
                <Activity className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Disponibilité réseau</p>
                <p className="text-2xl font-bold">92.3%</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">24h dernières</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-warning/10 rounded-lg">
                <Building2 className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Clients PME actifs</p>
                <p className="text-2xl font-bold">12,450</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">+340 ce mois</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link to="/etat/statistiques">
            <div className="p-6 rounded-lg shadow-card hover:shadow-hover transition-all cursor-pointer bg-card">
              <h3 className="font-bold text-lg mb-2">📊 Statistiques nationales</h3>
              <p className="text-sm text-muted-foreground">Données agrégées de toutes les régions</p>
            </div>
          </Link>

          <Link to="/etat/carte">
            <div className="p-6 rounded-lg shadow-card hover:shadow-hover transition-all cursor-pointer bg-card">
              <h3 className="font-bold text-lg mb-2">🗺️ Carte nationale</h3>
              <p className="text-sm text-muted-foreground">Vue cartographique du réseau EDG</p>
            </div>
          </Link>

          <Link to="/etat/performance">
            <div className="p-6 rounded-lg shadow-card hover:shadow-hover transition-all cursor-pointer bg-card">
              <h3 className="font-bold text-lg mb-2">📈 Performance régionale</h3>
              <p className="text-sm text-muted-foreground">Comparatif inter-régions</p>
            </div>
          </Link>

          <Link to="/etat/satisfaction">
            <div className="p-6 rounded-lg shadow-card hover:shadow-hover transition-all cursor-pointer bg-card">
              <h3 className="font-bold text-lg mb-2">😊 Satisfaction citoyenne</h3>
              <p className="text-sm text-muted-foreground">Retours et avis des usagers</p>
            </div>
          </Link>

          <Link to="/etat/rapports">
            <div className="p-6 rounded-lg shadow-card hover:shadow-hover transition-all cursor-pointer bg-card">
              <h3 className="font-bold text-lg mb-2">📄 Rapports officiels</h3>
              <p className="text-sm text-muted-foreground">Documents et bilans</p>
            </div>
          </Link>

          <Link to="/etat/profil">
            <div className="p-6 rounded-lg shadow-card hover:shadow-hover transition-all cursor-pointer bg-card">
              <h3 className="font-bold text-lg mb-2">👤 Mon profil</h3>
              <p className="text-sm text-muted-foreground">Informations personnelles</p>
            </div>
          </Link>
        </div>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default DashboardEtat;