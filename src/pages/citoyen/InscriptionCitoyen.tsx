import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Zap, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const InscriptionCitoyen = () => {
  const [formData, setFormData] = useState({
    compteur: "",
    nom: "",
    telephone: "",
    adresse: "",
  });
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (formData.compteur && formData.nom && formData.telephone) {
      navigate("/citoyen/accueil");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 shadow-hover">
        <Link to="/citoyen/connexion" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="w-4 h-4" />
          Retour
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
            <Zap className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Inscription</h1>
            <p className="text-sm text-muted-foreground">Enregistrez votre compteur</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label htmlFor="compteur" className="mb-2 block">Numéro de compteur</Label>
            <Input
              id="compteur"
              type="text"
              placeholder="Ex: GSE-12345678"
              value={formData.compteur}
              onChange={(e) => setFormData({ ...formData, compteur: e.target.value })}
              className="h-12"
            />
          </div>

          <div>
            <Label htmlFor="nom" className="mb-2 block">Nom complet</Label>
            <Input
              id="nom"
              type="text"
              placeholder="Votre nom"
              value={formData.nom}
              onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
              className="h-12"
            />
          </div>

          <div>
            <Label htmlFor="telephone" className="mb-2 block">Téléphone</Label>
            <Input
              id="telephone"
              type="tel"
              placeholder="+224 6XX XXX XXX"
              value={formData.telephone}
              onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
              className="h-12"
            />
          </div>

          <div>
            <Label htmlFor="adresse" className="mb-2 block">Adresse</Label>
            <Input
              id="adresse"
              type="text"
              placeholder="Votre adresse"
              value={formData.adresse}
              onChange={(e) => setFormData({ ...formData, adresse: e.target.value })}
              className="h-12"
            />
          </div>

          <Button 
            className="w-full" 
            size="lg"
            onClick={handleSubmit}
            disabled={!formData.compteur || !formData.nom || !formData.telephone}
          >
            S'inscrire
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default InscriptionCitoyen;
