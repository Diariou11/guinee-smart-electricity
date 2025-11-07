import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, ArrowLeft, User, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { ManagerMenu } from "@/components/ManagerMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const GestionTechniciens = () => {
  const technicians = [
    {
      id: "GSE-TECH-001",
      name: "Mamadou Diallo",
      status: "active",
      location: "Conakry Centre",
      tickets: 5,
      rating: 4.8,
    },
    {
      id: "GSE-TECH-002",
      name: "Aissatou Bah",
      status: "active",
      location: "Matam",
      tickets: 3,
      rating: 4.9,
    },
    {
      id: "GSE-TECH-003",
      name: "Ibrahima Sow",
      status: "offline",
      location: "Ratoma",
      tickets: 0,
      rating: 4.7,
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
            <div className="w-10 h-10 bg-success rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-success-foreground" />
            </div>
            <h1 className="text-xl font-bold">Gestion des techniciens</h1>
          </div>
          <ManagerMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-6 shadow-card">
            <div className="text-center">
              <p className="text-3xl font-bold text-success">45</p>
              <p className="text-sm text-muted-foreground">Techniciens actifs</p>
            </div>
          </Card>
          <Card className="p-6 shadow-card">
            <div className="text-center">
              <p className="text-3xl font-bold text-secondary">127</p>
              <p className="text-sm text-muted-foreground">Tickets assignés</p>
            </div>
          </Card>
          <Card className="p-6 shadow-card">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary">4.8</p>
              <p className="text-sm text-muted-foreground">Note moyenne</p>
            </div>
          </Card>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg">Équipe terrain</h3>
          <Link to="/manager/assigner">
            <Button>Assigner un ticket</Button>
          </Link>
        </div>

        <div className="space-y-4">
          {technicians.map((tech) => (
            <Card key={tech.id} className="p-6 shadow-card hover:shadow-hover transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-success" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-bold">{tech.name}</h4>
                      <p className="text-sm text-muted-foreground">{tech.id}</p>
                    </div>
                    <Badge className={tech.status === "active" ? "bg-success" : "bg-muted"}>
                      {tech.status === "active" ? "En ligne" : "Hors ligne"}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span>{tech.location}</span>
                    </div>
                    <span>{tech.tickets} tickets actifs</span>
                    <span>⭐ {tech.rating}/5</span>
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

export default GestionTechniciens;
