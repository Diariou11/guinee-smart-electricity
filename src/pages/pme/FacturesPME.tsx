import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Building2, Download, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import guineaLogo from "@/assets/guinea-smart-logo.png";
import { PMEMenu } from "@/components/PMEMenu";

const FacturesPME = () => {
  const factures = [
    { mois: "Janvier 2025", montant: "1,250,000 GNF", statut: "À payer", kWh: "3,450" },
    { mois: "Décembre 2024", montant: "1,380,000 GNF", statut: "Payée", kWh: "3,800" },
    { mois: "Novembre 2024", montant: "1,150,000 GNF", statut: "Payée", kWh: "3,200" },
    { mois: "Octobre 2024", montant: "1,290,000 GNF", statut: "Payée", kWh: "3,550" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link to="/">
            <img src={guineaLogo} alt="Guinea Smart Electricity" className="h-16" />
          </Link>
          <PMEMenu />
        </div>

        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center">
            <FileText className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Mes Factures</h1>
            <p className="text-muted-foreground">Entreprise SARL - PRO-1234567890</p>
          </div>
        </div>

        <div className="space-y-4">
          {factures.map((facture, idx) => (
            <Card key={idx} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">{facture.mois}</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Consommation</p>
                      <p className="font-semibold">{facture.kWh} kWh</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Montant</p>
                      <p className="font-bold text-lg">{facture.montant}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Statut</p>
                      <span className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold ${
                        facture.statut === "Payée" 
                          ? "bg-success/10 text-success" 
                          : "bg-warning/10 text-warning"
                      }`}>
                        {facture.statut}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Download className="w-4 h-4" />
                  </Button>
                  {facture.statut === "À payer" && (
                    <Link to="/pme/paiement">
                      <Button>Payer</Button>
                    </Link>
                  )}
                </div>
              </div>
            </Card>
          ))}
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

export default FacturesPME;
