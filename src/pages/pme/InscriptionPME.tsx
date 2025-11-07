import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building2, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";

const InscriptionPME = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    entreprise: "",
    secteur: "",
    compteur: "",
    responsable: "",
    telephone: "",
    email: "",
    adresse: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/pme/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 shadow-card">
        <div className="flex flex-col items-center mb-8">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-24 mb-6" />
          </Link>
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4">
            <Building2 className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Inscription PME</h1>
          <p className="text-sm text-muted-foreground text-center">
            Enregistrez votre entreprise
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="entreprise">Nom de l'entreprise</Label>
            <Input
              id="entreprise"
              placeholder="Entreprise SARL"
              value={formData.entreprise}
              onChange={(e) => setFormData({ ...formData, entreprise: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="secteur">Secteur d'activité</Label>
            <Input
              id="secteur"
              placeholder="Commerce, Industrie, Services..."
              value={formData.secteur}
              onChange={(e) => setFormData({ ...formData, secteur: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="compteur">Numéro de compteur professionnel</Label>
            <Input
              id="compteur"
              placeholder="PRO-XXXXXXXXXX"
              value={formData.compteur}
              onChange={(e) => setFormData({ ...formData, compteur: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="responsable">Nom du responsable</Label>
            <Input
              id="responsable"
              placeholder="Prénom Nom"
              value={formData.responsable}
              onChange={(e) => setFormData({ ...formData, responsable: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="telephone">Téléphone</Label>
            <Input
              id="telephone"
              type="tel"
              placeholder="+224 XXX XX XX XX"
              value={formData.telephone}
              onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email professionnel</Label>
            <Input
              id="email"
              type="email"
              placeholder="contact@entreprise.gn"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="adresse">Adresse</Label>
            <Input
              id="adresse"
              placeholder="Quartier, Commune"
              value={formData.adresse}
              onChange={(e) => setFormData({ ...formData, adresse: e.target.value })}
              required
            />
          </div>

          <Button type="submit" className="w-full">
            S'inscrire
          </Button>
        </form>

        <div className="mt-6 text-center space-y-2">
          <Link to="/pme/connexion" className="text-sm text-primary hover:underline block">
            Déjà un compte ? Se connecter
          </Link>
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary flex items-center justify-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Retour à l'accueil
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default InscriptionPME;
