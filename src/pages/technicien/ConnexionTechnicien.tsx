import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Wrench, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const ConnexionTechnicien = () => {
  const [agentId, setAgentId] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (agentId) {
      navigate("/technicien/tickets");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-success/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 shadow-hover">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" />
          Retour
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-success rounded-lg flex items-center justify-center">
            <Wrench className="w-6 h-6 text-success-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Connexion Technicien</h1>
            <p className="text-sm text-muted-foreground">Espace agent Guinea Smart</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-sm font-semibold mb-2 block">Identifiant agent</label>
            <Input
              type="text"
              placeholder="Ex: GSE-TECH-001"
              value={agentId}
              onChange={(e) => setAgentId(e.target.value)}
              className="h-12"
            />
          </div>

          <Button 
            variant="success"
            size="lg"
            className="w-full"
            onClick={handleLogin}
            disabled={!agentId}
          >
            Se connecter
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default ConnexionTechnicien;
