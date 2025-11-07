import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Zap, ArrowLeft, AlertCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { CitoyenMenu } from "@/components/CitoyenMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const SignalementAnomalie = () => {
  const [problemType, setProblemType] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (problemType && description) {
      navigate("/citoyen/suivi-ticket");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/citoyen/accueil">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Signaler un problème</h1>
          </div>
          <CitoyenMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-6 shadow-card">
          <div className="space-y-6">
            <div>
              <Label htmlFor="type" className="text-base font-semibold mb-2 block">
                Type de problème
              </Label>
              <Select value={problemType} onValueChange={setProblemType}>
                <SelectTrigger id="type" className="h-12">
                  <SelectValue placeholder="Sélectionnez le type de problème" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="coupure">Coupure d'électricité</SelectItem>
                  <SelectItem value="compteur">Problème de compteur</SelectItem>
                  <SelectItem value="facturation">Erreur de facturation</SelectItem>
                  <SelectItem value="cable">Câble endommagé</SelectItem>
                  <SelectItem value="autre">Autre problème</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="description" className="text-base font-semibold mb-2 block">
                Description détaillée
              </Label>
              <Textarea
                id="description"
                placeholder="Décrivez le problème en détail..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="min-h-32"
              />
            </div>

            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong>💡 Astuce :</strong> Plus votre description est précise, plus nous pourrons intervenir rapidement.
              </p>
            </div>

            <Button 
              size="lg" 
              className="w-full"
              onClick={handleSubmit}
              disabled={!problemType || !description}
            >
              Envoyer le signalement
            </Button>
          </div>
        </Card>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default SignalementAnomalie;
