import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AlertCircle, Building2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { PMEMenu } from "@/components/PMEMenu";
import { toast } from "sonner";

const SignalementPME = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    type: "",
    description: "",
    localisation: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Votre signalement a été envoyé avec succès. Un technicien EDG vous contactera rapidement.");
    setTimeout(() => navigate("/pme/dashboard"), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-16" />
          </Link>
          <PMEMenu />
        </div>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-warning/20 rounded-xl flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-warning" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Signaler un Problème</h1>
            <p className="text-muted-foreground">Entreprise SARL - PRO-1234567890</p>
          </div>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="type">Type de problème</Label>
              <select
                id="type"
                className="w-full p-2 border rounded-md bg-background"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                required
              >
                <option value="">Sélectionnez un type</option>
                <option value="panne">Panne de courant</option>
                <option value="facture">Problème de facturation</option>
                <option value="compteur">Compteur défectueux</option>
                <option value="qualite">Qualité du service</option>
                <option value="autre">Autre</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="localisation">Localisation</Label>
              <Input
                id="localisation"
                placeholder="Adresse précise de votre entreprise"
                value={formData.localisation}
                onChange={(e) => setFormData({ ...formData, localisation: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description du problème</Label>
              <Textarea
                id="description"
                placeholder="Décrivez le problème en détail..."
                className="min-h-32"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
              />
            </div>

            <div className="flex gap-4">
              <Button type="submit" size="lg" className="flex-1">
                Envoyer le signalement
              </Button>
              <Link to="/pme/dashboard">
                <Button type="button" variant="outline" size="lg">
                  Annuler
                </Button>
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default SignalementPME;
