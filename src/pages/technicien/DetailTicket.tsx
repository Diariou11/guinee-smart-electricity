import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wrench, ArrowLeft, MapPin, Phone, Navigation } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { TechnicienMenu } from "@/components/TechnicienMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const DetailTicket = () => {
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
            <h1 className="text-xl font-bold">Détail de l'intervention</h1>
          </div>
          <TechnicienMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-6 mb-6 shadow-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">#TKT-2025-00123</p>
              <h2 className="text-2xl font-bold mt-1">Coupure d'électricité</h2>
            </div>
            <Badge className="bg-destructive">Urgent</Badge>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-muted-foreground mt-1" />
              <div>
                <p className="font-semibold">Adresse</p>
                <p className="text-muted-foreground">Quartier Nzeng-Ayong, Libreville</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-muted-foreground mt-1" />
              <div>
                <p className="font-semibold">Client</p>
                <p className="text-muted-foreground">Fatou Diallo - 074 XX XX XX</p>
              </div>
            </div>

            <div>
              <p className="font-semibold mb-2">Description</p>
              <p className="text-muted-foreground">
                Coupure d'électricité complète depuis 2 heures. Tous les voisins sont affectés. 
                Possibilité de panne au niveau du transformateur.
              </p>
            </div>

            <div className="pt-4 border-t">
              <p className="text-sm text-muted-foreground">Créé il y a 15 min</p>
            </div>
          </div>
        </Card>

        <div className="space-y-3">
          <Button 
            size="lg" 
            variant="success" 
            className="w-full"
            onClick={() => navigate("/technicien/navigation")}
          >
            <Navigation className="w-4 h-4 mr-2" />
            Démarrer la navigation
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="w-full"
          >
            Appeler le client
          </Button>
        </div>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default DetailTicket;
