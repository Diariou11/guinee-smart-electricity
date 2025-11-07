import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatCard } from "@/components/StatCard";
import { Wrench, ArrowLeft, CheckCircle2, Clock, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { TechnicienMenu } from "@/components/TechnicienMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const HistoriqueInterventions = () => {
  const resolvedTickets = [
    { id: "TKT-2025-00123", type: "Coupure d'électricité", date: "Aujourd'hui, 16:30", duration: "45 min" },
    { id: "TKT-2025-00118", type: "Compteur défectueux", date: "Hier, 14:15", duration: "1h 20min" },
    { id: "TKT-2025-00115", type: "Câble endommagé", date: "Il y a 2 jours", duration: "2h 10min" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-success/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/technicien/tickets">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-success rounded-lg flex items-center justify-center">
              <Wrench className="w-6 h-6 text-success-foreground" />
            </div>
            <h1 className="text-xl font-bold">Historique</h1>
          </div>
          <TechnicienMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <StatCard
            icon={CheckCircle2}
            title="Interventions résolues"
            value="127"
            subtitle="Ce mois-ci"
            trend="up"
            color="success"
          />
          <StatCard
            icon={Clock}
            title="Temps moyen"
            value="45 min"
            subtitle="Par intervention"
            color="secondary"
          />
          <StatCard
            icon={TrendingUp}
            title="Taux de résolution"
            value="90%"
            subtitle="En < 24h"
            trend="up"
            color="success"
          />
        </div>

        <h2 className="text-2xl font-bold mb-4">Interventions récentes</h2>
        <div className="space-y-4">
          {resolvedTickets.map((ticket) => (
            <Card key={ticket.id} className="p-6 shadow-card hover:shadow-hover transition-all">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{ticket.id}</p>
                  <h3 className="font-bold text-lg mt-1">{ticket.type}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{ticket.date}</p>
                </div>
                <div className="text-right">
                  <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center mb-2">
                    <CheckCircle2 className="w-5 h-5 text-success" />
                  </div>
                  <p className="text-xs text-muted-foreground">Durée: {ticket.duration}</p>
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

export default HistoriqueInterventions;
