import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreditCard, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { PMEMenu } from "@/components/PMEMenu";

const PaiementPME = () => {
  const [montant, setMontant] = useState("1250000");
  const [methode, setMethode] = useState("");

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
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
            <Building2 className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Paiement Facture</h1>
            <p className="text-muted-foreground">Entreprise SARL - PRO-1234567890</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4">Détails de la facture</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Période</p>
                <p className="font-semibold text-lg">Janvier 2025</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Consommation</p>
                <p className="font-semibold text-lg">3,450 kWh</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Montant à payer</p>
                <p className="font-bold text-2xl text-primary">1,250,000 GNF</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Date limite</p>
                <p className="font-semibold text-warning">15 Février 2025</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4">Méthode de paiement</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Choisissez votre méthode</Label>
                <div className="grid grid-cols-1 gap-3">
                  <Button 
                    variant={methode === "orange" ? "default" : "outline"}
                    className="w-full justify-start h-auto p-4"
                    onClick={() => setMethode("orange")}
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5" />
                      <div className="text-left">
                        <p className="font-semibold">Orange Money</p>
                        <p className="text-xs text-muted-foreground">Paiement instantané</p>
                      </div>
                    </div>
                  </Button>
                  <Button 
                    variant={methode === "mtn" ? "default" : "outline"}
                    className="w-full justify-start h-auto p-4"
                    onClick={() => setMethode("mtn")}
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5" />
                      <div className="text-left">
                        <p className="font-semibold">MTN Money</p>
                        <p className="text-xs text-muted-foreground">Paiement instantané</p>
                      </div>
                    </div>
                  </Button>
                  <Button 
                    variant={methode === "moov" ? "default" : "outline"}
                    className="w-full justify-start h-auto p-4"
                    onClick={() => setMethode("moov")}
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="w-5 h-5" />
                      <div className="text-left">
                        <p className="font-semibold">Moov Money</p>
                        <p className="text-xs text-muted-foreground">Paiement instantané</p>
                      </div>
                    </div>
                  </Button>
                </div>
              </div>

              {methode && (
                <div className="space-y-2 pt-4 border-t">
                  <Label htmlFor="numero">Numéro de téléphone</Label>
                  <Input
                    id="numero"
                    type="tel"
                    placeholder="+224 XXX XX XX XX"
                  />
                  <Button className="w-full mt-4" size="lg">
                    Payer {montant} GNF
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>

        <Link to="/pme/dashboard">
          <Button variant="outline" className="mt-6">
            Retour au tableau de bord
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default PaiementPME;
