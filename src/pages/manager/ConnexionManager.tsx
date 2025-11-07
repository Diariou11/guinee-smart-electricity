import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { BarChart3, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const ConnexionManager = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email) {
      navigate("/manager/dashboard");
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
            <BarChart3 className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Connexion Manager</h1>
            <p className="text-sm text-muted-foreground">Espace de pilotage Guinea Smart</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-sm font-semibold mb-2 block">Email professionnel</label>
            <Input
              type="email"
              placeholder="manager@guineasm.gn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12"
            />
          </div>

          <Button 
            size="lg"
            className="w-full"
            onClick={handleLogin}
            disabled={!email}
          >
            Accéder au tableau de bord
          </Button>
        </div>
      </Card>
      <FloatingEVAButton />
    </div>
  );
};

export default ConnexionManager;
