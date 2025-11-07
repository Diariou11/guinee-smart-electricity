import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Landmark, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";

const ConnexionEtat = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      navigate("/etat/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 shadow-card">
        <div className="flex flex-col items-center mb-8">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-24 mb-6" />
          </Link>
          <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mb-4">
            <Landmark className="w-8 h-8 text-secondary-foreground" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Espace État</h1>
          <p className="text-sm text-muted-foreground text-center">
            Accès réservé au Ministère de l'Énergie
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email officiel</Label>
            <Input
              id="email"
              type="email"
              placeholder="prenom.nom@energie.gov.gn"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Mot de passe</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <Button type="submit" className="w-full">
            Se connecter
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary flex items-center justify-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Retour à l'accueil
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default ConnexionEtat;