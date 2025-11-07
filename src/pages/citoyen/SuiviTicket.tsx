import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, ArrowLeft, CheckCircle2, Clock, User } from "lucide-react";
import { Link } from "react-router-dom";
import { SmartTicketClassification } from "@/components/SmartTicketClassification";
import { CitoyenMenu } from "@/components/CitoyenMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const SuiviTicket = () => {
  const ticketStatuses = [
    { label: "Ticket créé", date: "29 Jan 2025, 14:30", status: "completed" },
    { label: "Ticket assigné", date: "29 Jan 2025, 14:45", status: "completed" },
    { label: "Technicien en route", date: "29 Jan 2025, 15:20", status: "current" },
    { label: "Intervention en cours", date: "En attente", status: "pending" },
    { label: "Problème résolu", date: "En attente", status: "pending" },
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
            <h1 className="text-xl font-bold">Suivi de ticket</h1>
          </div>
          <CitoyenMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-6 mb-6 shadow-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Ticket #TKT-2025-00123</p>
              <h2 className="text-2xl font-bold mt-1">Coupure d'électricité</h2>
            </div>
            <Badge className="bg-secondary">En cours</Badge>
          </div>
          <p className="text-muted-foreground">
            📍 Quartier Kaloum, Conakry
          </p>
        </Card>

        <SmartTicketClassification 
          type="panne"
          description="Coupure d'électricité depuis ce matin dans mon quartier"
        />

        <Card className="p-6 my-6 shadow-card">
          <h3 className="font-bold mb-4">Technicien assigné</h3>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="font-semibold">Mamadou Diallo</p>
              <p className="text-sm text-muted-foreground">Technicien senior</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 shadow-card">
          <h3 className="font-bold mb-6">État d'avancement</h3>
          <div className="space-y-6">
            {ticketStatuses.map((status, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    status.status === "completed" ? "bg-success" :
                    status.status === "current" ? "bg-secondary" :
                    "bg-muted"
                  }`}>
                    {status.status === "completed" ? (
                      <CheckCircle2 className="w-5 h-5 text-success-foreground" />
                    ) : (
                      <Clock className={`w-5 h-5 ${status.status === "current" ? "text-secondary-foreground" : "text-muted-foreground"}`} />
                    )}
                  </div>
                  {index < ticketStatuses.length - 1 && (
                    <div className={`w-0.5 h-12 ${
                      status.status === "completed" ? "bg-success" : "bg-muted"
                    }`} />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <p className={`font-semibold ${status.status === "current" ? "text-secondary" : ""}`}>
                    {status.label}
                  </p>
                  <p className="text-sm text-muted-foreground">{status.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Temps estimé d'intervention : <strong className="text-foreground">30-45 minutes</strong>
          </p>
        </div>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default SuiviTicket;
