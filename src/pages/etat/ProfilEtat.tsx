import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, ArrowLeft, Phone, Mail, MapPin, Landmark, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";
import { EtatMenu } from "@/components/EtatMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";
import guineaLogo from "@/assets/guinea-smart-logo.png";

const ProfilEtat = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-16 w-auto" />
          </Link>
          <Link to="/etat/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-secondary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Mon profil</h1>
          </div>
          <EtatMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-6 mb-6 shadow-card">
          <div className="flex items-center gap-4 mb-6">
            <Avatar className="w-20 h-20">
              <AvatarFallback className="bg-secondary text-secondary-foreground text-2xl">
                <Landmark className="w-10 h-10" />
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl font-bold">Julienne Haba</h2>
              <p className="text-muted-foreground">Ministère de l'Énergie - GSE-ETAT-001</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Phone className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Téléphone</p>
                <p className="font-semibold">+224 622 XX XX XX</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Mail className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-semibold">j.haba@energie.gov.gn</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Localisation</p>
                <p className="font-semibold">Conakry - Ministère de l'Énergie</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <Briefcase className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Fonction</p>
                <p className="font-semibold">Responsable Suivi Performance EDG</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 shadow-card">
          <h3 className="font-bold text-lg mb-4">Vue d'ensemble nationale</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <p className="text-3xl font-bold text-secondary">8</p>
              <p className="text-sm text-muted-foreground">Régions couvertes</p>
            </div>
            <div className="text-center p-4 bg-muted/50 rounded-lg">
              <p className="text-3xl font-bold text-success">89%</p>
              <p className="text-sm text-muted-foreground">Satisfaction globale</p>
            </div>
          </div>
        </Card>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default ProfilEtat;