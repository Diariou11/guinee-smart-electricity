import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Zap, ArrowLeft, Smartphone, Building2, CreditCard } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { CitoyenMenu } from "@/components/CitoyenMenu";
import { FloatingEVAButton } from "@/components/FloatingEVAButton";

const PaiementCitoyen = () => {
  const [paymentMethod, setPaymentMethod] = useState("mobile");
  const navigate = useNavigate();

  const handlePayment = () => {
    navigate("/citoyen/confirmation");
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
              <Zap className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">Paiement de facture</h1>
          </div>
          <CitoyenMenu />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-6 mb-6 shadow-card">
          <h2 className="font-bold text-lg mb-2">Facture à payer</h2>
          <p className="text-sm text-muted-foreground mb-4">FAC-2025-01 - Janvier 2025</p>
          <p className="text-4xl font-bold text-primary">450 000 GNF</p>
        </Card>

        <Card className="p-6 shadow-card">
          <h3 className="font-bold text-lg mb-6">Choisissez votre mode de paiement</h3>
          
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
            <div className="flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer hover:border-primary transition-colors">
              <RadioGroupItem value="mobile" id="mobile" />
              <Label htmlFor="mobile" className="flex items-center gap-3 cursor-pointer flex-1">
                <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="font-semibold">Mobile Money</p>
                  <p className="text-sm text-muted-foreground">Orange Money, MTN, Moov Money</p>
                </div>
              </Label>
            </div>

            <div className="flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer hover:border-primary transition-colors">
              <RadioGroupItem value="bank" id="bank" />
              <Label htmlFor="bank" className="flex items-center gap-3 cursor-pointer flex-1">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Virement bancaire</p>
                  <p className="text-sm text-muted-foreground">Toutes les banques</p>
                </div>
              </Label>
            </div>

            <div className="flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer hover:border-primary transition-colors">
              <RadioGroupItem value="card" id="card" />
              <Label htmlFor="card" className="flex items-center gap-3 cursor-pointer flex-1">
                <div className="w-10 h-10 bg-success/20 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="font-semibold">Carte bancaire</p>
                  <p className="text-sm text-muted-foreground">Visa, Mastercard</p>
                </div>
              </Label>
            </div>
          </RadioGroup>

          <Button 
            size="lg" 
            className="w-full mt-6"
            onClick={handlePayment}
          >
            Procéder au paiement
          </Button>
        </Card>
      </main>
      <FloatingEVAButton />
    </div>
  );
};

export default PaiementCitoyen;
