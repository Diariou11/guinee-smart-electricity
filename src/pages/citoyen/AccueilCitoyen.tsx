import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Bell, User } from "lucide-react";
import { Link } from "react-router-dom";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { CitoyenMenu } from "@/components/CitoyenMenu";

const AccueilCitoyen = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-14 md:h-16 w-auto" />
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Bell className="w-5 h-5" />
            </Button>
            <Link to="/citoyen/profil">
              <Button variant="ghost" size="icon">
                <User className="w-5 h-5" />
              </Button>
            </Link>
            <CitoyenMenu />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* EVA Greeting */}
        <Card className="p-6 mb-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-0 shadow-card">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-energy rounded-full flex items-center justify-center flex-shrink-0">
              <Bell className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-xl font-bold mb-2">Bonjour Fatou ! 👋</h2>
              <p className="text-muted-foreground">
                Votre consommation ce mois-ci : <strong className="text-foreground">245 kWh</strong>
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                EVA a détecté une hausse de 15% par rapport au mois dernier.
              </p>
            </div>
          </div>
        </Card>

        {/* Stats rapides */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-primary">245</p>
            <p className="text-xs text-muted-foreground">kWh ce mois</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-success">450K</p>
            <p className="text-xs text-muted-foreground">GNF à payer</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-secondary">3</p>
            <p className="text-xs text-muted-foreground">Alertes</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl font-bold text-warning">15%</p>
            <p className="text-xs text-muted-foreground">Hausse</p>
          </Card>
        </div>

        {/* Alert */}
        <Card className="mb-6 p-4 bg-secondary/10 border-secondary/20">
          <div className="flex items-start gap-3">
            <Bell className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Conseil EVA</p>
              <p className="text-sm text-muted-foreground">
                Votre consommation est élevée le soir (20h-23h). Éteignez les appareils non utilisés pour économiser jusqu'à 35,000 GNF/mois.
              </p>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Link to="/citoyen/dashboard">
            <Card className="p-6 shadow-card hover:shadow-hover transition-all cursor-pointer">
              <h3 className="font-bold text-lg mb-2">📊 Mon Dashboard</h3>
              <p className="text-sm text-muted-foreground">Factures, historique et économies</p>
            </Card>
          </Link>
          <Link to="/citoyen/paiement">
            <Card className="p-6 shadow-card hover:shadow-hover transition-all cursor-pointer">
              <h3 className="font-bold text-lg mb-2">💳 Payer ma facture</h3>
              <p className="text-sm text-muted-foreground">Facture en attente : 450 000 GNF</p>
            </Card>
          </Link>
          <Link to="/citoyen/signalement">
            <Card className="p-6 shadow-card hover:shadow-hover transition-all cursor-pointer">
              <h3 className="font-bold text-lg mb-2">⚠️ Signaler un problème</h3>
              <p className="text-sm text-muted-foreground">Panne, fuite, anomalie</p>
            </Card>
          </Link>
          <Link to="/citoyen/parler-eva">
            <Card className="p-6 shadow-card hover:shadow-hover transition-all cursor-pointer bg-gradient-to-br from-primary/5 to-secondary/5">
              <h3 className="font-bold text-lg mb-2">💬 Parler à EVA</h3>
              <p className="text-sm text-muted-foreground">Assistant IA intelligent</p>
            </Card>
          </Link>
          <Link to="/citoyen/notifications">
            <Card className="p-6 shadow-card hover:shadow-hover transition-all cursor-pointer">
              <h3 className="font-bold text-lg mb-2">🔔 Notifications</h3>
              <p className="text-sm text-muted-foreground">3 nouvelles alertes</p>
            </Card>
          </Link>
        </div>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default AccueilCitoyen;
