import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, TrendingUp, CreditCard, AlertCircle, FileText, Bell, User, Zap, Activity, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { PMEMenu } from "@/components/PMEMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";
import { Progress } from "@/components/ui/progress";

const DashboardPME = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-20 md:h-24" />
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/pme/profil">
              <Button variant="ghost" size="icon">
                <User className="w-5 h-5" />
              </Button>
            </Link>
            <PMEMenu />
          </div>
        </div>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
            <Building2 className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Tableau de bord PME</h1>
            <p className="text-muted-foreground">Entreprise SARL - PRO-1234567890</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <img src={guineaLogo} alt="EDG" className="w-8 h-8 object-contain" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Consommation ce mois</p>
                <p className="text-2xl font-bold">3,450 kWh</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-success/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Évolution</p>
                <p className="text-2xl font-bold text-success">-12%</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-warning/10 rounded-lg">
                <CreditCard className="w-6 h-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Montant à payer</p>
                <p className="text-2xl font-bold">1,250,000 GNF</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold mb-4">Consommation mensuelle</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Janvier 2025</span>
                  <span className="text-sm text-muted-foreground">3,450 kWh / 4,000 kWh</span>
                </div>
                <Progress value={86} className="h-2" />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">3,450</p>
                  <p className="text-xs text-muted-foreground">kWh ce mois</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-success">-12%</p>
                  <p className="text-xs text-muted-foreground">vs mois dernier</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-secondary">362 GNF</p>
                  <p className="text-xs text-muted-foreground">Prix moyen/kWh</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-accent-red">550</p>
                  <p className="text-xs text-muted-foreground">kWh restants</p>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Objectifs d'économie</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Objectif mensuel</span>
                  <span className="text-sm font-medium">68%</span>
                </div>
                <Progress value={68} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">Économisé: 340,000 GNF</p>
              </div>
              <div className="p-3 bg-success/10 rounded-lg">
                <p className="text-sm font-medium text-success mb-1">🎯 Excellent !</p>
                <p className="text-xs text-muted-foreground">Vous êtes en bonne voie pour atteindre votre objectif</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Actions rapides</h3>
            <div className="space-y-3">
              <Link to="/pme/paiement" className="block">
                <Button className="w-full justify-start" variant="outline">
                  <CreditCard className="w-4 h-4 mr-2" />
                  Payer ma facture
                </Button>
              </Link>
              <Link to="/pme/signalement" className="block">
                <Button className="w-full justify-start" variant="outline">
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Signaler un problème
                </Button>
              </Link>
              <Link to="/pme/statistiques" className="block">
                <Button className="w-full justify-start" variant="outline">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Voir mes statistiques
                </Button>
              </Link>
              <Link to="/pme/factures" className="block">
                <Button className="w-full justify-start" variant="outline">
                  <FileText className="w-4 h-4 mr-2" />
                  Mes factures
                </Button>
              </Link>
              <Link to="/pme/notifications" className="block">
                <Button className="w-full justify-start" variant="outline">
                  <Bell className="w-4 h-4 mr-2" />
                  Notifications
                </Button>
              </Link>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4">Informations entreprise</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Secteur d'activité</p>
                <p className="font-semibold">Commerce</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Responsable</p>
                <p className="font-semibold">Aissatou Bella Bah</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Adresse</p>
                <p className="font-semibold">Kaloum, Conakry</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Téléphone</p>
                <p className="font-semibold">+224 622 123 456</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-semibold">contact@entreprisesarl.gn</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Puissance souscrite</p>
                <p className="text-xl font-bold">15 kVA</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-success/10 rounded-lg">
                <Activity className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Heures de pointe</p>
                <p className="text-xl font-bold">08h-12h</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-secondary/10 rounded-lg">
                <DollarSign className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Économies totales</p>
                <p className="text-xl font-bold">2.4M GNF</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
      <FloatingEVAButton />
    </div>
  );
};

export default DashboardPME;
