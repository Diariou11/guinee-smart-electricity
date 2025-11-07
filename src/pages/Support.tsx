import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, MessageCircle, Clock, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { useState } from "react";
import { toast } from "sonner";

const Support = () => {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    sujet: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Votre message a été envoyé. Notre équipe vous répondra dans les plus brefs délais.");
    setFormData({ nom: "", email: "", sujet: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 md:py-6">
          <div className="flex items-center justify-between">
            <Link to="/">
              <img 
                src={guineaLogo} 
                alt="Guinea Smart Electricity" 
                className="h-24 md:h-32 w-auto hover:scale-105 transition-transform duration-500" 
              />
            </Link>
            <Link to="/">
              <Button variant="outline">
                Retour à l'accueil
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-2xl mb-6">
              <HelpCircle className="w-10 h-10 text-primary-foreground" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Support Client EDG</h1>
            <p className="text-xl text-muted-foreground">
              Notre équipe est là pour vous aider 24h/24, 7j/7
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-bold text-lg mb-2">Téléphone</h3>
              <p className="text-muted-foreground mb-3">Appelez-nous directement</p>
              <a href="tel:+224XXXXXXXXX" className="text-primary font-semibold hover:underline">
                +224 XX XXX XXXX
              </a>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-success" />
              </div>
              <h3 className="font-bold text-lg mb-2">Email</h3>
              <p className="text-muted-foreground mb-3">Écrivez-nous</p>
              <a href="mailto:support@edg.gn" className="text-primary font-semibold hover:underline">
                support@edg.gn
              </a>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-6 h-6 text-warning" />
              </div>
              <h3 className="font-bold text-lg mb-2">EVA - Assistant IA</h3>
              <p className="text-muted-foreground mb-3">Support instantané</p>
              <Link to="/citoyen/parler-eva" className="text-primary font-semibold hover:underline">
                Parler avec EVA
              </Link>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Envoyez-nous un message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nom">Nom complet</Label>
                  <Input
                    id="nom"
                    placeholder="Votre nom"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sujet">Sujet</Label>
                  <Input
                    id="sujet"
                    placeholder="De quoi s'agit-il ?"
                    value={formData.sujet}
                    onChange={(e) => setFormData({ ...formData, sujet: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Décrivez votre demande..."
                    className="min-h-32"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Envoyer le message
                </Button>
              </form>
            </Card>

            <div className="space-y-6">
              <Card className="p-8">
                <h2 className="text-2xl font-bold mb-6">Nos horaires</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="font-semibold">EVA - Assistant IA</p>
                      <p className="text-muted-foreground">Disponible 24h/24, 7j/7</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="font-semibold">Support téléphonique</p>
                      <p className="text-muted-foreground">Lundi - Vendredi: 8h - 18h</p>
                      <p className="text-muted-foreground">Samedi: 9h - 13h</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="font-semibold">Urgences</p>
                      <p className="text-muted-foreground">Service d'urgence 24h/24</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-8">
                <h2 className="text-2xl font-bold mb-6">Notre adresse</h2>
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-primary mt-1" />
                  <div>
                    <p className="font-semibold mb-2">Siège EDG Guinée</p>
                    <p className="text-muted-foreground">
                      Conakry, Guinée<br />
                      Quartier Kaloum<br />
                      BP: XXX
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-primary text-primary-foreground">
                <h3 className="text-xl font-bold mb-3">Besoin d'aide immédiate ?</h3>
                <p className="mb-4 opacity-90">
                  EVA, notre assistant IA, peut répondre à la plupart de vos questions instantanément.
                </p>
                <Link to="/citoyen/parler-eva">
                  <Button variant="secondary" size="lg" className="w-full">
                    Parler avec EVA maintenant
                  </Button>
                </Link>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
