import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Navigation, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { TechnicienMenu } from "@/components/TechnicienMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const NavigationIntervention = () => {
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
              <Navigation className="w-6 h-6 text-success-foreground" />
            </div>
            <h1 className="text-xl font-bold">Navigation</h1>
          </div>
          <TechnicienMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <Card className="p-4 mb-6 shadow-card h-96 bg-gradient-to-br from-success/10 to-success/5 flex items-center justify-center">
          <div className="text-center">
            <Navigation className="w-16 h-16 text-success mx-auto mb-4" />
            <p className="text-xl font-bold mb-2">Itinéraire en cours</p>
            <p className="text-muted-foreground">Distance : 1.2 km</p>
            <p className="text-muted-foreground">Temps estimé : 5 minutes</p>
          </div>
        </Card>

        <Card className="p-6 shadow-card mb-4">
          <h3 className="font-bold mb-2">Destination</h3>
          <p className="text-muted-foreground">Quartier Nzeng-Ayong, Libreville</p>
          <p className="text-sm text-muted-foreground mt-2">Ticket #TKT-2025-00123</p>
        </Card>

        <Button 
          size="lg" 
          variant="success" 
          className="w-full"
          onClick={() => navigate("/technicien/statut")}
        >
          J'arrive sur place
        </Button>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default NavigationIntervention;
