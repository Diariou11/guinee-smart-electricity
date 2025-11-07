import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Zap, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const ConnexionCitoyen = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const navigate = useNavigate();

  const handleSendCode = () => {
    if (phoneNumber) {
      navigate("/citoyen/accueil");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 shadow-hover">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" />
          Retour
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
            <Zap className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Connexion Citoyen</h1>
            <p className="text-sm text-muted-foreground">Accédez à votre espace</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-sm font-semibold mb-2 block">Numéro de téléphone</label>
            <Input
              type="tel"
              placeholder="+224 6XX XXX XXX"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="h-12"
            />
          </div>

          <Button 
            className="w-full" 
            size="lg"
            onClick={handleSendCode}
            disabled={!phoneNumber}
          >
            Recevoir un code
          </Button>

          <div className="text-center">
            <Link to="/citoyen/inscription" className="text-sm text-primary hover:underline">
              Inscrire mon compteur
            </Link>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ConnexionCitoyen;
