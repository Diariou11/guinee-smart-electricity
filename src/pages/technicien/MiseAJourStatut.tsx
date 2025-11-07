import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wrench, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { TechnicienMenu } from "@/components/TechnicienMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const MiseAJourStatut = () => {
  const navigate = useNavigate();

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
            <h1 className="text-xl font-bold">Mise à jour du statut</h1>
          </div>
          <TechnicienMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-6 mb-6 shadow-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">#TKT-2025-00123</p>
              <h2 className="text-xl font-bold mt-1">Coupure d'électricité</h2>
            </div>
            <Badge className="bg-destructive">Urgent</Badge>
          </div>
          <p className="text-muted-foreground">Quartier Nzeng-Ayong, Libreville</p>
        </Card>

        <div className="space-y-3">
          <Button 
            size="lg" 
            variant="success" 
            className="w-full"
            onClick={() => navigate("/technicien/cloture")}
          >
            Démarrer l'intervention
          </Button>
          
          <Button 
            size="lg" 
            variant="secondary" 
            className="w-full"
          >
            Demander du matériel
          </Button>

          <Button 
            size="lg" 
            variant="outline" 
            className="w-full"
          >
            Signaler un problème
          </Button>
        </div>

        <Card className="p-4 mt-6 bg-muted/50">
          <p className="text-sm text-muted-foreground text-center">
            💡 Le statut sera mis à jour automatiquement et visible par le client et les managers
          </p>
        </Card>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default MiseAJourStatut;
