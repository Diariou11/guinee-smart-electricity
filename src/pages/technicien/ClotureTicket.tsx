import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, ArrowLeft, Camera } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { TechnicienMenu } from "@/components/TechnicienMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const ClotureTicket = () => {
  const [notes, setNotes] = useState("");
  const navigate = useNavigate();

  const handleClose = () => {
    navigate("/technicien/historique");
  };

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
              <CheckCircle2 className="w-6 h-6 text-success-foreground" />
            </div>
            <h1 className="text-xl font-bold">Clôture du ticket</h1>
          </div>
          <TechnicienMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-6 mb-6 shadow-card bg-gradient-to-br from-success/10 to-success/5 border-success/20">
          <div className="text-center">
            <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10 text-success-foreground" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Intervention terminée !</h2>
            <p className="text-muted-foreground">Ticket #TKT-2025-00123</p>
          </div>
        </Card>

        <Card className="p-6 shadow-card mb-6">
          <h3 className="font-bold mb-4">Notes d'intervention (optionnel)</h3>
          <Textarea
            placeholder="Décrivez les actions effectuées, le matériel utilisé, etc."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="min-h-32 mb-4"
          />

          <Button variant="outline" className="w-full">
            <Camera className="w-4 h-4 mr-2" />
            Ajouter une photo
          </Button>
        </Card>

        <div className="space-y-3">
          <Button 
            size="lg" 
            variant="success" 
            className="w-full"
            onClick={handleClose}
          >
            Confirmer la clôture
          </Button>

          <div className="text-center text-sm text-muted-foreground">
            Le client sera automatiquement notifié
          </div>
        </div>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default ClotureTicket;
