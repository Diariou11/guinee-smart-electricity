import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Building2, AlertCircle, CheckCircle, Info } from "lucide-react";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { PMEMenu } from "@/components/PMEMenu";

const NotificationsPME = () => {
  const notifications = [
    {
      type: "warning",
      titre: "Facture à payer",
      message: "Votre facture de Janvier 2025 est disponible. Montant: 1,250,000 GNF",
      date: "Il y a 2 heures",
      icon: AlertCircle,
    },
    {
      type: "success",
      titre: "Paiement confirmé",
      message: "Votre paiement de Décembre 2024 a été traité avec succès",
      date: "Il y a 1 jour",
      icon: CheckCircle,
    },
    {
      type: "info",
      titre: "Conseil d'économie",
      message: "EVA recommande de déplacer vos opérations aux heures creuses pour économiser 18%",
      date: "Il y a 2 jours",
      icon: Info,
    },
    {
      type: "warning",
      titre: "Surconsommation détectée",
      message: "Une consommation inhabituelle a été détectée mercredi dernier. Vérifiez vos équipements.",
      date: "Il y a 3 jours",
      icon: AlertCircle,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-16" />
          </Link>
          <PMEMenu />
        </div>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
            <Bell className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Notifications</h1>
            <p className="text-muted-foreground">Entreprise SARL - PRO-1234567890</p>
          </div>
        </div>

        <div className="space-y-4">
          {notifications.map((notif, idx) => {
            const Icon = notif.icon;
            const colorClass = 
              notif.type === "warning" ? "bg-warning/10 text-warning" :
              notif.type === "success" ? "bg-success/10 text-success" :
              "bg-primary/10 text-primary";
            
            return (
              <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{notif.titre}</h3>
                    <p className="text-muted-foreground mb-2">{notif.message}</p>
                    <p className="text-sm text-muted-foreground">{notif.date}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <Link to="/pme/dashboard">
          <Button variant="outline" className="mt-6">
            Retour au tableau de bord
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotificationsPME;
