import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Download, Home, Award } from "lucide-react";
import { Link } from "react-router-dom";

const ConfirmationPaiement = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-success/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl p-8 shadow-hover text-center">
        <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-12 h-12 text-success-foreground" />
        </div>

        <h1 className="text-3xl font-bold mb-2">Paiement confirmé !</h1>
        <p className="text-muted-foreground mb-8">Votre facture a été payée avec succès</p>

        <Card className="p-6 bg-gradient-to-br from-success/10 to-success/5 border-success/20 mb-6">
          <div className="grid grid-cols-2 gap-4 text-left">
            <div>
              <p className="text-sm text-muted-foreground">Numéro de transaction</p>
              <p className="font-bold">TXN-2025-00847</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="font-bold">29 Jan 2025, 14:23</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Facture</p>
              <p className="font-bold">FAC-2025-01</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Montant</p>
              <p className="font-bold text-2xl">450 000 GNF</p>
            </div>
          </div>
        </Card>

        <div className="flex items-center justify-center gap-2 mb-6 p-4 bg-secondary/10 rounded-lg">
          <Award className="w-6 h-6 text-secondary" />
          <div className="text-left">
            <p className="font-bold">Badge Fidélité débloqué !</p>
            <p className="text-sm text-muted-foreground">+50 points de fidélité</p>
          </div>
        </div>

        <div className="flex gap-4">
          <Button variant="outline" className="flex-1">
            <Download className="w-4 h-4 mr-2" />
            Télécharger le reçu
          </Button>
          <Link to="/citoyen/accueil" className="flex-1">
            <Button className="w-full">
              <Home className="w-4 h-4 mr-2" />
              Retour à l'accueil
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default ConfirmationPaiement;
