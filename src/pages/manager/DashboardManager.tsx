import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatCard } from "@/components/StatCard";
import { Ticket, CheckCircle2, Clock, Users, User, TrendingUp, AlertTriangle, Zap, Activity } from "lucide-react";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { ManagerMenu } from "@/components/ManagerMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";
import { Progress } from "@/components/ui/progress";

const DashboardManager = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-20 md:h-24 w-auto" />
            <div className="hidden md:block">
              <h1 className="text-xl font-bold">Dashboard Manager</h1>
              <p className="text-xs text-muted-foreground">Guinea Smart Electricity</p>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/manager/profil">
              <Button variant="ghost" size="icon">
                <User className="w-5 h-5" />
              </Button>
            </Link>
            <ManagerMenu />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <h2 className="text-3xl font-bold mb-8">Vue d'ensemble</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Ticket}
            title="Tickets ouverts"
            value="147"
            subtitle="+12 aujourd'hui"
            trend="up"
            color="primary"
          />
          <StatCard
            icon={CheckCircle2}
            title="Taux de résolution"
            value="92%"
            subtitle="+5% ce mois"
            trend="up"
            color="success"
          />
          <StatCard
            icon={Clock}
            title="Temps moyen"
            value="38 min"
            subtitle="Temps de résolution"
            color="secondary"
          />
          <StatCard
            icon={Users}
            title="Techniciens actifs"
            value="45"
            subtitle="Sur 52 agents"
            color="primary"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Performance des équipes</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Équipe Kaloum</span>
                  <span className="text-sm font-medium">94%</span>
                </div>
                <Progress value={94} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Équipe Matam</span>
                  <span className="text-sm font-medium">88%</span>
                </div>
                <Progress value={88} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Équipe Ratoma</span>
                  <span className="text-sm font-medium">91%</span>
                </div>
                <Progress value={91} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Équipe Dixinn</span>
                  <span className="text-sm font-medium">85%</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Activité EVA en temps réel</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Conversations actives</p>
                  <p className="text-xs text-muted-foreground">En cours maintenant</p>
                </div>
                <p className="text-2xl font-bold text-success">342</p>
              </div>
              <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Tickets créés aujourd'hui</p>
                  <p className="text-xs text-muted-foreground">Via EVA</p>
                </div>
                <p className="text-2xl font-bold text-primary">87</p>
              </div>
              <div className="flex items-center justify-between p-3 bg-secondary/10 rounded-lg">
                <div>
                  <p className="font-medium text-sm">Satisfaction moyenne</p>
                  <p className="text-xs text-muted-foreground">Cette semaine</p>
                </div>
                <p className="text-2xl font-bold text-secondary">4.7/5</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-success/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Tickets résolus</p>
                <p className="text-2xl font-bold">1,247</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Ce mois</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-warning/10 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Alertes en attente</p>
                <p className="text-2xl font-bold">23</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Nécessitent action</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Disponibilité réseau</p>
                <p className="text-2xl font-bold">98.5%</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">24 dernières heures</p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-secondary/10 rounded-lg">
                <Activity className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Interventions aujourd'hui</p>
                <p className="text-2xl font-bold">67</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">En cours: 12</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link to="/manager/statistiques">
            <div className="p-6 rounded-lg shadow-card hover:shadow-hover transition-all cursor-pointer bg-card">
              <h3 className="font-bold text-lg mb-2">📊 Statistiques EVA</h3>
              <p className="text-sm text-muted-foreground">Performance IA et analytics</p>
            </div>
          </Link>

          <Link to="/manager/carte-zones">
            <div className="p-6 rounded-lg shadow-card hover:shadow-hover transition-all cursor-pointer bg-card">
              <h3 className="font-bold text-lg mb-2">🗺️ Vue par zone</h3>
              <p className="text-sm text-muted-foreground">Carte interactive des régions</p>
            </div>
          </Link>

          <Link to="/manager/satisfaction">
            <div className="p-6 rounded-lg shadow-card hover:shadow-hover transition-all cursor-pointer bg-card">
              <h3 className="font-bold text-lg mb-2">😊 Satisfaction client</h3>
              <p className="text-sm text-muted-foreground">Résultats sondages</p>
            </div>
          </Link>

          <Link to="/manager/alertes">
            <div className="p-6 rounded-lg shadow-card hover:shadow-hover transition-all cursor-pointer bg-card">
              <h3 className="font-bold text-lg mb-2">⚠️ Alertes critiques</h3>
              <p className="text-sm text-muted-foreground">Incidents et fraudes</p>
            </div>
          </Link>

          <Link to="/manager/rapports">
            <div className="p-6 rounded-lg shadow-card hover:shadow-hover transition-all cursor-pointer bg-card">
              <h3 className="font-bold text-lg mb-2">📄 Rapports</h3>
              <p className="text-sm text-muted-foreground">Rapports automatiques</p>
            </div>
          </Link>

          <Link to="/manager/gestion-techniciens">
            <div className="p-6 rounded-lg shadow-card hover:shadow-hover transition-all cursor-pointer bg-card">
              <h3 className="font-bold text-lg mb-2">👥 Gestion techniciens</h3>
              <p className="text-sm text-muted-foreground">Assigner et gérer</p>
            </div>
          </Link>
        </div>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default DashboardManager;
