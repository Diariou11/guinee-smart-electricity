import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, ArrowLeft, Info } from "lucide-react";
import { Link } from "react-router-dom";
import { CitoyenMenu } from "@/components/CitoyenMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const NotificationsCitoyen = () => {
  const notifications = [
    {
      id: 1,
      type: "alert",
      title: "Hausse de consommation détectée",
      message: "Votre consommation a augmenté de 15% ce mois-ci",
      time: "Il y a 2 heures",
      color: "secondary",
    },
    {
      id: 2,
      type: "info",
      title: "Coupure planifiée",
      message: "Maintenance prévue demain de 9h à 12h dans votre quartier",
      time: "Il y a 5 heures",
      color: "primary",
    },
    {
      id: 3,
      type: "success",
      title: "Facture disponible",
      message: "Votre facture de janvier est prête. Montant : 450 000 GNF",
      time: "Hier",
      color: "success",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/citoyen/accueil">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Notifications</h1>
          </div>
          <CitoyenMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="space-y-4">
          {notifications.map((notification) => {
            const iconColorClass = notification.color === "primary" ? "bg-primary text-primary-foreground" :
                                  notification.color === "secondary" ? "bg-secondary text-secondary-foreground" :
                                  "bg-success text-success-foreground";
            
            return (
              <Card key={notification.id} className="p-6 shadow-card hover:shadow-hover transition-all">
                <div className="flex gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${iconColorClass}`}>
                    <Info className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold mb-1">{notification.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                    <p className="text-xs text-muted-foreground">{notification.time}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default NotificationsCitoyen;
