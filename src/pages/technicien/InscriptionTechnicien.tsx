import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Wrench, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";

const InscriptionTechnicien = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    matricule: "",
    telephone: "",
    email: "",
    zone: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/technicien/tickets");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 shadow-card">
        <div className="flex flex-col items-center mb-8">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-24 mb-6" />
          </Link>
          <div className="w-16 h-16 bg-success rounded-2xl flex items-center justify-center mb-4">
            <Wrench className="w-8 h-8 text-success-foreground" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Inscription Technicien EDG</h1>
          <p className="text-sm text-muted-foreground text-center">
            Créez votre compte technicien
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nom">Nom</Label>
            <Input
              id="nom"
              placeholder="Nom"
              value={formData.nom}
              onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="prenom">Prénom</Label>
            <Input
              id="prenom"
              placeholder="Prénom"
              value={formData.prenom}
              onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="matricule">Matricule EDG</Label>
            <Input
              id="matricule"
              placeholder="TECH-XXXXXXXXXX"
              value={formData.matricule}
              onChange={(e) => setFormData({ ...formData, matricule: e.target.value })}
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
              placeholder="technicien@edg.gn"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="zone">Zone d'intervention</Label>
            <Input
              id="zone"
              placeholder="Ex: Kaloum"
              value={formData.zone}
              onChange={(e) => setFormData({ ...formData, zone: e.target.value })}
              required
            />
          </div>

          <Button type="submit" className="w-full">
            S'inscrire
          </Button>
        </form>

        <div className="mt-6 text-center space-y-2">
          <Link to="/technicien/connexion" className="text-sm text-primary hover:underline block">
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

export default InscriptionTechnicien;
