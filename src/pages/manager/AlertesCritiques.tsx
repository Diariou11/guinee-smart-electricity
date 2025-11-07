import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, ArrowLeft, AlertTriangle, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { ManagerMenu } from "@/components/ManagerMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const AlertesCritiques = () => {
  const alerts = [
    {
      id: 1,
      type: "fraud",
      title: "Fraude détectée",
      description: "Anomalie de consommation détectée - Compte #45789",
      priority: "high",
      time: "Il y a 15 min",
    },
    {
      id: 2,
      type: "network",
      title: "Surcharge réseau",
      description: "Zone Matam - Charge à 95%",
      priority: "medium",
      time: "Il y a 1h",
    },
    {
      id: 3,
      type: "fraud",
      title: "Tentative de manipulation",
      description: "Compteur potentiellement trafiqué - Quartier Ratoma",
      priority: "high",
      time: "Il y a 2h",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/manager/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-destructive rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-destructive-foreground" />
            </div>
            <h1 className="text-xl font-bold">Alertes critiques</h1>
          </div>
          <ManagerMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Card className="p-6 shadow-card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-sm text-muted-foreground">Alertes actives</p>
              </div>
            </div>
          </Card>
          <Card className="p-6 shadow-card">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                <Zap className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-bold">12</p>
                <p className="text-sm text-muted-foreground">Résolues aujourd'hui</p>
              </div>
            </div>
          </Card>
        </div>

        <h3 className="font-bold text-lg mb-4">Alertes en cours</h3>
        <div className="space-y-4">
          {alerts.map((alert) => (
            <Card key={alert.id} className="p-6 shadow-card hover:shadow-hover transition-all">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                  alert.type === "fraud" ? "bg-destructive" : "bg-secondary"
                }`}>
                  {alert.type === "fraud" ? (
                    <Shield className="w-6 h-6 text-destructive-foreground" />
                  ) : (
                    <Zap className="w-6 h-6 text-secondary-foreground" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-bold">{alert.title}</h4>
                    <Badge className={alert.priority === "high" ? "bg-destructive" : "bg-secondary"}>
                      {alert.priority === "high" ? "Urgent" : "Attention"}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">{alert.time}</p>
                    <Button size="sm">Enquêter</Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default AlertesCritiques;
